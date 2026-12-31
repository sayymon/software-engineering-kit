// SPDX-License-Identifier: MIT
// The program cycle at the top of the page of ritos (spec lacunas-por-papel, area of scale, E1): the ritos of `nivel: programa`
// in the order of `seguinte`, with what enters the cycle and what leaves it for the demands.
import type { Page } from '@lib/kit';
import { html, type Html } from '../../common/render/html';
import type { Ctx } from '../../common/render/util';

const listaDeIds = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);

/** Follows `seguinte` from the rito of lowest `ordem`; stops when it closes the loop. */
export function cicloDeRitos(ritos: Page[]): Page[] {
  const porId = new Map(ritos.map((r) => [r.id, r]));
  const ciclo: Page[] = [];
  let atual: Page | undefined = [...ritos].sort((a, b) => Number(a.entity.data.ordem) - Number(b.entity.data.ordem))[0];
  while (atual && !ciclo.includes(atual)) {
    ciclo.push(atual);
    atual = porId.get(String(atual.entity.data.seguinte));
  }
  return ciclo;
}

export function cicloDoPrograma(ctx: Ctx): Html {
  const ciclo = cicloDeRitos(ctx.index.ofTipo('rito').filter((r) => r.entity.data.nivel === 'programa'));
  if (ciclo.length < 2) return html``;
  const ids = (r: Page, campo: 'entradas' | 'saidas'): string[] => listaDeIds(r.entity.data[campo]);
  const produzidos = new Set(ciclo.flatMap((r) => ids(r, 'saidas')));
  const entra = [...new Set(ciclo.flatMap((r) => ids(r, 'entradas')))].filter((a) => !produzidos.has(a));
  const lidoForaDoCiclo = (a: string): boolean => ctx.index.inbound(a).some((x) => ['tarefa', 'decisao', 'no', 'subtarefa'].includes(x.page.tipo));
  const sai = [...produzidos].filter(lidoForaDoCiclo);
  const links = (lista: string[]): Html[] =>
    lista.map((id, i) => {
      const p = ctx.index.byId.get(id);
      return html`${i > 0 && ', '}${p ? html`<a href="${ctx.href(p.route)}">${p.nome}</a>` : id}`;
    });
  const linha = (r: Page): Html =>
    html`<tr><th scope="row"><a href="${ctx.href(r.route)}">${r.nome}</a></th><td>${String(r.entity.data.cadencia)}</td><td>${String(
      r.entity.data.duracao,
    )}</td><td>${links(ids(r, 'entradas'))}</td><td>${links(ids(r, 'saidas'))}</td></tr>`;
  return html`<section class="block" data-ciclo-do-programa><h2 id="ciclo-do-programa">${ctx.t('ritos.ciclo')}</h2><p>${ctx.t(
    'ritos.ciclo.dica',
  )}</p><div class="table-wrap" role="region" aria-labelledby="ciclo-do-programa" tabindex="0"><table><thead><tr>${[
    'tipo.rito',
    'f.cadencia',
    'f.duracao',
    'flow.modal.entradas',
    'flow.modal.saidas',
  ].map(
    (k) => html`<th scope="col">${ctx.t(k)}</th>`,
  )}</tr></thead><tbody>${ciclo.map(linha)}</tbody></table></div><p><strong>${ctx.t('ritos.ciclo.entra')}:</strong> ${links(
    entra,
  )}.</p><p><strong>${ctx.t('ritos.ciclo.sai')}:</strong> ${links(sai)}.</p></section>`;
}
