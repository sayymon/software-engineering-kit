// SPDX-License-Identifier: MIT
// Editorial state (spec sessao-editorial): what an item needs to leave `rascunho`. The rules are written, with the same numbers, in
// docs/operacao/criterio-de-publicacao.md. Pure: no Zod and no `node:*`, so the site, the report and the validator share it.
import { parseWikilinks } from './wikilinks';

export type EstadoEditorial = 'rascunho' | 'revisado' | 'publicado';
export type RegraEditorial = 1 | 2 | 3 | 4 | 5 | 6;
export interface Falha {
  regra: RegraEditorial;
  detalhe: string;
}

export interface ItemEditorial {
  id: string;
  tipo: string;
  data: Record<string, unknown>;
  body?: string;
}

/** What the rules need from the rest of the content. */
export interface ContextoEditorial {
  /** Today, as YYYY-MM-DD. */
  hoje: string;
  /** Names of tools, models and companies found in a text. */
  nomesConcretos: (texto: string) => string[];
  /** The name is of a programming language, which a note tagged `linguagens` may give as an example. */
  ehLinguagem: (nome: string) => boolean;
  temRotulo: (campo: string, valor: string) => boolean;
  variacaoExiste: (id: string) => boolean;
  /** Some step of a flow delivers the artifact and says who does it. */
  artefatoTemDono: (id: string) => boolean;
  abstrato: (tipo: string) => boolean;
  /** Reference of the catalog with this id, or undefined when the id is of the note's own `fontes`. */
  fonteDoCatalogo: (id: string) => FonteCitada | undefined;
}

type FonteCitada = { id: string; status_revisao?: string; proxima_revisao?: string };

const CONCEITO = ['descricao', 'exemplo', 'quando_usar', 'quando_evitar'];
/**
 * What the schema leaves optional and publishing requires, by tipo. Only the types listed here have an editorial state on the site: the
 * parts of a flow (steps, questions, playbooks) follow the demand.
 */
export const CAMPOS_OBRIGATORIOS: Readonly<Record<string, readonly string[]>> = {
  padrao: [...CONCEITO, 'problema', 'tradeoffs'],
  antipadrao: ['descricao', 'exemplo', 'sintomas', 'causas', 'consequencias', 'saida', 'corrigidoPor'],
  abordagem: CONCEITO,
  tecnica: [...CONCEITO, 'como_aplicar', 'resultado_esperado'],
  requisito: CONCEITO,
  algoritmo: [...CONCEITO, 'complexidade'],
  'estrutura-de-dados': [...CONCEITO, 'operacoes'],
  licenca: ['descricao', 'permissoes', 'condicoes', 'quando_usar', 'quando_evitar'],
  'guia-pratico': ['descricao', 'objetivo', 'passos', 'quando_usar', 'quando_evitar'],
  stack: [...CONCEITO, 'slots'],
  skill: ['descricao', 'quando_usar', 'quando_evitar'],
  artefato: ['descricao', 'exemplo'],
  rito: ['objetivo', 'cadencia'],
  papel: ['descricao', 'responsabilidades'],
  variavel: ['descricao', 'exemplo'],
  'categoria-ferramenta': ['descricao'],
  demanda: ['descricao'],
};

/** Types whose content is the model of the kit itself: no outside source is asked (decision 5 of the spec). */
const SEM_FONTE = new Set(['papel', 'variavel', 'categoria-ferramenta', 'demanda', 'requisito']);

export const temEstadoEditorial = (tipo: string): boolean => Object.hasOwn(CAMPOS_OBRIGATORIOS, tipo);
export const estadoEditorial = (item: Pick<ItemEditorial, 'data'>): EstadoEditorial => (item.data.status as EstadoEditorial | undefined) ?? 'rascunho';

const DATAVIEW = /`=\s*this\./;
const TRAVESSAO = /[–—]/u;
/** Notes imported from Markdown keep the description in the body. */
const DESCRICAO_NO_CORPO = /^## (?:Descrição|Objetivo)\s*\n+[^\n#]/m;

const vazio = (v: unknown): boolean => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
const MINIMOS: Readonly<Record<string, number>> = { quando_usar: 2 };

function textos(valor: unknown, saida: string[] = []): string[] {
  if (typeof valor === 'string') saida.push(valor);
  else if (Array.isArray(valor)) for (const v of valor) textos(v, saida);
  else if (valor && typeof valor === 'object') for (const v of Object.values(valor)) textos(v, saida);
  return saida;
}

/** Everything that keeps the item in `rascunho`. It does not judge accuracy: that is the review, recorded in a batch. */
export function falhasDePublicacao(item: ItemEditorial, ctx: ContextoEditorial): Falha[] {
  const { id, tipo, data, body = '' } = item;
  const falhas: Falha[] = [];
  const falha = (regra: RegraEditorial, detalhe: string): void => void falhas.push({ regra, detalhe });

  for (const campo of CAMPOS_OBRIGATORIOS[tipo] ?? []) {
    const valor = data[campo];
    if (vazio(valor) && !(campo === 'descricao' && DESCRICAO_NO_CORPO.test(body))) falha(1, `falta ${campo}`);
    else if (Array.isArray(valor) && valor.length < (MINIMOS[campo] ?? 1)) falha(1, `${campo} tem ${valor.length} item, e precisa de ${MINIMOS[campo]}`);
  }
  if (tipo === 'artefato' && !ctx.artefatoTemDono(id)) falha(1, 'nenhum passo com papel entrega o artefato');

  if (!SEM_FONTE.has(tipo)) {
    const fontes = (data.fontes ?? []) as FonteCitada[];
    const doCatalogo = ((data.fonte_ids ?? []) as string[]).flatMap((f) => ctx.fonteDoCatalogo(f) ?? []);
    if (!fontes.length && vazio(data.fonte_ids)) falha(2, 'sem fonte');
    for (const f of [...fontes, ...doCatalogo]) {
      if (f.status_revisao === 'pendente') falha(2, `fonte ${f.id} pendente`);
      if (f.proxima_revisao && f.proxima_revisao < ctx.hoje) falha(2, `fonte ${f.id} vencida em ${f.proxima_revisao}`);
    }
  }

  const { fontes: _fontes, ...campos } = data;
  const tudo = [...textos(campos), body].join('\n');
  if (DATAVIEW.test(tudo)) falha(3, 'expressão Dataview no texto');

  if (typeof data.familia === 'string' && !ctx.temRotulo('familia', data.familia)) falha(4, `familia "${data.familia}" sem rótulo`);
  // Some patterns list the variations by name, not by id: only an id can be broken.
  for (const v of (data.variacoes ?? []) as unknown[])
    if (typeof v === 'string' && /^[a-z0-9_-]+$/.test(v) && !ctx.variacaoExiste(v)) falha(4, `variação "${v}" não existe`);

  if (ctx.abstrato(tipo)) {
    // Links are the `nivel` check; here only the names written as text. A reference implementation has to name its language.
    const { implementacao: _implementacao, ...conceito } = campos;
    const prosa = [...textos(conceito), body.replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, ' ')].join('\n').replace(/`[^`\n]+`/g, ' ');
    const semLinks = parseWikilinks(prosa).reduce((t, l) => t.replace(l.raw, ' '), prosa);
    const sobreLinguagens = Array.isArray(data.tags) && data.tags.includes('linguagens');
    for (const nome of ctx.nomesConcretos(semLinks)) if (!(sobreLinguagens && ctx.ehLinguagem(nome))) falha(5, `cita ${nome}`);
  }
  if (TRAVESSAO.test(tudo)) falha(6, 'travessão no texto');
  return falhas;
}
