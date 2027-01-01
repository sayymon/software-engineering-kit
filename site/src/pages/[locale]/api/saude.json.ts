// SPDX-License-Identifier: MIT
// Catalog side of the health board of the data center (spec catalogo-data-center-3d): the tools that watch systems, and the page of each provider.
import type { APIRoute } from 'astro';
import { buildLocales, ctxFor, siteIndex } from '../../../common/kit';
import { saudeJson } from '../../../experience/render/datacenter';
export function getStaticPaths() {
  return buildLocales().map((locale) => ({ params: { locale } }));
}
export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(saudeJson(ctxFor(params.locale as 'pt-BR' | 'en'), siteIndex('pt-BR'))), {
    headers: { 'Content-Type': 'application/json' },
  });
