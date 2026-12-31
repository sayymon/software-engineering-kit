// SPDX-License-Identifier: MIT
// Contract of `api/glossario.json` (spec glossario-de-engenharia, Requirement 7).
import { z } from 'zod';
import { LOCALES } from '../content';

export const GlossarioApiSchema = z.object({
  locale: z.enum(LOCALES),
  termos: z.array(
    z.object({
      id: z.string().min(1),
      nome: z.string().min(1),
      /** Acronyms and synonyms. Unique across the glossary, ignoring case and accents. */
      aliases: z.array(z.string()),
      descricao: z.string().min(1),
      url: z.string(),
      status: z.enum(['rascunho', 'revisado', 'publicado']).optional(),
    }),
  ),
});
