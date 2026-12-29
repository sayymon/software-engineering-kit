// SPDX-License-Identifier: MIT
import { NAO_VERIFICADO } from '../../common/verificacao';
import { z } from 'zod';
import { BASE_TRANSLATABLE, baseShape, httpsUrl, isoDate, numberOrUnverified, text, wikilink, wikilinks } from '../../common/schema/common';
import { Destaques } from './destaques';
import { portes } from './porte';

const vocab = z.array(z.string());
const kebab = z.string().regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/);

export const Ferramenta = z.strictObject({
  ...baseShape,
  tipo: z.literal('ferramenta'),
  formasDeEntrega: vocab.optional(),
  empresa: wikilink.or(text).optional(),
  /** Official address of the tool. */
  website: httpsUrl.optional(),
  categorias: wikilinks.optional(),
  funcionalidades: wikilinks.optional(),
  casosDeUso: wikilinks.optional(),
  /** Techniques the tool carries out: the smaller unit points to the larger (spec correcoes-da-avaliacao, D22). */
  tecnicas: wikilinks.optional(),
  padroes: wikilinks.optional(),
  algoritmos: wikilinks.optional(),
  estruturasDeDados: wikilinks.optional(),
  destaques: Destaques.optional(),
  modelos: wikilinks.optional(),
  modeloContratacao: vocab.optional(),
  plataformas: vocab.optional(),
  linguagens: vocab.optional(),
  porte: portes.optional(),
  segmentos: vocab.optional(),
  restricoes: vocab.optional(),
  /** SPDX ids of the licenses confirmed from an official source (see the `licenca` notes). Empty when unknown. */
  licenca: z.array(text).optional(),
});
export const FERRAMENTA_TRANSLATABLE = [...BASE_TRANSLATABLE, 'restricoes'] as const;

export const Categoria = z.strictObject({
  ...baseShape,
  tipo: z.literal('categoria'),
  slug: kebab,
  grupo: text,
  excecao: z.string().optional(),
  guia: z.array(z.string()).optional(),
});
export const CATEGORIA_TRANSLATABLE = [...BASE_TRANSLATABLE, 'grupo', 'excecao'] as const;

const parametro = z.strictObject({
  chave: text,
  valor: z.union([z.string(), z.number(), z.boolean()]),
  fonte: text,
});

const variacao = z.strictObject({
  id: kebab,
  nome: text,
  descricao: z.string().optional(),
  funcionalidades: wikilinks.optional(),
  excecao: z.string().optional(),
  parametros: z.array(parametro).optional(),
  verificadoEm: isoDate.optional(),
});

export const CasoDeUso = z.strictObject({
  ...baseShape,
  tipo: z.literal('caso-de-uso'),
  nivel: z.enum(['macro', 'caso']),
  eixo: z.enum(['tarefa', 'cenario']).optional(),
  /** Empty string for macro level use cases (no parent). */
  macro: wikilink.or(z.literal('')).optional(),
  funcionalidadesNecessarias: wikilinks.optional(),
  categorias: wikilinks.optional(),
  /** What a model must take in or give back to serve this use case. A model that declares the use case without it fails `coerencia`. */
  modalidadesExigidas: z.strictObject({ entrada: vocab.optional(), saida: vocab.optional() }).optional(),
  criteriosDesempate: vocab.optional(),
  criterioPadrao: z.enum(['custo', 'privacidade-de-dados', 'lock-in']).optional(),
  porte: portes.optional(),
  segmentos: vocab.optional(),
  nicho: z.string().optional(),
  variacoes: z.array(variacao).optional(),
});
export const CASO_DE_USO_TRANSLATABLE = [...BASE_TRANSLATABLE, 'nicho'] as const;

export const Empresa = z.strictObject({
  ...baseShape,
  tipo: z.literal('empresa'),
  setor: z.string().optional(),
  website: httpsUrl.optional(),
  sede: z.string().optional(),
  ferramentas: wikilinks.optional(),
  modelos: wikilinks.optional(),
  /**
   * Job titles the company publishes in its own career ladder (spec cargos-e-carreira, R4): the cargo of the kit, the
   * level names as the company writes them, and the primary source with the access date. The cargo never lists companies.
   */
  cargos: z
    .array(
      z.strictObject({
        cargo: wikilink,
        niveisPublicados: z.array(z.string().min(1)).min(1).optional(),
        fonte: httpsUrl,
        acesso: isoDate,
      }),
    )
    .optional(),
  /**
   * Official pages where the company describes its hiring process (spec cargos-e-carreira, R6.3): which hiring steps of
   * the kit it uses, the source, when it was published (if the page says) and the access date. Candidate reports are not
   * primary sources and stay out.
   */
  processoSeletivo: z
    .array(
      z.strictObject({
        titulo: z.string().min(1),
        etapas: z.array(wikilink).min(1),
        fonte: httpsUrl,
        publicadoEm: isoDate.optional(),
        acesso: isoDate,
      }),
    )
    .optional(),
});
export const EMPRESA_TRANSLATABLE = [...BASE_TRANSLATABLE, 'setor'] as const;

export const Modelo = z.strictObject({
  ...baseShape,
  tipo: z.literal('modelo'),
  familia: z.string().optional(),
  empresa: wikilink.optional(),
  lancamento: isoDate.or(z.string().regex(/^\d{4}-\d{2}$/, 'month as YYYY-MM')).optional(),
  status: z.enum(['ativo', 'legado', 'preview', 'descontinuado']).optional(),
  idModeloApi: z.string().optional(),
  contextoTokens: numberOrUnverified.optional(),
  saidaMaxTokens: numberOrUnverified.optional(),
  modalidadesEntrada: vocab.optional(),
  modalidadesSaida: vocab.optional(),
  precoEntradaUSD: numberOrUnverified.optional(),
  precoSaidaUSD: numberOrUnverified.optional(),
  precoCacheUSD: numberOrUnverified.optional(),
  licenca: z.string().optional(),
  disponibilidade: z.array(z.enum(['api', 'assinatura', 'pesos-abertos'])).optional(),
  ferramentas: wikilinks.optional(),
  categorias: wikilinks.optional(),
  funcionalidades: wikilinks.optional(),
  casosDeUso: wikilinks.optional(),
  padroes: wikilinks.optional(),
  destaques: Destaques.optional(),
  benchmarks: wikilinks.optional(),
  fontePreco: z.string().optional(),
});
export const MODELO_TRANSLATABLE = [...BASE_TRANSLATABLE] as const;

const resultado = z
  .strictObject({
    modelo: wikilink,
    valor: numberOrUnverified,
    unidade: z.string().optional(),
    origem: z.enum(['autodeclarado-fornecedor', 'tabela-oficial-benchmark', 'leaderboard-oficial', 'artigo', 'terceiro-independente', NAO_VERIFICADO]),
    /** Who ran the test. Required when the origin is an article. */
    quemMediu: z.string().optional(),
    /** Exact model version and effort that was tested, as the source writes it. */
    configuracao: z.string().optional(),
    /** Standard error, in the unit of `valor`. */
    erroPadrao: z.number().nonnegative().optional(),
    /** Day of the run; `data` is the day the kit read the source. */
    medidoEm: isoDate.optional(),
    fonte: z.string(),
    data: z.string(),
    nota: z.string().optional(),
  })
  .refine((r) => r.origem !== 'artigo' || Boolean(r.quemMediu), { path: ['quemMediu'], message: 'a result from an article says who measured it' });

export const Benchmark = z.strictObject({
  ...baseShape,
  tipo: z.literal('benchmark'),
  area: z.string(),
  avalia: z.string().optional(),
  metodo: z.string().optional(),
  metrica: z.string().optional(),
  escala: z.string().optional(),
  limitacoes: z.string().optional(),
  saturacao: z.enum(['baixa', 'media', 'alta', NAO_VERIFICADO]).optional(),
  contaminacao: z.string().optional(),
  mantenedor: z.string().optional(),
  website: z.string().optional(),
  funcionalidadesMedidas: wikilinks.optional(),
  casosDeUso: wikilinks.optional(),
  modelosAvaliados: wikilinks.optional(),
  /** Two results closer than this are a tie. */
  margem: z.strictObject({ pontos: z.number().positive(), fonte: z.string(), data: isoDate }).optional(),
  resultados: z.array(resultado).optional(),
});
export const BENCHMARK_TRANSLATABLE = [...BASE_TRANSLATABLE, 'avalia', 'metodo', 'metrica', 'escala', 'limitacoes', 'contaminacao'] as const;

export const Funcionalidade = z.strictObject({
  ...baseShape,
  tipo: z.literal('funcionalidade'),
});
export const FUNCIONALIDADE_TRANSLATABLE = [...BASE_TRANSLATABLE] as const;
