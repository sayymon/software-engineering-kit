// SPDX-License-Identifier: MIT
// Page of a reference (spec referencias-e-concorrentes): what it is, what it does better than the kit and who it serves.
// "Referenciado por", at the end of every note, lists what cites it.
import type { Page } from '@lib/kit';
import { type Campos, facts } from '../../common/render/entity';
import { type Html, html } from '../../common/render/html';
import { type Ctx, anchor, label, section } from '../../common/render/util';

export function corpoDaFonte(ctx: Ctx, page: Page, campos: Campos): Html {
  const d = page.entity.data;
  const texto = (campo: string) => (d[campo] ? section(label(ctx, campo), html`<p>${String(d[campo])}</p>`) : null);
  const papeis = (Array.isArray(d.papeis) ? d.papeis.map(String) : []).flatMap((id) => {
    const p = [ctx.index.byId.get(`${id}_papel`), ctx.index.byId.get(id)].find((x) => x?.tipo === 'papel');
    return p ? [html`<li class="card-link">${anchor(ctx, p)}</li>`] : [];
  });
  return html`${d.papel_no_kit === 'comparacao' && html`<p><span class="badge">${ctx.t('fonte.comparacao')}</span> <span class="muted">${ctx.t('fonte.comparacao.nota')}</span></p>`}${facts(ctx, d, campos.facts)}${texto('diferencial')}${texto('uso_no_kit')}${
    papeis.length > 0 && section(label(ctx, 'papeis'), html`<ul class="cards link-cards">${papeis}</ul>`)
  }`;
}
