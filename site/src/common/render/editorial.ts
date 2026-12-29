// SPDX-License-Identifier: MIT
// Editorial state of a page (spec sessao-editorial, D16): "Rascunho" until someone reviews it, "Curado em <data>" after that.
import { estadoEditorial, temEstadoEditorial, type EstadoEditorial } from '@lib/common/editorial';
import type { Page } from '@lib/kit';
import { type Html, html } from './html';
import type { Ctx } from './util';

/** State and date for the API and the page. Empty for the types without an editorial state (tools, companies, models). */
export function revisaoDaPagina(ctx: Ctx, page: Page): { status?: EstadoEditorial; revisadoEm?: string } {
  if (!temEstadoEditorial(page.tipo)) return {};
  const status = estadoEditorial(page.entity);
  const data = status === 'rascunho' ? undefined : ctx.revisoes?.get(page.id)?.data;
  return data ? { status, revisadoEm: data } : { status };
}

export function seloEditorial(ctx: Ctx, page: Page): Html | null {
  const { status, revisadoEm } = revisaoDaPagina(ctx, page);
  if (!status) return null;
  if (status === 'rascunho')
    return html`<p class="estado-editorial" data-estado="rascunho" data-pagefind-ignore><span class="badge">${ctx.t('editorial.rascunho')}</span> ${ctx.t('editorial.rascunho.aviso')}</p>`;
  const dia = revisadoEm ? new Date(`${revisadoEm}T00:00:00Z`).toLocaleDateString(ctx.locale, { timeZone: 'UTC' }) : '';
  const pendencia = status === 'revisado' ? ctx.revisoes?.get(page.id)?.pendencia : undefined;
  const selo = html`<span class="badge badge-strong">${ctx.t('editorial.curado', { data: dia })}</span>`;
  return pendencia
    ? html`<details class="estado-editorial" data-estado="${status}" data-pagefind-ignore><summary>${selo} ${ctx.t('editorial.pendencia')}</summary><p lang="pt-BR">${pendencia}</p></details>`
    : html`<p class="estado-editorial" data-estado="${status}" data-pagefind-ignore>${selo}</p>`;
}
