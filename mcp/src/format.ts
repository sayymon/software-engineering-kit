// SPDX-License-Identifier: MIT
// Format 1 of the content assets a kit release publishes for the MCP server (spec servidor-mcp, design "Conteúdo sob demanda"):
// one manifest, one flows file and one guide file per locale. The release tooling writes them and the server reads them, both through these
// schemas. A change a reader cannot ignore raises FORMAT; the server refuses a format it does not know.
import { z } from 'zod';

export const FORMAT = 1;
export const LOCALES = ['pt-BR', 'en'] as const;
export const Locale = z.enum(LOCALES);
export type Locale = z.infer<typeof Locale>;

const Tag = z.string().regex(/^v\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/);
const Sha256 = z.string().regex(/^[0-9a-f]{64}$/);
const Id = z.string().regex(/^[a-z0-9_-]{1,120}$/);
/** Path inside the cache: lowercase segments, no `..`, ends in `.md`. Built from the site route, never from agent input. */
export const LocalPath = z
  .string()
  .max(240)
  .regex(/^[a-z0-9][a-z0-9_-]*(\/[a-z0-9][a-z0-9_-]*)*\.md$/);
/** Repository path of a note, as the `fonte` field of the site API index. */
export const SourcePath = z
  .string()
  .max(240)
  .regex(/^content\/(pt-BR|en)\/[A-Za-z0-9_./-]+\.md$/)
  .refine((s) => !s.split('/').includes('..'), 'no parent segment');

const Header = {
  format: z.literal(FORMAT),
  version: Tag,
  locale: Locale,
  generatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
};

export const ManifestSchema = z
  .object({
    ...Header,
    /** Site with its base path, for absolute page urls (`https://host/base`). */
    site: z.url({ protocol: /^https$/ }),
    /** GitHub repository, `owner/name`. */
    repo: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/),
    items: z.array(
      z
        .object({
          id: Id,
          type: z.string(),
          layer: z.string(),
          name: z.string(),
          description: z.string(),
          /** Page path on the site, from the site root (`/en/fundamentals/patterns/cqrs/`). */
          url: z.string().startsWith('/'),
          fallback: z.boolean(),
        })
        .strict(),
    ),
    /** Relations between ids (`kind` is the field name, or `body` for a link in the text). */
    relations: z.array(z.object({ source: z.string(), target: z.string(), kind: z.string() }).strict()),
    /** Notes the server downloads on demand: where to read them at the tag, where to keep them, and their hash. */
    files: z.array(z.object({ id: z.string(), source: SourcePath, local: LocalPath, sha256: Sha256 }).strict()),
  })
  .strict();
export type Manifest = z.infer<typeof ManifestSchema>;

export const FlowsSchema = z
  .object({
    ...Header,
    /** Flow JSON of each demand, as `api/flows/<id>.json` of the site (contract `schema/api/flow.v1.json`). */
    flows: z.record(Id, z.record(z.string(), z.unknown())),
  })
  .strict();
export type Flows = z.infer<typeof FlowsSchema>;

/** File names of the release assets. */
export const manifestFileName = (locale: Locale, tag: string) => `kit-manifest-${locale}-${tag}.json.gz`;
export const flowsFileName = (locale: Locale, tag: string) => `kit-flows-${locale}-${tag}.json.gz`;

const Text = z.string().max(4000);
const Texts = z.array(Text).max(200);
const Ids = z.array(Id).max(200);

/**
 * Guide data for profile, guide_demand, roleplay and assess (spec servidor-mcp, design "Asset do guia"): what the notes do not
 * carry as Markdown. Built from the same content load as the site, with the locale overlay applied.
 */
export const GuideSchema = z
  .object({
    ...Header,
    roles: z.array(z.object({ id: Id, name: Text, description: Text, responsibilities: Texts, agent: z.enum(['nao', 'apoio', 'execucao']) }).strict()),
    positions: z.array(
      z
        .object({
          id: Id,
          name: Text,
          description: Text,
          track: Text,
          marketNames: Texts,
          roles: Ids,
          levels: z.array(
            z
              .object({
                level: Id,
                scope: Text,
                description: Text,
                expected: Text,
                next: z.array(z.object({ position: Id, level: Id }).strict()),
              })
              .strict(),
          ),
          selection: Ids,
        })
        .strict(),
    ),
    selectionStages: z.array(
      z
        .object({
          id: Id,
          name: Text,
          description: Text,
          mode: Text,
          format: Text,
          duration: Text,
          assesses: Texts,
          prepare: Texts,
          examples: Texts,
          pitfalls: Texts,
        })
        .strict(),
    ),
    rites: z.array(
      z
        .object({
          id: Id,
          name: Text,
          level: Text,
          goal: Text,
          cadence: Text,
          duration: Text,
          facilitator: Id.optional(),
          support: Ids,
          consulted: Ids,
          informed: Ids,
          premises: Texts,
          expected: Texts,
          avoid: Texts,
          outputs: Ids,
          techniques: Ids,
          questions: Texts,
          example: Text,
        })
        .strict(),
    ),
    /** Techniques of the guide (`tecnicas.yaml`), which have no Markdown note. */
    techniques: z.array(
      z
        .object({
          id: Id,
          name: Text,
          description: Text,
          whenToUse: Texts,
          whenToAvoid: Texts,
          example: Text,
          howToApply: Texts,
          expectedResult: Text,
        })
        .strict(),
    ),
    competencies: z.array(
      z.object({ id: Id, name: Text, halfLife: Text, study: Text, items: z.array(z.object({ name: Text, detail: Text }).strict()) }).strict(),
    ),
    selfAssessment: z.array(z.object({ area: Text, items: Texts }).strict()),
    checklist: z.array(z.object({ id: z.string().regex(/^[a-z]+\.[a-z0-9_]+$/), domain: Text, title: Text, check: Text, level: Text }).strict()),
    context: z.array(z.object({ id: Id, name: Text, description: Text, values: Texts }).strict()),
    /** Plans of each tool id, as `content/data/precos`: every price with its source and date. */
    prices: z.record(
      Id,
      z.array(
        z
          .object({
            name: Text.optional(),
            /** Model the price applies to, when the plan is per model. */
            model: Text.optional(),
            billing: Text,
            usd: z.number().min(0),
            unit: Text.optional(),
            from: z.boolean().optional(),
            note: Text.optional(),
            source: z.url({ protocol: /^https$/ }),
            date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
          })
          .strict(),
      ),
    ),
    /** Company sizes each tool declares it fits (`porte` of the tool note: freelance, pequena, media, grande). */
    toolSizes: z.record(Id, Ids),
    /** Weights of the build, buy or subscribe decision, per goal (`decisor.yaml`). */
    decision: z.object({ criteria: Ids, weights: z.record(Id, z.record(Id, z.number())) }).strict(),
  })
  .strict();
export type Guide = z.infer<typeof GuideSchema>;
export const guideFileName = (locale: Locale, tag: string) => `kit-guide-${locale}-${tag}.json.gz`;
