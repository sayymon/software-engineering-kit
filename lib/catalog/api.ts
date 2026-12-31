// SPDX-License-Identifier: MIT
// Contract of the Catalogo endpoints of the static API (ADR 0005): `api/catalog.json` (Entities of the Catalogo Area with
// their Facet values already extracted) and `api/facets.json` (Facet definitions and base counts). The site builds them in
// site/src/catalog/render/catalog-api.ts with these types; the island reads them; the JSON Schema is generated from here.
import { z } from 'zod';
import { LOCALES } from '../common/content';

const Locale = z.enum(LOCALES);
/** campo da Faceta -> valores normalizados da Entidade. Só campos com valor. */
const Facetas = z.record(z.string(), z.array(z.string()));

export const AtalhoDoCatalogoSchema = z.object({ tipo: z.enum(['empresa', 'guia', 'stack', 'padrao']), id: z.string(), nome: z.string(), url: z.string() });
export type AtalhoDoCatalogo = z.infer<typeof AtalhoDoCatalogoSchema>;

export const OpcaoDeFaixaSchema = z.object({
  id: z.string(),
  nome: z.string(),
  tipo: z.string(),
  /** Link canônico da nota. Ausente em linhas `tabela:` sem página no site. */
  url: z.string().optional(),
  /** Link externo declarado pela linha da tabela, nunca inferido. */
  urlExterna: z.string().optional(),
  empresa: z.string().optional(),
  preco: z.union([z.number(), z.string()]).optional(),
  /** `nota` da linha `tabela:`; notas com página usam o `resumo` do item. */
  resumo: z.string().optional(),
  facetas: Facetas,
  atalhos: z.array(AtalhoDoCatalogoSchema).optional(),
});
export type OpcaoDeFaixa = z.infer<typeof OpcaoDeFaixaSchema>;

export const FaixasDoCatalogoSchema = z.object({
  maisBarata: z.array(OpcaoDeFaixaSchema),
  custoBeneficio: z.array(OpcaoDeFaixaSchema),
  qualidadeMaxima: z.array(OpcaoDeFaixaSchema),
  essenciais: z.array(z.string()),
});
export type FaixasDoCatalogo = z.infer<typeof FaixasDoCatalogoSchema>;

export const RefDoCatalogoSchema = z.object({ nome: z.string(), url: z.string().optional() });
export type RefDoCatalogo = z.infer<typeof RefDoCatalogoSchema>;

export const DetalheDoCatalogoSchema = z.object({
  empresa: z.string().optional(),
  casosDeUso: z.array(RefDoCatalogoSchema).optional(),
  funcionalidades: z.array(RefDoCatalogoSchema).optional(),
  alternativas: z.array(RefDoCatalogoSchema).optional(),
});
export type DetalheDoCatalogo = z.infer<typeof DetalheDoCatalogoSchema>;

/** Step of a demand that cites a category: why the roles in `facetas.papeis` use it (spec experiencia-por-papel, Requirement 6). */
export const MotivoPapelSchema = z.object({
  demanda: z.string(),
  /** Name of the demand. */
  nome: z.string(),
  passo: z.string(),
  rotulo: z.string(),
  /** Page of the demand, without fragment. */
  url: z.string(),
  /** Entity ids of the roles that do or approve the step, as in the `papeis` facet. */
  papeis: z.array(z.string()),
});
export type MotivoPapel = z.infer<typeof MotivoPapelSchema>;

export const ItemDoCatalogoSchema = z.object({
  id: z.string().min(1),
  tipo: z.string(),
  nome: z.string(),
  /** Same text as `api/index.json` (the engine searches id, nome and descricao; the list may shorten it for display). */
  descricao: z.string(),
  url: z.string(),
  facetas: Facetas,
  /** Resumo para o card: o campo `descricao` ou o primeiro parágrafo da seção Descrição da nota. */
  resumo: z.string().optional(),
  /** Conteúdo do modal de ferramentas. */
  detalhe: DetalheDoCatalogoSchema.optional(),
  /** Texto adicional para busca: empresa, grupo e categorias relacionadas, além de id/nome/descrição. */
  termosBusca: z.array(z.string()).optional(),
  /** Grupo editorial usado na navegação lateral das categorias. */
  grupo: z.string().optional(),
  /** Faixas editoriais só nas páginas de categoria. */
  faixas: FaixasDoCatalogoSchema.optional(),
  /** Guias práticos, stacks, padrões e empresa relacionados; apenas relações resolvidas do SiteIndex. */
  atalhos: z.array(AtalhoDoCatalogoSchema).optional(),
  /** Only on categories: tools and use cases get their reasons from their categories, so nothing is repeated per item. */
  motivosPapel: z.array(MotivoPapelSchema).optional(),
});
export type ItemDoCatalogo = z.infer<typeof ItemDoCatalogoSchema>;

export const CatalogoApiSchema = z.object({ locale: Locale, count: z.number().int().nonnegative(), items: z.array(ItemDoCatalogoSchema) });
export type CatalogoApi = z.infer<typeof CatalogoApiSchema>;

export const FacetaApiSchema = z.object({
  campo: z.string(),
  tipoValor: z.enum(['enum', 'booleano', 'id', 'string', 'lista-de-enum', 'lista-de-ids', 'lista-de-strings']),
  /** Tipos de Entidade que têm o atributo (Requirement 11.10). */
  aplicavelA: z.array(z.string()),
  rotuloChaveI18n: z.string(),
  /** Entidades dos tipos aplicáveis, com ou sem valor (universo filtrável da Faceta). */
  universo: z.number().int().nonnegative(),
  /** Valores e contagem base (sem Filtros ativos), do maior para o menor, depois por valor. */
  valores: z.array(
    z.object({
      valor: z.string(),
      contagem: z.number().int().nonnegative(),
      /** Name of the referenced entity, when the value is an id. */
      rotulo: z.string().optional(),
    }),
  ),
});
export type FacetaApi = z.infer<typeof FacetaApiSchema>;

export const FacetasApiSchema = z.object({
  locale: Locale,
  /** M: total de Entidades do Catalogo. */
  total: z.number().int().nonnegative(),
  campoDeTipo: z.literal('tipo'),
  facetas: z.array(FacetaApiSchema),
  /** Facetas derivadas do schema que os dados não sustentam: campo -> motivo. */
  descartadas: z.record(z.string(), z.string()),
});
export type FacetasApi = z.infer<typeof FacetasApiSchema>;

/** `api/categorias.json`: the categories the Catalogo filters by, for the shortcut of the other pages (spec atalhos-do-catalogo). */
export const CategoriasApiSchema = z.object({
  categorias: z.array(z.object({ id: z.string(), nome: z.string(), grupo: z.string() })),
});

const texto = z.string().nullable();
const numeroOuNulo = z.number().nullable();
const ligacao = z.object({ id: z.string(), nome: z.string(), url: z.string() });

/** `api/ai/modelos.json`: the AI models side by side (spec lacunas-por-papel, IA6). null means "not verified". */
export const ModeloComparadoSchema = ligacao.extend({
  empresa: ligacao.nullable(),
  estado: texto,
  /** US dollars per million tokens. */
  preco: z.object({ entradaUSD: numeroOuNulo, saidaUSD: numeroOuNulo, cacheUSD: numeroOuNulo, fonte: texto, data: texto }),
  contextoTokens: numeroOuNulo,
  saidaMaxTokens: numeroOuNulo,
  modalidades: z.object({ entrada: z.array(z.string()), saida: z.array(z.string()) }),
  disponibilidade: z.array(z.string()),
  licenca: texto,
  casosDeUso: z.array(z.string()),
  resultados: z.array(
    z.object({
      benchmark: ligacao,
      casosDeUso: z.array(z.string()),
      valor: z.number(),
      unidade: z.string(),
      /** `independente` only when whoever measured does not sell the model. */
      origem: z.enum(['independente', 'fornecedor', 'nao-verificado']),
      quemMediu: texto,
      configuracao: texto,
      erroPadrao: numeroOuNulo,
      medidoEm: texto,
      fonte: texto,
      data: z.string(),
    }),
  ),
  latencia: z.array(
    z.object({
      /** Id of the provider, or `varios` when the measurement mixes providers. */
      provedor: z.string(),
      ttftMs: numeroOuNulo,
      tokensPorSegundo: numeroOuNulo,
      percentil: z.string(),
      metodo: z.string(),
      quemMediu: z.string(),
      licenca: z.string(),
      fonte: z.string(),
      data: z.string(),
      /** Older than 180 days. */
      vencida: z.boolean(),
    }),
  ),
});
export type ModeloComparado = z.infer<typeof ModeloComparadoSchema>;
export const ModelosApiSchema = z.object({ locale: Locale, modelos: z.array(ModeloComparadoSchema) });
