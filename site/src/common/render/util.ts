// SPDX-License-Identifier: MIT
// HTML helpers shared by the page renderers, built with the safe template (./html): every value is escaped by default.
import type { LugarNoTema } from '@lib/catalog/temas';
import type { TemaDeFundamentos } from '@lib/catalog/schema/temas';
import type { Ligador, Termo } from '@lib/common/glossario';
import { NAO_VERIFICADO } from '@lib/common/verificacao';
import type { RevisaoEditorial } from '@lib/common/content/editorial';
import type { SiteIndex, Page } from '@lib/kit';
import { parseWikilinks } from '@lib/common/wikilinks';
import type { Medicao } from '@lib/catalog/schema/medicoes';
import type { Plano } from '@lib/catalog/schema/planos';
import type { TabelaRow } from '@lib/catalog/schema/tabela';
import type { Doc } from '@lib/flows';
import type { T } from '../i18n';
import { TERMOS } from '../i18n/termos';
import { type Html, type Valor, html, vazio } from './html';

export interface TemasDoSite {
  lista: TemaDeFundamentos[];
  lugarDe: ReadonlyMap<string, LugarNoTema>;
}

export type Ctx = {
  locale: 'pt-BR' | 'en';
  /** Site base path without trailing slash ('' for the domain root). */
  base: string;
  t: T & { has: (key: string) => boolean };
  index: SiteIndex;
  rowById: Map<string, TabelaRow>;
  rowsByCategory: Map<string, TabelaRow[]>;
  /** Rows by the id of each use case or pattern they declare. */
  rowsByRef: Map<string, TabelaRow[]>;
  /** Structured plans by product id (`content/data/precos`). */
  planos: Map<string, Plano[]>;
  /** Measured latency by model id (`content/data/medicoes`). */
  medicoes?: Map<string, Medicao[]>;
  /** Link target for a route path (without locale), e.g. `tools/catalog/git`. */
  href: (route: string) => string;
  /** Reviews of the content by item id (`content/data/editorial/lotes`). */
  revisoes?: ReadonlyMap<string, RevisaoEditorial>;
  /** Finds the terms of the glossary in a text. Absent: the text gets no links. */
  ligador?: Ligador<Termo>;
  /** Theme and group of each note of Fundamentos (spec temas-de-fundamentos). Absent: the breadcrumb names the folder. */
  temas?: TemasDoSite;
  data: <T>(name: string) => T;
  doc: () => Doc;
};

export function isUrl(s: string): boolean {
  return /^https?:\/\/\S+$/.test(s);
}

export function ext(url: string, label?: string): Html {
  return isUrl(url) ? html`<a href="${url}" rel="noopener noreferrer">${label ?? url}</a>` : html`${label ?? url}`;
}

export function anchor(ctx: Ctx, page: Page, label?: string, fragment = ''): Html {
  return html`<a href="${ctx.href(page.route)}${fragment ? html`#${fragment}` : ''}">${label ?? page.nome}</a>`;
}

/** Text with wikilinks resolved to anchors and `tabela:<id>` rows shown by name. Everything else is escaped. */
export function inline(ctx: Ctx, s: string): Html {
  const row = /^tabela:([a-z0-9_.-]+)$/.exec(s);
  if (row) {
    const r = ctx.rowById.get(row[1] as string);
    return html`${r ? r.nome : row[1]}`;
  }
  if (s === NAO_VERIFICADO) return html`${ctx.t('unverified')}`;
  if (isUrl(s)) return ext(s);
  const links = parseWikilinks(s);
  if (links.length === 0) return html`${s}`;
  const partes: Valor[] = [];
  let cursor = 0;
  for (const l of links) {
    partes.push(s.slice(cursor, l.start));
    const page = ctx.index.resolve(l.id);
    partes.push(page ? anchor(ctx, page, l.label ?? ctx.index.anchorLabel(l.id) ?? page.nome, ctx.index.isAnchor(l.id) ? l.id : '') : (l.label ?? l.id));
    cursor = l.end;
  }
  partes.push(s.slice(cursor));
  return html`${partes}`;
}

const MONEY = new Set(['precoEntradaUSD', 'precoSaidaUSD', 'precoCacheUSD', 'custoUSD']);

/** Generic value renderer: scalars, lists, and nested objects as definition lists. */
export function val(ctx: Ctx, value: unknown, key = ''): Html {
  if (value === null || value === undefined || value === '') return html``;
  if (typeof value === 'boolean') return html`${ctx.t(value ? 'yes' : 'no')}`;
  if (typeof value === 'number') {
    const n = value.toLocaleString(ctx.locale === 'en' ? 'en-US' : 'pt-BR', { maximumFractionDigits: 6 });
    return MONEY.has(key) ? html`US$ ${n}` : html`${n}`;
  }
  // An enum value shows its label (spec correcoes-da-avaliacao, D23): `v.<field>.<value>` in the i18n files.
  if (typeof value === 'string') return key && ctx.t.has(`v.${key}.${value}`) ? html`${ctx.t(`v.${key}.${value}`)}` : inline(ctx, value);
  if (Array.isArray(value)) {
    // The subtipos of an artifact tipo are `{ id, rotulo }`: the label is enough (D23).
    if (key === 'subtipos')
      return html`<ul>${value.map((v) => {
        const id = String((v as Record<string, unknown>).id ?? '');
        return html`<li>${ctx.t.has(`v.subtipo.${id}`) ? ctx.t(`v.subtipo.${id}`) : String((v as Record<string, unknown>).rotulo ?? id)}</li>`;
      })}</ul>`;
    const items = value.map((v) => val(ctx, v, key)).filter((i) => !vazio(i));
    if (items.length === 0) return html``;
    return html`<ul>${items.map((i) => html`<li>${i}</li>`)}</ul>`;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => [k, val(ctx, v, k)] as const)
      .filter(([, v]) => !vazio(v));
    if (entries.length === 0) return html``;
    return html`<dl class="nested">${entries.map(([k, v]) => html`<dt>${label(ctx, k)}</dt><dd>${v}</dd>`)}</dl>`;
  }
  return html`${String(value)}`;
}

export function label(ctx: Ctx, key: string): string {
  return ctx.t.has(`f.${key}`) ? ctx.t(`f.${key}`) : key;
}

/** Label with the link to its term of the glossary, when it has one (`site/src/common/i18n/termos.ts`). */
export function rotulo(ctx: Ctx, chave: string): Html {
  const texto = ctx.t(chave);
  const termo = TERMOS[chave];
  if (!termo) return html`${texto}`;
  if (termo.startsWith('kit:')) return html`<a class="termo" href="${ctx.href('glossario')}#kit-${termo.slice(4)}">${texto}</a>`;
  const nota = ctx.index.byId.get(termo);
  return nota ? html`<a class="termo" href="${ctx.href(nota.route)}">${texto}</a>` : html`${texto}`;
}

/** Name of a front matter field, linked to its term. */
export const rotuloDoCampo = (ctx: Ctx, campo: string): Html => (ctx.t.has(`f.${campo}`) ? rotulo(ctx, `f.${campo}`) : html`${campo}`);

/** Facts as a definition list: label (text or markup) and value (markup); rows with an empty value are left out. */
export function dl(rows: Array<[string | Html, Html]>): Html {
  const shown = rows.filter(([, v]) => !vazio(v));
  if (shown.length === 0) return html``;
  // D12: the field sheet stays out of the search excerpt (labels and values glued together, raw enum values).
  return html`<dl class="facts" data-pagefind-ignore>${shown.map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}</dl>`;
}

export function section(title: string | Html, inner: Html, cls = ''): Html {
  if (!inner.__html.trim()) return html``;
  return html`<section class="block ${cls}"><h2>${title}</h2>${inner}</section>`;
}

/** List of links to pages, or text for values that are not links. */
export function linkList(ctx: Ctx, values: unknown, cards = false): Html {
  const list = Array.isArray(values) ? values : values ? [values] : [];
  if (cards) {
    const lis = list.map((v) => (typeof v === 'string' ? linkCard(ctx, v) : html``)).filter((i) => !vazio(i));
    return lis.length ? html`<ul class="cards link-cards">${lis}</ul>` : html``;
  }
  const items = list.map((v) => (typeof v === 'string' ? inline(ctx, v) : html``)).filter((i) => !vazio(i));
  return items.length ? html`<ul class="links">${items.map((i) => html`<li>${i}</li>`)}</ul>` : html``;
}

/** Short description of a page for a card, left out of the search index (it belongs to the target page). */
export function cardText(page: Page): Html {
  const d = String(page.entity.data.descricao ?? '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1');
  const short = d.length > 120 ? `${d.slice(0, 117)}...` : d;
  return short ? html`<span class="muted" data-pagefind-ignore>${short}</span>` : html``;
}

/** One value as a card. Only a value that is exactly one link makes the whole card clickable. */
function linkCard(ctx: Ctx, value: string): Html {
  const texto = inline(ctx, value);
  if (vazio(texto)) return html``;
  const links = parseWikilinks(value);
  const only = links.length === 1 && links[0]!.start === 0 && links[0]!.end === value.length;
  const page = only ? ctx.index.resolve(links[0]!.id) : undefined;
  return page ? html`<li class="card-link">${texto}${cardText(page)}</li>` : html`<li class="card-solto">${texto}</li>`;
}

/** Table: headers are text, cells are markup. */
export function table(headers: string[], rows: Html[][], cls = ''): Html {
  if (rows.length === 0) return html``;
  const head = html`<tr>${headers.map((h) => html`<th scope="col">${h}</th>`)}</tr>`;
  const body = rows.map((r) => html`<tr>${r.map((c) => html`<td>${c}</td>`)}</tr>`);
  return html`<div class="table-wrap"><table class="${cls}"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
}

/** Mermaid island. The source stays in a <pre> for readers without JavaScript. */
export function diagram(_ctx: Ctx, id: string, title: string, source: string): Html {
  return html`<figure class="diagram" data-island="mermaid" data-diagram="${id}"><figcaption>${title}</figcaption><pre class="mermaid-source" tabindex="0"><code>${source}</code></pre></figure>`;
}

export function groupBy<T>(items: T[], key: (item: T) => string, locale: string): Array<[string, T[]]> {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    (map.get(k) ?? map.set(k, []).get(k)!).push(item);
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b, locale));
}

export function cardList(ctx: Ctx, pages: Page[], withDescription = true, emOrdem = false): Html {
  const sorted = emOrdem ? pages : [...pages].sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  return html`<ul class="cards">${sorted.map((p) => {
    const d = withDescription ? String(p.entity.data.descricao ?? '') : '';
    const short = d.length > 160 ? `${d.slice(0, 157)}...` : d;
    return html`<li class="card-link">${anchor(ctx, p)}${short && html`<span class="muted">${short}</span>`}</li>`;
  })}</ul>`;
}

/** "1 item", "12 itens". */
export const contagem = (ctx: Ctx, n: number): string => ctx.t(n === 1 ? 'count.item' : 'count.items', { n });

/** Title of the listing of a folder (`layer` plus the rest of the path). */
export function sectionTitle(ctx: Ctx, layer: string, key: string): string {
  const k = `section.${layer}.${key}`;
  return ctx.t.has(k) ? ctx.t(k) : key;
}

/** Local filter of a listing (spec palco-nas-paginas, Requirement 1.4): hidden until the script in Base.astro runs. */
export function buscaDaLista(ctx: Ctx): Html {
  return html`<search class="lista-busca" data-lista-busca hidden data-pagefind-ignore><input type="search" aria-label="${ctx.t('lista.busca')}" placeholder="${ctx.t(
    'lista.busca',
  )}"><p class="muted" data-lista-vazia hidden>${ctx.t('lista.vazia')}</p></search>`;
}
