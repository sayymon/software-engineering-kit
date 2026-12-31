// SPDX-License-Identifier: MIT
import type { APIRoute } from 'astro';
import { comparados } from '../../../../catalog';
import { buildLocales, ctxFor } from '../../../../common/kit';
export function getStaticPaths() {
  return buildLocales().map((locale) => ({ params: { locale } }));
}
export const GET: APIRoute = ({ params }) => {
  const locale = params.locale as 'pt-BR' | 'en';
  return new Response(JSON.stringify({ locale, modelos: comparados(ctxFor(locale)) }), { headers: { 'Content-Type': 'application/json' } });
};
