// SPDX-License-Identifier: MIT
import { z } from 'zod';
import { NivelDeDestaque } from './destaques';

/**
 * Criteria of the highlights (spec recomendacao-e-selos, Requirement 3): content/data/recomendacao/criterios.yaml. The text is
 * agnostic, because it says how to choose and never what was chosen. No highlight cites a criterion by id yet.
 */
export const TIPOS_COM_DESTAQUE = ['ferramenta', 'modelo', 'linha-de-tabela'] as const;
export const TIPOS_DE_EVIDENCIA = [
  'pesquisa-de-adocao',
  'padrao-aberto',
  'avaliacao-independente',
  'documentacao-oficial',
  'preco-oficial',
  'versao-publicada',
] as const;

export const Criterio = z
  .strictObject({
    id: z.string().regex(/^cr_[a-z0-9_]+$/, 'id starts with cr_ and is lowercase ascii'),
    nome: z.string().min(1),
    nivel: NivelDeDestaque,
    tipos: z.array(z.enum(TIPOS_COM_DESTAQUE)).min(1),
    /** Short text another person can check and reach the same answer. */
    regra: z.string().min(1),
    /** What settles it when more than three items meet the rule. */
    desempate: z.string().min(1),
    evidencias_minimas: z
      .array(z.strictObject({ tipo: z.enum(TIPOS_DE_EVIDENCIA), quantidade: z.number().int().positive(), independente: z.boolean() }))
      .min(1),
    validade_dias: z.number().int().positive().max(365),
    papel_padrao: z.string().min(1),
  })
  .superRefine((c, ctx) => {
    // A claim of quality needs someone other than the vendor. Price and features may come from the vendor's own page.
    if (c.nivel !== 'custo-beneficio' && !c.evidencias_minimas.some((e) => e.independente))
      ctx.addIssue({ code: 'custom', path: ['evidencias_minimas'], message: `${c.nivel} needs at least one independent evidence` });
  });
export type Criterio = z.infer<typeof Criterio>;
export const Criterios = z.strictObject({ criterios: z.array(Criterio).min(1) });
