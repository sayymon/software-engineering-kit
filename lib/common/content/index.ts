// SPDX-License-Identifier: MIT
// Content loader. `content/pt-BR/**` is the source of truth. `content/en/**` mirrors the same relative
// paths and holds overlays with translatable fields only. A missing overlay means fallback to pt-BR.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, isAbsolute, join, relative, sep } from 'node:path';
import matter from 'gray-matter';
import YAML from 'yaml';
import { sourceHashOf, type Registro, type TipoRegistrado } from '../schema';
import { cacheDoRepositorio, gravarCaches } from './cache';

export { cacheDoRepositorio, esquecerCaches, gravarCaches } from './cache';

export const SOURCE_LOCALE = 'pt-BR';
export const LOCALES = ['pt-BR', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Folders under content/<locale>/ that are not entities. */
const NON_ENTITY_TOP = new Set(['data']);
const NON_ENTITY_FILES = new Set(['ids.lock.json', 'README.md']);

export type LoadedEntity = {
  id: string;
  tipo: string;
  locale: Locale;
  /** Path relative to content/<locale>/, identical in every locale. */
  relPath: string;
  /** Absolute path of the pt-BR source file. */
  file: string;
  data: Record<string, unknown>;
  body: string;
  /** True when the locale has no overlay and the pt-BR text is shown. */
  fallback: boolean;
  /** True when the overlay was written for an older pt-BR text (source_hash differs). */
  stale: boolean;
  /** True for entities derived from another source (the guide YAML). They have no file of their own. */
  derived?: boolean;
  /** True for a derived entity that lives as an anchor on the page of another entity. */
  anchor?: boolean;
  /**
   * Repository path of the file the reader sees (spec servidor-mcp): the overlay when this locale has one, the pt-BR source
   * otherwise, and the guide YAML for a derived entity. POSIX separators, from the repository root (`content/...`).
   */
  fonte?: string;
};

/** Repository path (`content/...`, POSIX) of a file under the content root, or undefined when it lies outside it. */
export function caminhoNoRepositorio(contentRoot: string, file: string): string | undefined {
  const rel = relative(contentRoot, file);
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) return undefined;
  return `content/${rel.split(sep).join('/')}`;
}

export type LoadProblem = { file: string; message: string };

/** An entity the loader already read, as seen by a derivador. */
export type EntidadeExistente = { id: string; tipo: string; data: Record<string, unknown> };

/** An entity derived from another source; the loader adds the locale and the flags. */
export type EntidadeDerivada = { id: string; tipo: string; relPath: string; file: string; data: Record<string, unknown>; anchor?: boolean };

/**
 * Source of entities that are not content files (the guide YAML of the flows context, for example).
 * The context that owns the source implements it; lib/kit passes it to the loader (dependency inversion).
 */
export interface Derivador {
  derivar(contentRoot: string, existentes: EntidadeExistente[]): { entities: EntidadeDerivada[]; problems: LoadProblem[] };
}

/** YAML 1.2 core schema keeps dates as strings, which is what the schema expects. */
export const yamlEngine = {
  parse: (input: string) => (YAML.parse(input, { schema: 'core' }) ?? {}) as Record<string, unknown>,
  stringify: (data: object) => YAML.stringify(data),
};

export type Parsed = { data: Record<string, unknown>; body: string };

/** Parses the text of a content file; `ext` (`.md`, `.yaml` or `.yml`) picks front matter or plain YAML. */
export function parseText(raw: string, ext: string): Parsed {
  if (ext === '.yaml' || ext === '.yml') {
    return { data: (YAML.parse(raw, { schema: 'core' }) ?? {}) as Record<string, unknown>, body: '' };
  }
  const parsed = matter(raw, { engines: { yaml: yamlEngine } });
  return { data: parsed.data as Record<string, unknown>, body: parsed.content };
}

export function parseFile(path: string): Parsed {
  return parseText(readFileSync(path, 'utf8'), extname(path));
}

/** parseFile through the parse cache of the repository (spec cache-de-conteudo); the same result, parsed once per change. */
export function parseFileCached(path: string): Parsed {
  const repo = cacheDoRepositorio(dirname(path));
  if (!repo) return parseFile(path);
  const ext = extname(path);
  return repo.cache.obter(repo.chaveDe(path), readFileSync(path), (texto) => parseText(texto, ext));
}

export function walkContent(dir: string, top = true, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue;
    if (top && NON_ENTITY_TOP.has(name)) continue;
    if (NON_ENTITY_FILES.has(name)) continue;
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) walkContent(abs, false, out);
    else if (['.md', '.yaml', '.yml'].includes(extname(name))) out.push(abs);
  }
  return out;
}

const isPlainObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Overlay over source. Objects merge by key. Arrays of objects merge by index so structural keys survive. */
export function deepMerge(source: unknown, overlay: unknown): unknown {
  if (overlay === undefined) return source;
  if (isPlainObject(source) && isPlainObject(overlay)) {
    const out: Record<string, unknown> = { ...source };
    for (const [k, v] of Object.entries(overlay)) out[k] = deepMerge(source[k], v);
    return out;
  }
  if (Array.isArray(source) && Array.isArray(overlay) && source.some(isPlainObject)) {
    return source.map((item, i) => (i < overlay.length ? deepMerge(item, overlay[i]) : item));
  }
  return overlay;
}

/** Applies a locale overlay to a pt-BR entity. Only translatable fields are taken from the overlay. */
export function applyOverlay(tipo: TipoRegistrado, source: Parsed, overlay: Parsed): { data: Record<string, unknown>; body: string; stale: boolean } {
  const allowed = new Set(tipo.translatable);
  const merged: Record<string, unknown> = { ...source.data };
  for (const key of Object.keys(overlay.data)) {
    if (allowed.has(key)) merged[key] = deepMerge(source.data[key], overlay.data[key]);
  }
  const stale = overlay.data.source_hash !== sourceHashOf(tipo, source.data, source.body);
  const body = overlay.body.trim() ? overlay.body : source.body;
  return { data: merged, body, stale };
}

export type LoadResult = { entities: LoadedEntity[]; problems: LoadProblem[] };

/**
 * Loads every entity of a locale: pt-BR source, then the overlay when the locale is not pt-BR.
 * `registro` holds the known entity types and `derivadores` add entities from other sources; lib/kit gives both.
 */
export function loadContent(contentRoot: string, locale: Locale, registro: Registro, derivadores: readonly Derivador[] = []): LoadResult {
  const entities: LoadedEntity[] = [];
  const problems: LoadProblem[] = [];
  const sourceDir = join(contentRoot, SOURCE_LOCALE);
  /** The entity in the locale: with its overlay (`<locale>/<relPath>`) when there is one, or the pt-BR text as fallback. */
  const traduzir = (tipo: string, relPath: string, file: string, parsed: Parsed) => {
    const original = { data: parsed.data, body: parsed.body, stale: false, fonte: caminhoNoRepositorio(contentRoot, file) };
    if (locale === SOURCE_LOCALE) return { ...original, fallback: false };
    const overlayFile = join(contentRoot, locale, relPath);
    if (!existsSync(overlayFile)) return { ...original, fallback: true };
    try {
      return { ...applyOverlay(registro[tipo], parsed, parseFileCached(overlayFile)), fonte: caminhoNoRepositorio(contentRoot, overlayFile), fallback: false };
    } catch (error) {
      problems.push({ file: overlayFile, message: `cannot parse overlay: ${(error as Error).message}` });
      return { ...original, fallback: true };
    }
  };
  for (const file of walkContent(sourceDir)) {
    // Always with `/`, on every platform: checks compare it with fixed prefixes and the build publishes it.
    const relPath = relative(sourceDir, file).split(sep).join('/');
    let parsed: Parsed;
    try {
      parsed = parseFileCached(file);
    } catch (error) {
      problems.push({ file, message: `cannot parse: ${(error as Error).message}` });
      continue;
    }
    const tipo = String(parsed.data.tipo ?? '');
    if (!Object.hasOwn(registro, tipo)) {
      problems.push({ file, message: `unknown or missing tipo: ${JSON.stringify(parsed.data.tipo)}` });
      continue;
    }
    const id = String(parsed.data.id ?? '');
    if (id !== basename(file, extname(file))) {
      problems.push({ file, message: `file name must equal the id (id: ${id || 'missing'})` });
    }
    const { data, body, fallback, stale, fonte } = traduzir(tipo, relPath, file, parsed);
    entities.push({ id, tipo, locale, relPath, file, data, body, fallback, stale, ...(fonte ? { fonte } : {}) });
  }
  for (const derivador of derivadores) {
    const derived = derivador.derivar(
      contentRoot,
      entities.map((e) => ({ id: e.id, tipo: e.tipo, data: e.data })),
    );
    problems.push(...derived.problems);
    for (const d of derived.entities) {
      const { data, body, fallback, stale, fonte } = traduzir(d.tipo, d.relPath, d.file, { data: d.data, body: '' });
      entities.push({
        id: d.id,
        tipo: d.tipo,
        locale,
        relPath: d.relPath,
        file: d.file,
        data,
        body,
        fallback,
        stale,
        derived: true,
        ...(d.anchor ? { anchor: true } : {}),
        ...(fonte ? { fonte } : {}),
      });
    }
  }
  gravarCaches();
  return { entities, problems };
}

/** Content access used by the site and the tools. A backend can replace the filesystem later. */
export interface ContentRepository {
  list(locale: Locale): LoadedEntity[];
  get(locale: Locale, id: string): LoadedEntity | undefined;
}

export class FsContentRepository implements ContentRepository {
  private cache = new Map<Locale, LoadResult>();
  constructor(
    private readonly contentRoot: string,
    private readonly registro: Registro,
    private readonly derivadores: readonly Derivador[] = [],
  ) {}
  private load(locale: Locale): LoadResult {
    if (!this.cache.has(locale)) this.cache.set(locale, loadContent(this.contentRoot, locale, this.registro, this.derivadores));
    return this.cache.get(locale) as LoadResult;
  }
  list(locale: Locale): LoadedEntity[] {
    return this.load(locale).entities;
  }
  get(locale: Locale, id: string): LoadedEntity | undefined {
    return this.load(locale).entities.find((e) => e.id === id);
  }
  problems(locale: Locale): LoadProblem[] {
    return this.load(locale).problems;
  }
}
