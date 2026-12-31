// SPDX-License-Identifier: MIT
// Local cache of the MCP server (spec servidor-mcp, design "Conteúdo sob demanda"): one folder per release tag, with one
// folder per locale inside, and `state.json` with the current tag, the last sync and the star hint counter. Every write is
// atomic (temporary file, then rename), a new version is prepared apart and only becomes current at the end, and every path
// is checked to stay inside the cache. Several sessions can share the cache: the content of a tag never changes, so a session
// adds its files to the folder of the tag and never removes what another one downloaded or is still preparing.
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { z } from 'zod';

const NAME = 'sek-mcp';
/** How many tags the cache keeps (the current one and the one before). */
export const KEPT_VERSIONS = 2;
/** A temporary folder older than this was left by a session that died; a younger one may still be in use. */
const ABANDONED_MS = 24 * 3_600_000;
/** Waits between tries when Windows refuses a rename because another process has the target open. */
const RENAME_WAITS_MS = [10, 25, 50, 100, 200];

/**
 * Cache folder: `--cache <absolute path>` when given; otherwise `%LOCALAPPDATA%\sek-mcp` on Windows and
 * `$XDG_CACHE_HOME/sek-mcp` (or `~/.cache/sek-mcp`) elsewhere. A relative path is refused.
 */
export function cacheFolder(
  option: string | undefined,
  env: NodeJS.ProcessEnv = process.env,
  platform: NodeJS.Platform = process.platform,
  home: string = homedir(),
): string {
  if (option !== undefined) {
    if (!isAbsolute(option)) throw new Error('--cache must be an absolute path');
    return resolve(option);
  }
  if (platform === 'win32') {
    const local = env.LOCALAPPDATA;
    return join(local && isAbsolute(local) ? local : join(home, 'AppData', 'Local'), NAME);
  }
  const xdg = env.XDG_CACHE_HOME;
  return join(xdg && isAbsolute(xdg) ? xdg : join(home, '.cache'), NAME);
}

/** Absolute path of `rel` under `root`; throws when the result leaves `root` (`..`, absolute path, empty). */
export function insideOf(root: string, rel: string): string {
  const target = resolve(root, rel);
  const r = relative(root, target);
  if (!r || r === '..' || r.startsWith(`..${sep}`) || isAbsolute(r)) throw new Error('path outside the cache');
  return target;
}

/** Rename that waits a moment and tries again while another process holds the file (EPERM, EACCES or EBUSY on Windows). */
function renameWithRetry(from: string, to: string): void {
  for (const wait of RENAME_WAITS_MS) {
    try {
      renameSync(from, to);
      return;
    } catch (error) {
      if (!['EPERM', 'EACCES', 'EBUSY'].includes((error as NodeJS.ErrnoException).code ?? '')) throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, wait);
    }
  }
  renameSync(from, to);
}

/** Moves every file of `from` into `to`, one rename each, replacing files of the same name and keeping the others. */
function mergeInto(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    if (entry.isDirectory()) mergeInto(join(from, entry.name), join(to, entry.name));
    else renameWithRetry(join(from, entry.name), join(to, entry.name));
  }
}

/** Writes a file through a temporary sibling and a rename, so a reader never sees half a file. */
export function writeAtomic(file: string, data: string | Uint8Array): void {
  mkdirSync(dirname(file), { recursive: true });
  const temporary = `${file}.tmp-${randomBytes(6).toString('hex')}`;
  try {
    writeFileSync(temporary, data);
    renameWithRetry(temporary, file);
  } catch (error) {
    rmSync(temporary, { force: true });
    throw error;
  }
}

const TAG = /^v\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;

export const StateSchema = z.object({
  current: z.string().regex(TAG).optional(),
  syncedAt: z.string().optional(),
  starHint: z.object({ calls: z.number().int().nonnegative(), last: z.string().optional(), shown: z.number().int().nonnegative() }),
});
export type State = z.infer<typeof StateSchema>;
const INITIAL_STATE: State = { starHint: { calls: 0, shown: 0 } };

export class Cache {
  readonly root: string;

  constructor(root: string) {
    if (!isAbsolute(root)) throw new Error('cache root must be absolute');
    this.root = root;
  }

  /** State of the cache; a missing or broken `state.json` counts as an empty cache. */
  state(): State {
    const file = join(this.root, 'state.json');
    if (!existsSync(file)) return structuredClone(INITIAL_STATE);
    try {
      return StateSchema.parse(JSON.parse(readFileSync(file, 'utf8')));
    } catch {
      return structuredClone(INITIAL_STATE);
    }
  }

  saveState(state: State): void {
    writeAtomic(join(this.root, 'state.json'), `${JSON.stringify(StateSchema.parse(state), null, 1)}\n`);
  }

  /** Folder of a tag (and locale), checked to stay inside the cache. */
  folder(tag: string, locale?: string): string {
    if (!TAG.test(tag)) throw new Error('invalid release tag');
    return locale ? insideOf(this.root, join(tag, locale)) : insideOf(this.root, tag);
  }

  /** Path of a file of a tag and locale; `rel` comes from the manifest and is checked again here. */
  file(tag: string, locale: string, rel: string): string {
    return insideOf(this.folder(tag, locale), rel);
  }

  readText(tag: string, locale: string, rel: string): string | undefined {
    const file = this.file(tag, locale, rel);
    return existsSync(file) ? readFileSync(file, 'utf8') : undefined;
  }

  write(tag: string, locale: string, rel: string, data: string | Uint8Array): void {
    writeAtomic(this.file(tag, locale, rel), data);
  }

  /**
   * Makes `tag` the current version. `prepare` fills a temporary folder; only when it finishes do its files move to the
   * folder of the tag, next to what another session may have put there, and the state is updated. When it throws, the temporary folder goes away and the current version stays.
   * Older tags beyond KEPT_VERSIONS are removed.
   */
  async switchVersion(tag: string, prepare: (folder: string) => Promise<void>, now: Date = new Date()): Promise<void> {
    const final = this.folder(tag);
    const temporary = insideOf(this.root, `.${tag}.tmp-${randomBytes(6).toString('hex')}`);
    mkdirSync(temporary, { recursive: true });
    try {
      await prepare(temporary);
      mergeInto(temporary, final);
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
    this.saveState({ ...this.state(), current: tag, syncedAt: now.toISOString() });
    this.prune(tag);
  }

  /** Tags in the cache, newest first by the SemVer numbers. */
  tags(): string[] {
    if (!existsSync(this.root)) return [];
    const numbers = (t: string) => t.slice(1).split(/[.-]/).slice(0, 3).map(Number);
    return readdirSync(this.root)
      .filter((n) => TAG.test(n))
      .sort((a, b) => {
        const [x, y] = [numbers(a), numbers(b)];
        return y[0] - x[0] || y[1] - x[1] || y[2] - x[2] || b.localeCompare(a);
      });
  }

  private prune(current: string): void {
    const keep = new Set([
      current,
      ...this.tags()
        .filter((t) => t !== current)
        .slice(0, KEPT_VERSIONS - 1),
    ]);
    for (const t of this.tags()) if (!keep.has(t)) rmSync(this.folder(t), { recursive: true, force: true });
    for (const n of readdirSync(this.root)) {
      if (!/^\.v.*\.tmp-[0-9a-f]+$/.test(n)) continue;
      const folder = join(this.root, n);
      // Another session may finish and remove its own folder between the listing and this check.
      const changed = statSync(folder, { throwIfNoEntry: false })?.mtimeMs;
      if (changed !== undefined && Date.now() - changed > ABANDONED_MS) rmSync(folder, { recursive: true, force: true });
    }
  }
}
