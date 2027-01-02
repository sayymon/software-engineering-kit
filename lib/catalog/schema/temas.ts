// SPDX-License-Identifier: MIT
import { z } from 'zod';

const Texto = z.strictObject({ 'pt-BR': z.string().min(1), en: z.string().min(1) });
const Slug = z.string().regex(/^[a-z]+$/);

/** Picks the notes of a folder of `fundamentals/`, optionally only those with a given field or tag. */
export const SeletorDeTema = z.strictObject({
  pasta: z.string().min(1),
  subfamilia: z.string().min(1).optional(),
  familia: z.string().min(1).optional(),
  area: z.string().min(1).optional(),
  tag: z.string().min(1).optional(),
});
export type SeletorDeTema = z.infer<typeof SeletorDeTema>;

const GrupoDoTema = z.strictObject({
  id: Slug,
  nome: Texto,
  seletores: z.array(SeletorDeTema).min(1).optional(),
  /** An id wins over every selector. */
  ids: z.array(z.string().min(1)).min(1).optional(),
  /** Shows the notes in the order of `ids`, for a group meant to be studied in sequence. Otherwise the order is alphabetical. */
  em_ordem: z.literal(true).optional(),
});

/** content/data/temas-fundamentos.json (spec temas-de-fundamentos): how the Fundamentos layer is presented, apart from its folders. */
export const TemasDeFundamentos = z.strictObject({
  temas: z
    .array(
      z.strictObject({
        id: Slug,
        nome: Texto,
        descricao: Texto,
        /** Ids of the notes to read first, in order. */
        comece: z.array(z.string().min(1)).min(1).max(3),
        grupos: z.array(GrupoDoTema).min(1),
      }),
    )
    .min(1),
});
export type TemasDeFundamentos = z.infer<typeof TemasDeFundamentos>;
export type TemaDeFundamentos = TemasDeFundamentos['temas'][number];
export type GrupoDeTema = TemaDeFundamentos['grupos'][number];
