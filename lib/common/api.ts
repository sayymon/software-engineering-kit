// SPDX-License-Identifier: MIT
// Contract of the generic endpoints of the static API (ADR 0005): `api/index.json` (every page) and `api/graph.json`
// (pages and typed edges). The site builds them in site/src/common/render/api.ts; the JSON Schema is generated from here.
import { z } from 'zod';
import { LOCALES } from './content';

const Locale = z.enum(LOCALES);

export const IndexApiSchema = z.object({
  locale: Locale,
  count: z.number().int().nonnegative(),
  items: z.array(
    z.object({
      id: z.string().min(1),
      tipo: z.string(),
      layer: z.string(),
      nome: z.string(),
      descricao: z.string(),
      url: z.string(),
      /** True when this locale has no translation and the pt-BR text is served. */
      fallback: z.boolean(),
      /**
       * Repository path of the source the page is built from (`content/...`): the note, its overlay, or the guide YAML.
       * Absent for pages with no file of their own. Read it at the release tag (spec servidor-mcp, ADR 0012).
       */
      fonte: z.string().optional(),
      /** Editorial state, only for the types that have one (spec sessao-editorial). `rascunho`: nobody reviewed it yet. */
      status: z.enum(['rascunho', 'revisado', 'publicado']).optional(),
      /** Date of the review, when there is one. */
      revisadoEm: z.string().optional(),
    }),
  ),
});
export type IndexApi = z.infer<typeof IndexApiSchema>;

export const GraphApiSchema = z.object({
  locale: Locale,
  nodes: z.array(z.object({ id: z.string().min(1), tipo: z.string(), layer: z.string(), nome: z.string() })),
  /** `kind` is the relation field name, or `body` for a wikilink in the text. */
  edges: z.array(z.object({ source: z.string(), target: z.string(), kind: z.string() })),
});
export type GraphApi = z.infer<typeof GraphApiSchema>;
