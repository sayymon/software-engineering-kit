// SPDX-License-Identifier: MIT
import { z } from 'zod';
import { id, isoDate, statusEditorial, text } from './common';

/** One review batch: `content/data/editorial/lotes/<nn>-<nome>.yaml` (spec sessao-editorial). */
export const LoteEditorial = z
  .strictObject({
    lote: z.number().int().positive(),
    nome: text,
    data: isoDate,
    /** Role that reviewed, from the guide. Never the name of a person. */
    papel: id,
    itens: z
      .array(
        z.strictObject({
          id: text,
          estado: statusEditorial,
          fontes_relidas: z.array(z.strictObject({ id: text, data: isoDate })).optional(),
          correcoes: z.array(text).optional(),
          /** What is still open. Required for `revisado`, and forbidden for `publicado`. */
          pendencia: text.optional(),
          /** Why the item stays in or went back to `rascunho`. */
          rebaixado: text.optional(),
          /** Names rule 5 finds that are common words in this item, with the reason. */
          excecoes_regra_5: z.array(z.strictObject({ nome: text, motivo: text })).optional(),
        }),
      )
      .min(1)
      .max(60),
  })
  .superRefine((l, ctx) => {
    for (const [i, x] of l.itens.entries()) {
      const erro = (message: string): void => ctx.addIssue({ code: 'custom', path: ['itens', i], message: `${x.id}: ${message}` });
      if (x.estado === 'rascunho' && !x.rebaixado) erro('rascunho num lote precisa de `rebaixado` com o motivo');
      if (x.estado === 'revisado' && !x.pendencia) erro('revisado precisa de `pendencia`');
      if (x.estado === 'publicado' && x.pendencia) erro('publicado não pode ter pendência');
    }
  });
export type LoteEditorial = z.infer<typeof LoteEditorial>;
