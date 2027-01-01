// SPDX-License-Identifier: MIT
// "Where this fits" of a note (spec sessao-editorial, requirement 8): the step of each journey that holds it and what comes next,
// so nobody reaches the end of a note without a way forward.
import type { Page } from '@lib/kit';
import { parseWikilinks } from '@lib/common/wikilinks';
import { type Html, html } from '../../common/render/html';
import { type Ctx, anchor } from '../../common/render/util';

type Etapa = { id: string; titulo: string; itens?: string[] };

export interface LugarNaJornada {
  jornada: Page;
  etapa: Etapa;
  /** Position of the step, from 1. */
  numero: number;
  total: number;
  /** Absent at the last item of the journey. */
  proximo?: Page;
}

/** Every journey that lists the page, at its first appearance. */
export function lugaresNasJornadas(ctx: Ctx, id: string): LugarNaJornada[] {
  return ctx.index.ofTipo('jornada').flatMap((jornada) => {
    const etapas = (jornada.entity.data.etapas ?? []) as Etapa[];
    const passos = etapas.flatMap((etapa, i) =>
      (etapa.itens ?? []).flatMap((w) => {
        const alvo = parseWikilinks(w)[0]?.id;
        const page = alvo ? ctx.index.byId.get(alvo) : undefined;
        return page ? [{ page, etapa, numero: i + 1 }] : [];
      }),
    );
    const aqui = passos.findIndex((p) => p.page.id === id);
    const passo = passos[aqui];
    return passo ? [{ jornada, etapa: passo.etapa, numero: passo.numero, total: etapas.length, proximo: passos[aqui + 1]?.page }] : [];
  });
}

/** Closing block of the text of a note: one line per journey. Empty for what no journey lists. */
export function caminhoDaNota(ctx: Ctx, page: Page): Html {
  const lugares = lugaresNasJornadas(ctx, page.id);
  if (!lugares.length) return html``;
  const linhas = lugares.map(
    (l) =>
      html`<li>${anchor(ctx, l.jornada)}<p class="muted">${ctx.t('caminho.etapa', { numero: l.numero, total: l.total, titulo: l.etapa.titulo })}</p>${
        l.proximo ? html`<p>${ctx.t('caminho.proximo')} ${anchor(ctx, l.proximo)}</p>` : html`<p>${ctx.t('caminho.fim')}</p>`
      }</li>`,
  );
  return html`<section class="caminho" data-pagefind-ignore><h2 id="caminho">${ctx.t('caminho.titulo')}</h2><ul class="links">${linhas}</ul></section>`;
}
