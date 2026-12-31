// SPDX-License-Identifier: MIT
// Tool `feedback` (spec simulador-de-demandas, R10): notes, on this machine only, where the kit helped or failed during real
// work. It is apart from `suggest`, which stays read only and prepares the issue the person sends.
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Content } from '../content.js';
import { cleanText, FEEDBACK_KINDS, type FeedbackNote, type FeedbackStore, NOTE_ID, TEXT_LIMIT } from '../feedback.js';
import { LOCALES } from '../format.js';
import { lookup } from '../index-search.js';
import { SekError } from '../network.js';
import { findTarget, inFlow, isDemand } from '../targets.js';
import { failure, success } from './result.js';

export const FEEDBACK_DESCRIPTION =
  'Keep notes, only on this machine, about where the Software Engineering Kit helped or got in the way while the user works ' +
  'on a demand. Use action note when the user corrects, skips or complains about a step of the kit, or says that it helped: ' +
  'one sentence about the step, never code, secrets, client names or personal data of the project. list shows the notes ' +
  'and discard deletes the given ones. Nothing is sent: to propose a change to the kit, use suggest.';

const Id = z.string().regex(/^[a-z0-9_]{1,80}$/);

/** Notes grouped by demand and then by target, in the order they were written. */
function render(notes: readonly FeedbackNote[]): string[] {
  const out: string[] = [];
  const by = <K>(list: readonly FeedbackNote[], key: (n: FeedbackNote) => K) => {
    const groups = new Map<K, FeedbackNote[]>();
    for (const n of list) groups.set(key(n), [...(groups.get(key(n)) ?? []), n]);
    return groups;
  };
  for (const [demand, ofDemand] of by(notes, (n) => n.demand)) {
    out.push('', `## ${demand ? `Demand ${demand}` : 'No demand'}`);
    for (const [target, ofTarget] of by(ofDemand, (n) => n.target)) {
      const { targetName, targetType } = ofTarget[0] as FeedbackNote;
      out.push(`- ${targetName} (id: ${target}, ${targetType})`);
      for (const n of ofTarget) out.push(`  - [${n.kind}] ${n.text} (note ${n.id}, ${n.date.slice(0, 10)}, kit ${n.version})`);
    }
  }
  return out;
}

export function registerFeedback(server: McpServer, content: Content, store: FeedbackStore, now: () => Date): void {
  server.registerTool(
    'feedback',
    {
      title: 'Feedback notes about the kit',
      description: FEEDBACK_DESCRIPTION,
      inputSchema: {
        action: z.enum(['note', 'list', 'discard']).describe('note writes one note; list shows them; discard deletes the ones in ids.'),
        kind: z
          .enum(FEEDBACK_KINDS)
          .optional()
          .describe('helped, missing (the kit did not cover it), extra (not needed here), confusing or wrong. Required by note; filters list.'),
        target: Id.optional().describe(
          'Id of the step or lane (read_flow and guide_demand show them), note or tool. When a whole step is missing, the id of the demand.',
        ),
        demand: Id.optional().describe('Id of the demand in progress, e.g. feature. Default: the one of the step. Filters list.'),
        text: z.string().max(TEXT_LIMIT).optional().describe('One sentence about the step of the kit, without any data of the project.'),
        ids: z.array(z.string().regex(NOTE_ID)).min(1).max(100).optional().describe('Notes to discard, as list shows them.'),
        locale: z.enum(LOCALES).default('en').describe('Language of the names in the notes.'),
      },
      annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: true },
    },
    async ({ action, kind, target, demand, text, ids, locale }) => {
      try {
        if (action === 'discard') {
          if (!ids) throw new SekError('discard needs ids; use list to see them');
          const missing = store.discard(ids);
          const done = new Set(ids).size - missing.length;
          return success(`${done} note(s) deleted.${missing.length ? ` Not found: ${missing.join(', ')}.` : ''}`, { discarded: done, missing });
        }
        if (action === 'list') {
          const { notes: all, unreadable } = store.list();
          const notes = all.filter((n) => (!demand || n.demand === demand) && (!kind || n.kind === kind) && (!target || n.target === target));
          const broken = unreadable ? [`${unreadable} file(s) of the feedback folder could not be read and were left there.`] : [];
          if (!notes.length) return success(['No feedback note found on this machine.', ...broken].join('\n'), { notes, unreadable });
          const lines = [
            `Feedback notes, only on this machine (${notes.length}):`,
            ...render(notes),
            '',
            'Ask the user which ones to propose to the kit. For each one chosen call suggest once, with its target and text: kind step for a step, lane or demand; kind improvement or fix for a note or tool. The user reviews the text and sends the issue. After they say it was sent, or that a note is not worth keeping, use discard with its id.',
            ...broken,
          ];
          return success(lines.join('\n'), { notes, unreadable });
        }
        if (!kind || !target || !text) throw new SekError('note needs kind, target and text');
        const clean = cleanText(text);
        const [manifest, flows] = await Promise.all([content.manifest(locale), content.flows(locale)]);
        const found = findTarget(target, lookup(manifest), flows);
        if (!found) throw new SekError(`the kit has no step, lane, note or tool with id ${target}; read_flow and search show the ids`);
        if (demand && !isDemand(flows, demand)) throw new SekError(`the kit has no demand with id ${demand}`);
        const note = store.add({
          kind,
          target,
          targetType: found.type,
          targetName: found.name.slice(0, 300),
          demand: demand ?? found.demand,
          text: clean,
          date: now().toISOString(),
          version: manifest.version,
        });
        const where = inFlow(found.type) ? `${found.type} ${found.name}` : found.name;
        return success(`Noted on this machine: [${kind}] ${where} (note ${note.id}). Go on with the work; nothing was sent.`, { note });
      } catch (error) {
        return failure(error);
      }
    },
  );
}
