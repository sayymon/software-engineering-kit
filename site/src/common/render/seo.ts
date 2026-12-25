// SPDX-License-Identifier: MIT
// What search engines read (spec seo-e-indexacao, ADR 0009): the description of a page, its canonical address, its language
// alternates and the sitemap. Pure functions, so tests run without a build.
import type { Locale } from '@lib/kit';

/** Length that a search result usually shows before cutting the text. */
const LIMITE = 160;

/** Plain text of a Markdown fragment: `[[id|label]]` and `[label](url)` become the label, and marks and extra spaces go away. */
export function textoPuro(markdown: string): string {
  return markdown
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, (_, id: string) => id.replace(/_/g, ' '))
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Cuts at a word boundary, with an ellipsis, so the description never ends in half a word. */
export function resumir(texto: string, limite = LIMITE): string {
  const limpo = texto.replace(/\s+/g, ' ').trim();
  if (limpo.length <= limite) return limpo;
  const corte = limpo.slice(0, limite - 1);
  const fim = corte.lastIndexOf(' ');
  return `${corte.slice(0, fim > 0 ? fim : corte.length).replace(/[\s,;:.(]+$/, '')}…`;
}

/** First paragraph of the "Descrição" section of a note body; without that section, the first paragraph of the body. */
export function primeiroParagrafo(body: string): string {
  const secao = /^##\s+(?:Descrição|Description)\s*$/m.exec(body);
  const texto = secao ? body.slice(secao.index + secao[0].length).split(/^#{1,6}\s/m)[0] : body;
  const paragrafo = texto.split(/\n\s*\n|\n(?=#)|(?<=^#.*)\n/m).find((p) => p.trim() && !/^\s*(?:#|[-*|>]\s?|\d+\.\s|```|<)/.test(p));
  return paragrafo ? textoPuro(paragrafo) : '';
}

/** Fields that describe the types without `descricao`, in order of preference. */
const CAMPOS = ['descricao', 'responsabilidade', 'objetivo', 'oQueComprova'] as const;

/**
 * Description of an entity page, always taken from the note: a describing field, or the text of its body. Empty when the note
 * has neither: the page then goes without the tag, and the search engine picks an excerpt.
 */
export function descricaoDaNota(data: Record<string, unknown>, body = ''): string {
  for (const campo of CAMPOS) {
    const valor = data[campo];
    if (typeof valor === 'string' && valor.trim()) return textoPuro(valor);
  }
  return primeiroParagrafo(body);
}

export type EntradaDeSeo = {
  /** Astro `site`; only its origin matters, because `base` brings the path. */
  site: URL | string;
  base: string;
  locale: Locale;
  slug: string;
  /** The page shows the pt-BR text because it has no translation. */
  fallback?: boolean;
  /** Locales in which this page exists with its own text. */
  traduzida: readonly Locale[];
  /** Route the page points to, on the pages of renamed notes. */
  redirecionaPara?: string;
};

export type Seo = { canonical: string; alternates: Array<{ locale: Locale; href: string }> };

export function urlAbsoluta(site: URL | string, base: string, locale: Locale, slug: string): string {
  return new URL(`${base}/${locale}/${slug ? `${slug}/` : ''}`, new URL(site).origin).href;
}

/** ADR 0009: a page without translation points its canonical to pt-BR and is not announced as a translated version. */
export function seoDaPagina(e: EntradaDeSeo): Seo {
  const slug = e.redirecionaPara ?? e.slug;
  const canonical = urlAbsoluta(e.site, e.base, e.fallback ? 'pt-BR' : e.locale, slug);
  const anuncia = !e.fallback && e.redirecionaPara === undefined && e.traduzida.length > 1;
  return { canonical, alternates: anuncia ? e.traduzida.map((locale) => ({ locale, href: urlAbsoluta(e.site, e.base, locale, slug) })) : [] };
}

const escapar = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Sitemap with one entry per canonical address. */
export function sitemapXml(paginas: Seo[]): string {
  const urls = paginas.map((p) => {
    const outras = p.alternates.map((a) => `<xhtml:link rel="alternate" hreflang="${a.locale}" href="${escapar(a.href)}"/>`).join('');
    return `<url><loc>${escapar(p.canonical)}</loc>${outras}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
