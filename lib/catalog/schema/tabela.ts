// SPDX-License-Identifier: MIT
import { z } from 'zod';
import { Destaques } from './destaques';
import { portes } from './porte';

/** Row of the tool tables (tools without an atomic note). Keeps the source row contract 1:1. */
const rowId = z.string().regex(/^[a-z0-9][a-z0-9_.-]*$/, 'row id must be lowercase ascii');
const stringList = z.array(z.string());

export const TabelaRow = z.strictObject({
  id: rowId,
  nome: z.string().min(1),
  categorias: stringList.min(1),
  /** Ids of the use case and pattern notes the tool declares. The note shows the row back (spec revisao-editorial-agnostica). */
  casosDeUso: z.array(rowId).optional(),
  padroes: z.array(rowId).optional(),
  /** Highlights the tool declares in a category or use case (spec revisao-editorial-agnostica, D8). */
  destaques: Destaques.optional(),
  empresa: z.string().optional(),
  url: z.string().optional(),
  plataformas: stringList,
  linguagens: stringList,
  porte: portes,
  segmentos: stringList,
  nota: z.string().optional(),
});
export type TabelaRow = z.infer<typeof TabelaRow>;
export const TabelaRows = z.array(TabelaRow);
