// SPDX-License-Identifier: MIT
// Feedback notes (spec simulador-de-demandas, R10): where the kit helped or got in the way during real work. They stay in the
// `feedback` folder of the local cache, one file per note, so two sessions never overwrite each other and a broken file does
// not take the rest with it. Nothing is sent: a chosen note goes to the kit through `suggest`, by the person.
import { randomBytes } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { type Cache, writeAtomic } from './cache.js';
import { SekError } from './network.js';

export const FEEDBACK_KINDS = ['helped', 'missing', 'extra', 'confusing', 'wrong'] as const;
export const NOTE_ID = /^[0-9a-f]{12}$/;
export const TEXT_LIMIT = 300;
export const MAX_NOTES = 500;

const Id = z.string().regex(/^[a-z0-9_]{1,80}$/);
const NoteSchema = z
  .object({
    id: z.string().regex(NOTE_ID),
    kind: z.enum(FEEDBACK_KINDS),
    target: Id,
    targetType: z.string().max(60),
    targetName: z.string().max(300),
    demand: Id.optional(),
    text: z.string().min(1).max(TEXT_LIMIT),
    /** ISO date and time. */
    date: z.string(),
    /** Version of the kit the note is about. */
    version: z.string(),
  })
  .strict();
export type FeedbackNote = z.infer<typeof NoteSchema>;

/** What must never be in a note, with the name the error shows. Client names cannot be recognized: the person reviews the text. */
const PRIVATE: [string, RegExp][] = [
  ['an e-mail address', /[^\s@]@[^\s@]+\.[^\s@]/],
  ['a web address', /\b[a-z][a-z0-9+.-]{1,20}:\/\/|\bwww\./i],
  ['a file path', /\b[a-z]:[\\/]|\\\\\w|(?:^|[\s"'(`])(?:~|\.{1,2})?\/[\w.-]+\/[\w.-]/i],
  ['a file path', /[\w.-]\/[\w./-]*\w\.[a-z]{1,5}\b/i],
  ['something that looks like a key', /-----BEGIN|\b(?:sk|pk|rk|ghp|gho|ghs|ghu|github_pat|glpat|xox[a-z]|AKIA|ASIA|AIza|eyJ)[\w-]{12,}/],
  ['something that looks like a key', /(?=[A-Za-z+/=-]*\d)(?=[\d+/=-]*[A-Za-z])[A-Za-z0-9+/=-]{32,}/],
];

/** One line of text; throws when it carries something that belongs to the project of the person. */
export function cleanText(raw: string): string {
  const text = raw.replace(/\s+/g, ' ').trim();
  if (!text) throw new SekError('text is empty: say in one sentence what happened at this step');
  for (const [what, pattern] of PRIVATE)
    if (pattern.test(text)) throw new SekError(`the text has ${what}; write about the step of the kit, without data of the project`);
  return text;
}

export class FeedbackStore {
  private readonly folder: string;

  constructor(cache: Cache) {
    this.folder = join(cache.root, 'feedback');
  }

  private files(): string[] {
    if (!existsSync(this.folder)) return [];
    return readdirSync(this.folder).filter((f) => f.endsWith('.json') && NOTE_ID.test(f.slice(0, -5)));
  }

  add(note: Omit<FeedbackNote, 'id'>): FeedbackNote {
    if (this.files().length >= MAX_NOTES) throw new SekError(`there are already ${MAX_NOTES} notes; list them and discard the old ones first`);
    const full = NoteSchema.parse({ ...note, id: randomBytes(6).toString('hex') });
    writeAtomic(join(this.folder, `${full.id}.json`), `${JSON.stringify(full, null, 1)}\n`);
    return full;
  }

  /** Notes from the oldest to the newest, and how many files could not be read. */
  list(): { notes: FeedbackNote[]; unreadable: number } {
    const notes: FeedbackNote[] = [];
    let unreadable = 0;
    for (const file of this.files()) {
      try {
        const note = NoteSchema.parse(JSON.parse(readFileSync(join(this.folder, file), 'utf8')));
        if (`${note.id}.json` !== file) throw new Error('id does not match the file');
        notes.push(note);
      } catch {
        unreadable++;
      }
    }
    return { notes: notes.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id)), unreadable };
  }

  /** Deletes the given notes and returns the ids that did not exist. */
  discard(ids: readonly string[]): string[] {
    const missing: string[] = [];
    for (const id of new Set(ids)) {
      const file = join(this.folder, `${id}.json`);
      if (NOTE_ID.test(id) && existsSync(file)) rmSync(file, { force: true });
      else missing.push(id);
    }
    return missing;
  }
}
