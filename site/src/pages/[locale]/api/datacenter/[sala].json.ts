// SPDX-License-Identifier: MIT
import type { APIRoute } from 'astro';
import { SALAS, type SalaId } from '@lib/experience/datacenter/salas';
import { buildLocales, ctxFor, siteIndex } from '../../../../common/kit';
import { datacenterJson } from '../../../../experience/render/datacenter';
export function getStaticPaths() {
  return buildLocales().flatMap((locale) => SALAS.map((sala) => ({ params: { locale, sala } })));
}
export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(datacenterJson(ctxFor(params.locale as 'pt-BR' | 'en'), siteIndex('pt-BR'), params.sala as SalaId)), {
    headers: { 'Content-Type': 'application/json' },
  });
