// SPDX-License-Identifier: MIT
// Tool `suggest` (spec servidor-mcp, task 8): prepares a contribution to the kit; the person sends it with their own account.
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Content } from '../content.js';
import { LOCALES } from '../format.js';
import { type Lookup, lookup, normalize, search, siteUrl } from '../index-search.js';
import type { StarHint } from '../star-hint.js';
import { issueLink, KINDS, prSteps, techniqueDraft, toolDraft } from '../suggest.js';
import { findTarget } from '../targets.js';
import { failure, success } from './result.js';

export const SUGGEST_DESCRIPTION =
  'Prepare a suggestion to improve the Software Engineering Kit: a new tool or technique, an improvement or a fix to a note, or a ' +
  'change to a step of a demand flow (kind step). Returns ' +
  'similar items that already exist, a prefilled GitHub issue link and, for a new tool or technique, a draft in the kit ' +
  'format with the PR steps. Nothing is sent: show the link to the user, who opens it with their own account. Check the ' +
  'similar items first; if one matches, suggest a fix to it instead.';

/** Items close to a title: the whole title first, then each word of 3 or more letters, up to 5 items. */
function similarItems(l: Lookup, title: string) {
  const found = new Map(search(l, title, undefined, 5).map((i) => [i.id, i]));
  for (const word of normalize(title).split(/[^\p{L}\p{N}]+/u)) {
    if (found.size >= 5) break;
    if (word.length < 3) continue;
    for (const i of search(l, word, undefined, 5)) if (found.size < 5) found.set(i.id, i);
  }
  return [...found.values()];
}

export function registerSuggest(server: McpServer, content: Content, star: StarHint, today: () => string): void {
  server.registerTool(
    'suggest',
    {
      title: 'Suggest a change to the kit',
      description: SUGGEST_DESCRIPTION,
      inputSchema: {
        kind: z.enum(KINDS).describe('What is being suggested; step is for a step, a lane or a whole demand flow.'),
        title: z.string().min(3).max(120).describe('Name of the tool or technique, or a short title of the change.'),
        description: z.string().min(10).max(6000).describe('What it is or what should change, and why.'),
        sources: z
          .array(
            z.object({
              url: z
                .string()
                .url()
                .max(500)
                .regex(/^https:\/\//, 'sources must be https'),
              date: z
                .string()
                .regex(/^\d{4}-\d{2}-\d{2}$/)
                .optional()
                .describe('When the source was read, YYYY-MM-DD.'),
            }),
          )
          .max(10)
          .default([])
          .describe('Official sources, with the date they were read. Without a date the source is marked "não verificado".'),
        target: z
          .string()
          .regex(/^[a-z0-9_]{1,80}$/)
          .optional()
          .describe('Id of the existing item to fix or improve; required by step (read_flow and guide_demand show the ids).'),
        locale: z.enum(LOCALES).default('en').describe('Language used to look for similar items.'),
      },
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    async (args) => {
      try {
        const l = lookup(await content.manifest(args.locale));
        if (args.kind === 'step' && !args.target)
          return success('kind step needs target: the id of the step, lane or demand. Use read_flow to find it.', { found: false });
        // Starts, ends and calls of a flow are not in the manifest, so the flows are read when it does not have the id.
        const item = args.target ? l.byId.get(args.target) : undefined;
        const target = item
          ? { id: item.id, name: item.name, url: siteUrl(l.manifest, item.url) }
          : args.target
            ? findTarget(args.target, l, await content.flows(args.locale))
            : undefined;
        if (args.target && !target)
          return success(
            `The kit has no item with id ${args.target}. Use search to find the id${args.kind === 'step' ? ', or read_flow for a step.' : ', or leave target out.'}`,
            { found: false },
          );
        // Notes close to the words of a step say nothing about the step.
        const similar = (args.kind === 'step' ? [] : similarItems(l, args.title))
          .filter((i) => i.id !== args.target)
          .map((i) => ({ id: i.id, type: i.type, name: i.name, url: siteUrl(l.manifest, i.url) }));
        const issue = issueLink({ ...args, version: l.manifest.version });
        const draft = args.kind === 'tool' ? toolDraft(args, today()) : args.kind === 'technique' ? techniqueDraft(args) : undefined;
        const steps = draft ? prSteps(args.kind, draft.path) : undefined;

        const out: string[] = [];
        if (similar.length) {
          out.push('Similar items already in the kit (check with the user before suggesting something new):');
          out.push(...similar.map((s) => `- ${s.name} (id: ${s.id}, type: ${s.type}) ${s.url}`), '');
        } else if (args.kind !== 'step') out.push('No similar item found in the kit.', '');
        if (target) out.push(`Target: ${target.name} (id: ${target.id})${target.url ? ` ${target.url}` : ''}`, '');
        out.push(`Issue link (the user opens it with their own GitHub account):\n${issue.url}`);
        if (issue.truncated) out.push('(The description was cut to fit the link; the user should paste the rest in the issue.)');
        if (draft && steps) {
          out.push(
            '',
            `Draft for ${draft.path}:`,
            '```',
            draft.content.trimEnd(),
            '```',
            '',
            'PR steps, if the user prefers a PR:',
            ...steps.map((s, i) => `${i + 1}. ${s}`),
          );
        }
        const result = success(out.join('\n'), { similar, issueUrl: issue.url, truncated: issue.truncated, ...(draft ? { draft, steps } : {}) });
        return star.after(result, true);
      } catch (error) {
        return failure(error);
      }
    },
  );
}
