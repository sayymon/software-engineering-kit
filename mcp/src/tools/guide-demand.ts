// SPDX-License-Identifier: MIT
// Tool `guide_demand` (spec servidor-mcp, task 10): how to run a demand with the kit for this profile, with economy and
// optimization tips that carry source and date. The saved profile is used; arguments override it for one call.
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { Content } from '../content.js';
import { guideDemand, listDemands, matchDemand } from '../demand.js';
import { LOCALES } from '../format.js';
import { lookup } from '../index-search.js';
import { checkProfile, type Profile, type ProfileStore } from '../profile.js';
import type { StarHint } from '../star-hint.js';
import { VARIANT } from '../variants.js';
import { failure, success } from './result.js';

const Value = z.string().regex(/^[a-z0-9_-]{1,60}$/);

export const GUIDE_DEMAND_DESCRIPTION =
  'Guide a piece of work (a feature, bug, incident, migration, spike, project, proposal, presentation and other demands) ' +
  "with the Software Engineering Kit, for the user's profile: the steps of their role first, the contextual decisions " +
  'resolved by company size and team structure, techniques and artifacts of each step, what an agent can do or what ' +
  'needs a person, and economy and optimization tips, each with its source and date. Uses the saved profile (profile ' +
  'tool); pass role, size, team or actor to override it for this call. demand takes an id or the words of the user. ' +
  'variants (how the team works with AI, the layer that changes, AI in the product) change the steps; the first call lists the ones of the demand.';

export function registerGuideDemand(server: McpServer, content: Content, profiles: ProfileStore, star: StarHint): void {
  server.registerTool(
    'guide_demand',
    {
      title: 'Guide a demand',
      description: GUIDE_DEMAND_DESCRIPTION,
      inputSchema: {
        demand: z.string().min(2).max(200).describe('Demand id (feature, bug, incidente, migracao…) or the words of the user.'),
        role: Value.optional().describe('Role id (dev, qa, pm, tech_lead, sre…); default: the saved profile.'),
        size: Value.optional().describe('Company size: freelance, startup, pequena, media or grande; default: the saved profile.'),
        team: Value.optional().describe('Team structure (uma_pessoa, papeis_acumulados, papel_por_pessoa, pessoas_com_agentes, agentes_com_revisao).'),
        complexity: z.enum(['baixa', 'media', 'alta']).optional().describe('How complex this demand is; it belongs to the demand and is never saved.'),
        impact: z.enum(['baixo', 'medio', 'alto']).optional().describe('How much harm a failure of this demand can do; ask the user, never assume.'),
        variants: z
          .array(z.string().regex(VARIANT))
          .max(30)
          .optional()
          .describe(
            'Variants of the demand as axis:option (modo_ia:sem_agentes, camada:back); lane@axis:option for one lane only. Ask the user, never assume.',
          ),
        actor: z.enum(['person', 'agent']).optional().describe('Who does the work: a person or an agent; default: the saved profile, else person.'),
        locale: z.enum(LOCALES).default('en').describe('Content language: pt-BR or en.'),
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    },
    async (args) => {
      try {
        const [flows, manifest, guide] = await Promise.all([content.flows(args.locale), content.manifest(args.locale), content.guide(args.locale)]);
        const overrides: Profile = Object.fromEntries(
          Object.entries({ role: args.role, size: args.size, team: args.team, actor: args.actor }).filter(([, v]) => v),
        );
        checkProfile(overrides, guide);
        const profile = {
          ...profiles.read(),
          ...overrides,
          ...(args.complexity ? { complexity: args.complexity } : {}),
          ...(args.impact ? { impact: args.impact } : {}),
        };
        const match = matchDemand(flows.flows, args.demand);
        if (!match.id)
          return success(
            [
              `No demand name matches "${args.demand}". Pick one with the user from what each is for, and call again with its id:`,
              ...listDemands(flows.flows),
            ].join('\n'),
            { demand: null },
          );
        const raw = flows.flows[match.id] as Record<string, unknown>;
        const g = guideDemand(raw, lookup(manifest), guide, profile, args.variants, flows.flows.comum);
        const note = match.alternatives.length
          ? `Matched "${args.demand}" to ${match.id}; confirm with the user. Other candidates: ${match.alternatives.join(', ')}.\n\n`
          : '';
        return star.after(success(note + g.text, { ...g, text: undefined, alternatives: match.alternatives }), true);
      } catch (error) {
        return failure(error);
      }
    },
  );
}
