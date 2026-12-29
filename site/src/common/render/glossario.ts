// SPDX-License-Identifier: MIT
// Glossary (spec glossario-de-engenharia): the page and `api/glossario.json`, both built from the notes with `glossario: true`.
import { definicaoDe, indexar, porLetra, type Termo } from '@lib/common/glossario';
import type { GlossarioApiSchema } from '@lib/common/glossario/api';
import type { z } from 'zod';
import { revisaoDaPagina } from './editorial';
import { type Html, html } from './html';
import type { Ctx } from './util';

export const GLOSSARIO_SLUG = 'glossario';

type TermoDaPagina = Termo & { status?: 'rascunho' | 'revisado' | 'publicado' };

export function termosDoGlossario(ctx: Ctx): TermoDaPagina[] {
  const termos = ctx.index.pages
    .filter((p) => p.entity.data.glossario === true)
    .map((p) => ({
      id: p.id,
      nome: p.nome,
      aliases: Array.isArray(p.entity.data.aliases) ? p.entity.data.aliases.map(String) : [],
      descricao: definicaoDe(p.entity.data),
      url: ctx.href(p.route),
      status: revisaoDaPagina(ctx, p).status,
    }));
  indexar(termos);
  return termos;
}

export const glossarioJson = (ctx: Ctx): z.infer<typeof GlossarioApiSchema> => ({ locale: ctx.locale, termos: termosDoGlossario(ctx) });

/** Words of the kit itself, with no note in the catalog (decision 2 of the spec). The route is where the word appears. */
export const TERMOS_DO_KIT: ReadonlyArray<readonly [id: string, rota?: string]> = [
  ['destaque'],
  ['atuacao_de_agente', 'flows/papeis'],
  ['perspectiva', 'flows/feature'],
  ['variante', 'flows/feature'],
  ['decisor', 'flows/decisor'],
  ['nao_verificado'],
  ['rascunho'],
  ['caso_de_uso', 'tools/use-cases'],
];

const idDaLetra = (letra: string): string => (/[A-Z]/.test(letra) ? `letra-${letra.toLowerCase()}` : 'letra-outros');

export function renderGlossario(ctx: Ctx): Html {
  const { t } = ctx;
  const termos = termosDoGlossario(ctx);
  const letras = porLetra(termos, ctx.locale);
  const item = (x: TermoDaPagina): Html =>
    html`<dt id="termo-${x.id}"><a href="${x.url}">${x.nome}</a>${x.aliases.length > 0 && html` <span class="muted">${x.aliases.join(', ')}</span>`}${
      x.status === 'rascunho' && html` <span class="badge">${t('editorial.rascunho')}</span>`
    }</dt><dd>${x.descricao}</dd>`;
  const doKit = TERMOS_DO_KIT.map(([id, rota]) => {
    const nome = t(`glossario.kit.${id}`);
    const existe = rota !== undefined && ctx.index.pages.some((p) => p.route === rota || p.route.startsWith(`${rota}/`));
    return html`<dt id="kit-${id}">${existe ? html`<a href="${ctx.href(rota)}">${nome}</a>` : nome}</dt><dd>${t(`glossario.kit.${id}.def`)}</dd>`;
  });
  return html`<header class="entity-head"><h1>${t('glossario.titulo')}</h1><p class="lede">${t('glossario.lede', { n: String(termos.length) })}</p></header>
<nav class="glossario-letras" aria-label="${t('glossario.letras')}"><ul>${letras.map(([l]) => html`<li><a href="#${idDaLetra(l)}">${l}</a></li>`)}<li><a href="#como-ler-o-kit">${t('glossario.kit.titulo')}</a></li></ul></nav>
${letras.map(([l, xs]) => html`<section><h2 id="${idDaLetra(l)}">${l}</h2><dl class="glossario-lista">${xs.map(item)}</dl></section>`)}
<section><h2 id="como-ler-o-kit">${t('glossario.kit.titulo')}</h2><p>${t('glossario.kit.lede')}</p><dl class="glossario-lista">${doKit}</dl></section>`;
}
