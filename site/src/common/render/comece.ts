// SPDX-License-Identifier: MIT
// "Comece por aqui" (spec experiencia-por-papel, Requirements 8 and 13): the ready page for who is new to the kit.
import { html, type Html } from './html';
import type { Ctx } from './util';

export const COMECE_SLUG = 'comece';

/** How to study what the kit shows (spec estudo-e-projeto-impossivel). */
const ESTUDO = 'fundamentals/aprendizado/estudo_de_tecnologia';

const TERMOS: Array<[string, string]> = [
  ['demanda', 'fundamentals/processo/demanda_de_trabalho'],
  ['raia', 'fundamentals/processo/raia'],
  ['tarefa', 'fundamentals/processo/tarefa_do_fluxo'],
  ['papel', 'fundamentals/processo/papel_no_time'],
  ['artefato', 'fundamentals/processo/artefato_de_trabalho'],
];

/** What brings a person here, each with one place to go (spec sessao-editorial, requirement 8). */
const SITUACOES: Array<[string, string]> = [
  ['zero', 'journeys/jornada_primeiros_passos'],
  ['ideia', 'flows/projeto'],
  ['quebrado', 'guides/investigar_bug'],
  ['funcionalidade', 'flows/feature'],
  ['ferramenta', 'catalog'],
  ['ia', 'guides/configurar_code_agents'],
];

/** Items of competencia_fundamentos with the note that covers each one. */
const TRILHA: Array<[string, string]> = [
  ['logica', 'fundamentals/programming/logica_de_programacao'],
  ['estruturas', 'fundamentals/data-structures'],
  ['codigo', 'fundamentals/software-design/principios_de_design'],
  ['testes', 'fundamentals/testing/teoria_de_testes'],
  ['git', 'fundamentals/version-control/controle_de_versao'],
  ['depuracao', 'fundamentals/code-quality/depuracao_sistematica'],
  ['http', 'fundamentals/networking/http_e_rest'],
  ['redes', 'fundamentals/networking/fundamentos_de_redes'],
  ['sql', 'fundamentals/databases/consultas_sql'],
  ['dados', 'fundamentals/databases/modelagem_indices_e_transacoes'],
  ['seguranca', 'fundamentals/seguranca/seguranca_por_design'],
];

export function renderComece(ctx: Ctx): Html {
  const t = ctx.t;
  const bloco = (id: string, corpo: Html) => html`<section><h2>${t(`comece.${id}.titulo`)}</h2><p>${t(`comece.${id}.texto`)}</p>${corpo}</section>`;
  const termos = TERMOS.map(
    ([id, rota]) =>
      html`<li class="card-link"><a href="${ctx.href(rota)}">${t(`comece.termo.${id}`)}</a><span class="muted">${t(`comece.termo.${id}.def`)}</span></li>`,
  );
  const situacoes = SITUACOES.map(
    ([id, rota]) =>
      html`<li class="card-link"><a href="${ctx.href(rota)}">${t(`comece.situacao.${id}`)}</a><span class="muted">${t(`comece.situacao.${id}.def`)}</span></li>`,
  );
  const trilha = TRILHA.map(([id, rota]) => html`<li class="card-link"><a href="${ctx.href(rota)}">${t(`comece.trilha.${id}`)}</a></li>`);
  return html`<header class="entity-head"><p class="eyebrow">${t('comece.eyebrow')}</p><h1>${t('comece.titulo')}</h1><p class="lede">${t('comece.lede')}</p></header>${bloco('situacao', html`<ul class="cards">${situacoes}</ul>`)}${bloco(
    'termos',
    html`<ul class="cards">${termos}</ul>`,
  )}${bloco('primeira', html`<p><a class="glass-btn" href="${ctx.href('flows/documentacao')}#papel=dev">${t('comece.primeira.link')}</a></p>`)}${bloco(
    'trilha',
    html`<ol class="cards">${trilha}</ol><p><a class="glass-btn" href="${ctx.href('journeys/jornada_primeiros_passos')}">${t('comece.trilha.link')}</a></p>`,
  )}${bloco('estudo', html`<p><a class="glass-btn" href="${ctx.href(ESTUDO)}">${t('comece.estudo.link')}</a></p>`)}${bloco('papeis', html`<p><a class="glass-btn" href="${ctx.href('flows/papeis')}">${t('comece.papeis.link')}</a></p>`)}`;
}
