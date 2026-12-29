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

/** Items of competencia_fundamentos with the note that covers each one; a gap shows as such, with the address of its issue. */
const TRILHA: Array<[string, string]> = [
  ['logica', 'fundamentals/algorithms'],
  ['estruturas', 'fundamentals/data-structures'],
  ['codigo', 'fundamentals/software-design'],
  ['testes', 'fundamentals/testing'],
  ['git', 'guides/configurar_git_github'],
  ['depuracao', 'tools/use-cases/depuracao_e_correcao_de_bugs'],
  ['seguranca', 'fundamentals/seguranca'],
  ['dados', 'fundamentals/databases/modelagem_indices_e_transacoes'],
  ['redes', 'fundamentals/networking/fundamentos_de_redes'],
  ['sql', 'https://github.com/sayymon/software-engineering-kit/issues/282'],
  ['http', 'https://github.com/sayymon/software-engineering-kit/issues/283'],
];

export function renderComece(ctx: Ctx): Html {
  const t = ctx.t;
  const bloco = (id: string, corpo: Html) => html`<section><h2>${t(`comece.${id}.titulo`)}</h2><p>${t(`comece.${id}.texto`)}</p>${corpo}</section>`;
  const termos = TERMOS.map(
    ([id, rota]) =>
      html`<li class="card-link"><a href="${ctx.href(rota)}">${t(`comece.termo.${id}`)}</a><span class="muted">${t(`comece.termo.${id}.def`)}</span></li>`,
  );
  const trilha = TRILHA.map(([id, rota]) =>
    !rota.startsWith('https:')
      ? html`<li class="card-link"><a href="${ctx.href(rota)}">${t(`comece.trilha.${id}`)}</a></li>`
      : html`<li><span>${t(`comece.trilha.${id}`)}</span><span class="muted">${t('comece.trilha.lacuna')}. <a href="${rota}" aria-label="${t('comece.trilha.acompanhar')}: ${t(`comece.trilha.${id}`)}">${t('comece.trilha.acompanhar')}</a></span></li>`,
  );
  return html`<header class="entity-head"><p class="eyebrow">${t('comece.eyebrow')}</p><h1>${t('comece.titulo')}</h1><p class="lede">${t('comece.lede')}</p></header>${bloco(
    'termos',
    html`<ul class="cards">${termos}</ul>`,
  )}${bloco('primeira', html`<p><a class="glass-btn" href="${ctx.href('flows/documentacao')}#papel=dev">${t('comece.primeira.link')}</a></p>`)}${bloco(
    'trilha',
    html`<ol class="cards">${trilha}</ol>`,
  )}${bloco('estudo', html`<p><a class="glass-btn" href="${ctx.href(ESTUDO)}">${t('comece.estudo.link')}</a></p>`)}${bloco('papeis', html`<p><a class="glass-btn" href="${ctx.href('flows/papeis')}">${t('comece.papeis.link')}</a></p>`)}`;
}
