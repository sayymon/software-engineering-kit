// SPDX-License-Identifier: MIT
// Roles of tools, categories and use cases in the site, with the reason (spec experiencia-por-papel, Requirements 5 and 6): the
// catalog API and the note pages read them from here. The text says "used by", never "recommended for": the link goes through
// the category the step cites, not through the tool itself.
import type { MotivoPapel } from '@lib/catalog/api';
import { papeisDasCategorias, passosPorCategoria } from '@lib/catalog/papeis-derivados';
import { idDoGuiaDoPapel } from '@lib/common/papel';
import { parseWikilinks } from '@lib/common/wikilinks';
import { citacoesDoGuia } from '@lib/flows';
import type { Page } from '@lib/kit';
import { type Html, html } from '../../common/render/html';
import { type Ctx, anchor, section } from '../../common/render/util';

export const TIPOS_COM_PAPEL_DERIVADO: ReadonlySet<string> = new Set(['ferramenta', 'categoria', 'caso-de-uso']);
/** Steps listed per role before the rest is only counted. */
const PASSOS_VISIVEIS = 5;

const memoria = new WeakMap<object, Map<string, MotivoPapel[]>>();

function motivos(ctx: Ctx): Map<string, MotivoPapel[]> {
  let mapa = memoria.get(ctx.index);
  if (!mapa) {
    // The guide cites roles by guide id; the facet uses the entity id (`seguranca` and `seguranca_papel`).
    const entidade = new Map(ctx.index.ofTipo('papel').map((p) => [idDoGuiaDoPapel(p.id), p.id]));
    mapa = new Map(
      [...passosPorCategoria(citacoesDoGuia(ctx.doc()))].map(([categoria, passos]) => [
        categoria,
        passos.flatMap((p) => {
          const demanda = ctx.index.byId.get(p.demanda);
          const papeis = p.papeis.flatMap((id) => entidade.get(id) ?? []);
          // A step without its own name in this language uses the name of its page.
          const rotulo = ctx.index.byId.get(p.passo)?.nome ?? p.rotulo;
          return demanda && papeis.length ? [{ demanda: demanda.id, nome: demanda.nome, passo: p.passo, rotulo, url: ctx.href(demanda.route), papeis }] : [];
        }),
      ]),
    );
    memoria.set(ctx.index, mapa);
  }
  return mapa;
}

export const motivosDaCategoria = (ctx: Ctx, categoria: string): MotivoPapel[] => motivos(ctx).get(categoria) ?? [];

const refs = (ctx: Ctx, v: unknown): string[] =>
  (Array.isArray(v) ? v : []).flatMap((x) => {
    const id = parseWikilinks(String(x))[0]?.id ?? String(x);
    return ctx.index.resolve(id)?.id ?? [];
  });

export function papeisDoItem(ctx: Ctx, page: Page) {
  const categorias = page.tipo === 'categoria' ? [page.id] : refs(ctx, page.entity.data.categorias);
  return papeisDasCategorias(categorias, (id) => motivos(ctx).get(id));
}

/** "Used by" section of a note: each role with its steps and, on a use case, the tools of the case that the role uses. */
export function quemUsa(ctx: Ctx, page: Page): Html {
  const papeis = papeisDoItem(ctx, page);
  const ferramentas =
    page.tipo === 'caso-de-uso'
      ? ctx.index
          .ofTipo('ferramenta')
          .filter((f) => refs(ctx, f.entity.data.casosDeUso).includes(page.id))
          .map((f) => ({ pagina: f, papeis: new Set(papeisDoItem(ctx, f).map((p) => p.papel)) }))
          .sort((a, b) => a.pagina.nome.localeCompare(b.pagina.nome, ctx.locale))
      : [];
  if (!papeis.length && !ferramentas.length) return html``;
  const lista = (itens: typeof ferramentas): Html => html`<ul class="links">${itens.map((f) => html`<li>${anchor(ctx, f.pagina)}</li>`)}</ul>`;
  const semPapel = ferramentas.filter((f) => !papeis.some((p) => f.papeis.has(p.papel)));
  const blocos = papeis.flatMap(({ papel, passos }) => {
    const pagina = ctx.index.byId.get(papel);
    if (!pagina) return [];
    const dele = ferramentas.filter((f) => f.papeis.has(papel));
    const resto = passos.length - PASSOS_VISIVEIS;
    return [
      html`<details><summary>${pagina.nome} <span class="count">${ctx.t('papel.em_passos', { n: passos.length })}</span></summary><p><a href="${ctx.href(pagina.route)}">${ctx.t(
        'prefs.pagina',
      )}</a></p><ul>${passos
        .slice(0, PASSOS_VISIVEIS)
        .map(
          (p) =>
            html`<li><a href="${p.url}#no=${p.passo}&papel=${idDoGuiaDoPapel(papel)}">${p.rotulo}</a> <span class="muted">(${p.nome}, ${ctx.t('quemUsa.pela')} ${
              ctx.index.byId.get(p.categoria)?.nome ?? p.categoria
            })</span></li>`,
        )}</ul>${resto > 0 && html`<p class="muted">${ctx.t('quemUsa.mais', { n: resto })}</p>`}${
        dele.length > 0 && html`<h3>${ctx.t('quemUsa.ferramentas')}</h3>${lista(dele)}`
      }</details>`,
    ];
  });
  return section(
    ctx.t('quemUsa.titulo'),
    html`${papeis.length > 0 && html`<p class="muted">${ctx.t('quemUsa.dica')}</p>`}<div class="papel-passos">${blocos}</div>${
      semPapel.length > 0 && html`<h3>${ctx.t(papeis.length ? 'quemUsa.outras' : 'quemUsa.ferramentas')}</h3>${lista(semPapel)}`
    }`,
    'quem-usa',
  );
}
