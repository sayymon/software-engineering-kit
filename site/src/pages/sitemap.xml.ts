// SPDX-License-Identifier: MIT
// Sitemap of the canonical pages (spec seo-e-indexacao). Redirects, the search page and pages without translation stay out.
import type { APIRoute } from 'astro';
import { buildLocales, localesComTexto, siteBase, siteIndex, temasDeFundamentos } from '../common/kit';
import { mcpNoSite } from '../common/mcp';
import { COMECE_SLUG } from '../common/render/comece';
import { GLOSSARIO_SLUG } from '../common/render/glossario';
import { MCP_SLUG } from '../common/render/mcp';
import { siteRoutes } from '../common/render/routes';
import { DATACENTER_SLUG } from '../common/render/routes';
import { type Seo, seoDaPagina, sitemapXml } from '../common/render/seo';

export const GET: APIRoute = ({ site }) => {
  const paginas: Seo[] = buildLocales().flatMap((locale) => {
    const slugs = [
      '',
      COMECE_SLUG,
      GLOSSARIO_SLUG,
      'ecossistema',
      DATACENTER_SLUG,
      ...(mcpNoSite() ? [MCP_SLUG] : []),
      ...siteRoutes(
        siteIndex(locale),
        temasDeFundamentos().map((t) => t.id),
      ).map((r) => r.slug),
    ];
    return slugs.flatMap((slug) => {
      const traduzida = localesComTexto(slug);
      return traduzida.includes(locale) ? [seoDaPagina({ site: site!, base: siteBase(), locale, slug, traduzida })] : [];
    });
  });
  return new Response(sitemapXml(paginas), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
