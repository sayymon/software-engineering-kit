// SPDX-License-Identifier: MIT
import { z } from 'zod';
import {
  BASE_TRANSLATABLE,
  CONCEITUAL_TRANSLATABLE,
  baseShape,
  bigO,
  bigOOrNa,
  conceitualShape,
  statusEditorial,
  text,
  tradeoffs,
  wikilinks,
} from '../../common/schema/common';

export const Padrao = z.strictObject({
  ...baseShape,
  ...conceitualShape,
  tipo: z.literal('padrao'),
  categorias: wikilinks.optional(),
  familia: z.enum(['distribuido-arquitetura', 'gof', 'ia', 'seguranca']),
  subfamilia: z.string().optional(),
  problema: z.string().optional(),
  tradeoffs: tradeoffs.optional(),
  consequencias: z.array(text).optional(),
  /** What can be observed when the pattern starts to pay off, and when it does not yet. A number needs a source of the note. */
  sinais: z.strictObject({ compensa: z.array(text).min(1), nao_compensa: z.array(text).min(1) }).optional(),
  padroes: wikilinks.optional(),
  casosDeUso: wikilinks.optional(),
  variacoes: z.array(z.string()).optional(),
  notaCompleta: wikilinks.optional(),
});
export const PADRAO_TRANSLATABLE = [...CONCEITUAL_TRANSLATABLE, 'subfamilia', 'problema', 'tradeoffs', 'consequencias', 'sinais'] as const;

/** A solution that looks right and costs more than it gives (spec lacunas-por-papel, A2). `corrigidoPor` is the way out that has a note. */
export const Antipadrao = z.strictObject({
  ...baseShape,
  tipo: z.literal('antipadrao'),
  descricao: text,
  exemplo: text,
  sintomas: z.array(text).min(2),
  causas: z.array(text).min(1),
  consequencias: z.array(text).min(1),
  saida: z.array(text).min(2),
  corrigidoPor: wikilinks.min(1),
  status: statusEditorial.default('rascunho'),
});
export const ANTIPADRAO_TRANSLATABLE = [...BASE_TRANSLATABLE, 'exemplo', 'sintomas', 'causas', 'consequencias', 'saida'] as const;

const implementacao = z.strictObject({
  linguagemReferencia: z.string(),
  versao: z.string(),
  bibliotecaPadrao: z.string().optional(),
  casosDeBorda: z.array(text).min(2).optional(),
});

export const AREAS_ALGORITMO = ['ordenacao', 'busca', 'grafos', 'programacao-dinamica', 'guloso', 'divisao-e-conquista', 'backtracking', 'strings'] as const;

export const Algoritmo = z.strictObject({
  ...baseShape,
  ...conceitualShape,
  tipo: z.literal('algoritmo'),
  area: z.enum(AREAS_ALGORITMO),
  subarea: z.string().optional(),
  classeDoAlgoritmo: z.string().optional(),
  entrada: z.string(),
  saida: z.string(),
  complexidade: z.strictObject({
    tempoMelhor: bigOOrNa,
    tempoMedio: bigOOrNa,
    tempoPior: bigO,
    memoria: z.string(),
    observacao: z.string().optional(),
  }),
  preCondicoes: z.array(text).min(1),
  limitacoes: z.array(text).min(1),
  exemplosDeUso: z.array(text).min(2),
  estruturasDeDados: wikilinks.optional(),
  algoritmosRelacionados: wikilinks.optional(),
  padroes: wikilinks.optional(),
  implementacao: implementacao.optional(),
});
export const ALGORITMO_TRANSLATABLE = [
  ...CONCEITUAL_TRANSLATABLE,
  'subarea',
  'classeDoAlgoritmo',
  'entrada',
  'saida',
  'preCondicoes',
  'limitacoes',
  'exemplosDeUso',
] as const;

export const EstruturaDeDados = z.strictObject({
  ...baseShape,
  ...conceitualShape,
  tipo: z.literal('estrutura-de-dados'),
  familia: z.enum(['linear', 'associativa', 'arvore', 'grafo', 'especializada']),
  operacoes: z.array(z.strictObject({ nome: text, melhor: bigOOrNa, medio: bigOOrNa, pior: bigO, observacao: z.string().optional() })).min(1),
  memoria: bigO,
  propriedades: z.array(text).optional(),
  tradeoffs,
  casosDeBorda: z.array(text).min(2),
  exemplosDeUso: z.array(text).optional(),
  estruturasRelacionadas: wikilinks.optional(),
  algoritmosRelacionados: wikilinks.optional(),
  padroes: wikilinks.optional(),
  implementacao: implementacao.optional(),
});
export const ESTRUTURA_TRANSLATABLE = [...CONCEITUAL_TRANSLATABLE, 'propriedades', 'tradeoffs', 'casosDeBorda', 'exemplosDeUso'] as const;
