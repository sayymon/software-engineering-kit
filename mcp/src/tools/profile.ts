// SPDX-License-Identifier: MIT
// Tool `profile` (spec servidor-mcp, task 9): reads, sets or clears the local profile that guide_demand, roleplay and assess use.
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Content } from '../content.js';
import { LOCALES } from '../format.js';
import { CONTEXT_FIELDS, type Profile, ProfileSchema, type ProfileStore, acceptedValues, checkProfile } from '../profile.js';
import type { StarHint } from '../star-hint.js';
import { failure, success } from './result.js';

export const PROFILE_DESCRIPTION =
  "Read, set or clear the user's profile for the Software Engineering Kit: company size, starting point (greenfield or " +
  'brownfield), jurisdiction, team structure, client relation, role, position and level, and whether the user is a person ' +
  'or an agent. Other tools use it to tailor the answer. It stays only on this machine. Use action get to see the profile ' +
  'and the accepted values; set changes only the fields given; clear deletes it and the local assessment history.';

const field = (what: string) =>
  z
    .string()
    .regex(/^[a-z0-9_-]{1,60}$/)
    .optional()
    .describe(what);

function describeProfile(p: Profile): string {
  const entries = Object.entries(p);
  return entries.length ? entries.map(([k, v]) => `- ${k}: ${v}`).join('\n') : '- (empty: answers are for the general case)';
}

export function registerProfile(server: McpServer, content: Content, store: ProfileStore, star: StarHint): void {
  server.registerTool(
    'profile',
    {
      title: 'User profile',
      description: PROFILE_DESCRIPTION,
      inputSchema: {
        action: z.enum(['get', 'set', 'clear']).describe('get shows the profile and accepted values; set updates the given fields; clear deletes it.'),
        size: field(`Company size (${CONTEXT_FIELDS.size}): freelance, startup, pequena, media or grande.`),
        start: field('Starting point: projeto_novo (greenfield) or projeto_existente (brownfield).'),
        jurisdiction: field('Jurisdiction the software must comply with, free text in snake_case, e.g. brasil_lgpd.'),
        team: field('Team structure, e.g. uma_pessoa, papel_por_pessoa, pessoas_com_agentes.'),
        client: field('Relation with the client: produto_proprio or cliente_contratante.'),
        role: field('Role id in the kit, e.g. dev, qa, sre, tech_lead, pm.'),
        position: field('Position id in the kit, e.g. engenheiro_de_software. Use search with type cargo to find it.'),
        level: field('Level of the position, e.g. junior, pleno, senior.'),
        actor: z.enum(['person', 'agent']).optional().describe('Whether the user is a person or an agent.'),
        locale: z.enum(LOCALES).default('en').describe('Language of the accepted values.'),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    },
    async ({ action, locale, ...fields }) => {
      try {
        if (action === 'clear') {
          store.clear();
          return success('Profile and local assessment history deleted. Feedback notes, if any, stay: use feedback to list or discard them.', { profile: {} });
        }
        const guide = await content.guide(locale);
        if (action === 'set') {
          const given = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined));
          if (!Object.keys(given).length) return success('Nothing to set: give at least one field.', { profile: store.read() });
          const next = ProfileSchema.parse({ ...store.read(), ...given });
          // A new position without a level would keep the level of the previous one.
          if (given.position && !given.level) delete next.level;
          checkProfile(next, guide);
          store.save(next);
          return star.after(success(`Profile saved on this machine:\n${describeProfile(next)}`, { profile: next }), false);
        }
        const profile = store.read();
        const accepted = acceptedValues(guide);
        const levels = profile.position ? (guide.positions.find((p) => p.id === profile.position)?.levels.map((l) => l.level) ?? []) : [];
        const lines = Object.entries(accepted)
          .filter(([k]) => k !== 'position')
          .map(([k, v]) => `- ${k}: ${v.length ? v.join(', ') : 'free text'}`);
        const text = [
          `Profile (only on this machine):\n${describeProfile(profile)}`,
          '',
          'Accepted values:',
          ...lines,
          `- position: ${accepted.position?.length ?? 0} positions; use search with type cargo to find one`,
          ...(levels.length ? [`- level of ${profile.position}: ${levels.join(', ')}`] : []),
        ].join('\n');
        return star.after(success(text, { profile, accepted: { ...accepted, ...(levels.length ? { level: levels } : {}) } }), false);
      } catch (error) {
        return failure(error);
      }
    },
  );
}
