// SPDX-License-Identifier: MIT
// Fundamentos by theme (spec temas-de-fundamentos): the entry page, one page per theme, and the links that lead to them.
import type { Page } from '@lib/kit';
import type { GrupoDeTema, TemaDeFundamentos } from '@lib/catalog/schema/temas';
import { type Html, html, juntar } from './html';
import { GLOSSARIO_SLUG } from './glossario';
import { TEMAS_SLUG } from './routes';
import { type Ctx, type TemasDoSite, anchor, buscaDaLista, cardList, contagem, section, sectionTitle } from './util';

const rotaDoTema = (tema: TemaDeFundamentos): string => `${TEMAS_SLUG}/${tema.id}`;
const ancora = (grupo: GrupoDeTema): string => `g-${grupo.id}`;

function paginasDe(ctx: Ctx, tema: TemaDeFundamentos, grupo?: GrupoDeTema): Page[] {
  const paginas = ctx.index.ofLayer('fundamentals').filter((p) => {
    const lugar = ctx.temas?.lugarDe.get(p.id);
    return lugar?.tema.id === tema.id && (!grupo || lugar.grupo.id === grupo.id);
  });
  const ordem = grupo?.em_ordem && grupo.ids;
  return ordem ? paginas.sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id)) : paginas;
}

export const nomeDoTema = (ctx: Ctx, id: string): string | undefined => ctx.temas?.lugarDe.get(id)?.tema.nome[ctx.locale];

/** Second step of the breadcrumb of a note: its theme, at the group where the note is. */
export function linkDoTema(ctx: Ctx, id: string): Html | undefined {
  const lugar = ctx.temas?.lugarDe.get(id);
  return lugar && html`<a href="${ctx.href(rotaDoTema(lugar.tema))}#${ancora(lugar.grupo)}">${lugar.tema.nome[ctx.locale]}</a>`;
}

/** On the listing of a folder: the theme it belongs to, when all its notes share one. */
export function linkDosTemas(ctx: Ctx, pages: Page[]): Html {
  const temas = new Set(pages.map((p) => ctx.temas?.lugarDe.get(p.id)?.tema));
  const [tema] = temas;
  return temas.size === 1 && tema ? html`<p>${ctx.t('temas.parte')} <a href="${ctx.href(rotaDoTema(tema))}">${tema.nome[ctx.locale]}</a>.</p>` : html``;
}

export function renderFundamentos(ctx: Ctx, { lista }: TemasDoSite): Html {
  const { t, locale } = ctx;
  const temas = lista.map(
    (tema) =>
      html`<li class="card-link tema-card"><a href="${ctx.href(rotaDoTema(tema))}">${tema.nome[locale]}</a><span>${tema.descricao[locale]}</span><span class="muted">${tema.grupos
        .map((g) => g.nome[locale])
        .join(', ')}</span><span class="count">${contagem(ctx, paginasDe(ctx, tema).length)}</span></li>`,
  );
  const outras = (
    [
      ['fundamentals/techniques', sectionTitle(ctx, 'fundamentals', 'techniques'), 'techniques'],
      ['fundamentals/patterns', sectionTitle(ctx, 'fundamentals', 'patterns'), 'patterns'],
      [GLOSSARIO_SLUG, t('glossario.titulo'), 'glossario'],
      ['fundamentals/fontes', sectionTitle(ctx, 'fundamentals', 'fontes'), 'fontes'],
    ] as const
  ).map(
    ([rota, nome, chave]) => html`<li class="card-link"><a href="${ctx.href(rota)}">${nome}</a><span class="muted">${t(`temas.listas.${chave}`)}</span></li>`,
  );
  const mapas = ctx.index
    .ofTipo('hub')
    .filter((h) => h.entity.data.camada === 'fundamentals')
    .sort((a, b) => Number(a.entity.data.ordem ?? 0) - Number(b.entity.data.ordem ?? 0));
  return html`<header class="entity-head"><p class="eyebrow">${t('layer.label')}</p><h1>${t('layer.fundamentals')}</h1><p class="lede">${t(
    'layerdesc.fundamentals',
  )}</p></header>${buscaDaLista(ctx)}${section(t('temas.titulo'), html`<ul class="cards temas">${temas}</ul>`)}${section(
    t('temas.outras'),
    html`<ul class="cards">${outras}</ul>`,
  )}${section(t('s.maps'), html`<ul class="links">${mapas.map((h) => html`<li>${anchor(ctx, h)}</li>`)}</ul>`)}`;
}

export function renderTema(ctx: Ctx, tema: TemaDeFundamentos): Html {
  const { t, locale } = ctx;
  const comece = tema.comece.map((id) => {
    const p = ctx.index.byId.get(id);
    if (!p) throw new Error(`theme ${tema.id} starts with an unknown note: ${id}`);
    return html`<li>${anchor(ctx, p)}<span class="muted">${String(p.entity.data.descricao ?? '')}</span></li>`;
  });
  const grupos = tema.grupos.map((g) => ({ g, paginas: paginasDe(ctx, tema, g) }));
  const atalhos =
    grupos.length > 1 &&
    html`<nav aria-label="${t('temas.ir')}"><ul class="chips">${grupos.map(({ g }) => html`<li><a href="#${ancora(g)}">${g.nome[locale]}</a></li>`)}</ul></nav>`;
  return html`<header class="entity-head"><p class="eyebrow"><a href="${ctx.href('fundamentals')}">${t('layer.fundamentals')}</a></p><h1>${tema.nome[locale]}</h1><p class="lede">${tema.descricao[locale]}</p></header>${section(
    t('comece.titulo'),
    html`<ol class="tema-comece">${comece}</ol>`,
  )}${section(
    t('temas.grupos'),
    html`${atalhos}${buscaDaLista(ctx)}${juntar(
      grupos.map(
        ({ g, paginas }) =>
          html`<h3 id="${ancora(g)}">${g.nome[locale]} <span class="count">${contagem(ctx, paginas.length)}</span></h3>${cardList(ctx, paginas, true, g.em_ordem)}`,
      ),
    )}`,
  )}`;
}
