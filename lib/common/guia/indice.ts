// SPDX-License-Identifier: MIT
// `api/guia.json`: the light index the guided conversation searches (spec autoavaliacao-com-ia-local).
import { z } from 'zod';

export const TIPOS_DO_GUIA = [
  'ferramenta',
  'tecnica',
  'padrao',
  'antipadrao',
  'guia-pratico',
  'jornada',
  'competencia',
  'certificacao',
  'demanda',
  'stack',
  'skill',
  'abordagem',
  'algoritmo',
  'estrutura-de-dados',
] as const;

export const GuiaApiSchema = z.object({
  /** Categories that have at least one item: the subjects a person can name. */
  assuntos: z.array(z.object({ id: z.string(), nome: z.string(), aliases: z.array(z.string()) })).default([]),
  itens: z.array(
    z.object({
      id: z.string(),
      tipo: z.string(),
      nome: z.string(),
      url: z.string(),
      resumo: z.string(),
      categorias: z.array(z.string()),
      papeis: z.array(z.string()),
      grupos: z.array(z.string()),
      ref: z.number().int().nonnegative(),
    }),
  ),
});
