// SPDX-License-Identifier: MIT
// Conceptual types born in the guide YAML: technique, strategy and requirement.
import { z } from 'zod';
import { text } from '../../common/schema/common';
import { conceitual } from '../../common/schema/conceitual';

export const Tecnica = z.strictObject({
  ...conceitual,
  /** Guide techniques accept a single `quando_usar` entry (the kit conceptual notes require two). */
  quando_usar: z.array(text).min(1).optional(),
  tipo: z.literal('tecnica'),
  /** Accepted and ignored: the drafts of a technique made by sek-mcp up to 2.19.0 still write it. Only `false` ever meant a draft. */
  publico: z.literal(false).optional(),
  /** Guide technique fields kept 1:1 (free text lists and structures). */
  como_aplicar: z.array(z.string()).optional(),
  resultado_esperado: z.string().optional(),
  /** Yes or no questions to check before calling it done (spec lacunas-por-papel, TL1). */
  checklist: z.array(text).min(1).optional(),
  /** Table of the technique, such as the severity matrix. Every row has one cell per column. */
  matriz: z
    .strictObject({ colunas: z.array(text).min(2), linhas: z.array(z.array(text)).min(1) })
    .refine((m) => m.linhas.every((l) => l.length === m.colunas.length), 'every row needs one cell per column')
    .optional(),
  perspectivas: z.unknown().optional(),
  formato_de_comentario: z.unknown().optional(),
  boas_praticas: z.unknown().optional(),
  niveis: z.unknown().optional(),
  classificacao_de_comentarios: z.unknown().optional(),
});
export const Estrategia = z.strictObject({ ...conceitual, tipo: z.literal('estrategia') });
export const Requisito = z.strictObject({
  ...conceitual,
  tipo: z.literal('requisito'),
  categoria: z.enum(['funcional', 'nao-funcional']).optional(),
});
