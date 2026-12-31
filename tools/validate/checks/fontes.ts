// SPDX-License-Identifier: MIT
// Catalog of references (spec referencias-e-concorrentes): dates, duplicated links, the tool a reference describes, and every
// `fonte_ids` of a note resolved in the note itself or in the catalog.
import { linkTarget } from '@lib/common/wikilinks';
import { fail, ok, type Check, type Context } from '../types';

const normalizar = (link: string): string =>
  link
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/#.*$/, '')
    .replace(/\/$/, '')
    .toLowerCase();

type Inline = { id: string; link: string };

/** `hoje` is a parameter so the test does not depend on the day it runs. */
export function problemasDasFontes(
  entidades: ReadonlyArray<{ id: string; tipo: string; data: Readonly<Record<string, unknown>> }>,
  hoje: string,
): { problemas: string[]; vencidas: string[] } {
  const problemas: string[] = [];
  const tipoDe = new Map(entidades.map((e) => [e.id, e.tipo]));
  const catalogo = entidades.filter((e) => e.tipo === 'fonte-guia');
  const porLink = new Map<string, string>();
  for (const f of catalogo) {
    const link = String(f.data.link);
    const chave = normalizar(link);
    const outra = porLink.get(chave);
    if (outra) problemas.push(`${f.id}: mesmo link de ${outra}`);
    else porLink.set(chave, f.id);
    if (/[?&]utm_/.test(link)) problemas.push(`${f.id}: tire o rastreio (utm_) do link`);
    if (String(f.data.consultado_em) > hoje) problemas.push(`${f.id}: consultado_em no futuro`);
    if (String(f.data.proxima_revisao) <= String(f.data.consultado_em)) problemas.push(`${f.id}: proxima_revisao precisa vir depois de consultado_em`);
    const ferramenta = f.data.ferramenta ? linkTarget(String(f.data.ferramenta)) : null;
    if (ferramenta && tipoDe.get(ferramenta) !== 'ferramenta') problemas.push(`${f.id}: ferramenta aponta para ${ferramenta}, que não é uma ferramenta`);
  }
  for (const e of entidades) {
    const inline = Array.isArray(e.data.fontes) ? (e.data.fontes as Inline[]) : [];
    if (e.tipo !== 'demanda')
      for (const f of inline) {
        const doCatalogo = typeof f.link === 'string' ? porLink.get(normalizar(f.link)) : undefined;
        if (doCatalogo) problemas.push(`${e.id}: a fonte ${f.id} já está no catálogo; use fonte_ids: ${doCatalogo}`);
      }
    const proprias = new Set(inline.map((f) => f.id));
    for (const id of Array.isArray(e.data.fonte_ids) ? e.data.fonte_ids.map(String) : [])
      if (!proprias.has(id) && tipoDe.get(id) !== 'fonte-guia') problemas.push(`${e.id}: fonte_ids cita ${id}, que não está na nota nem no catálogo`);
  }
  return { problemas, vencidas: catalogo.filter((f) => String(f.data.proxima_revisao) < hoje).map((f) => f.id) };
}

export const fontes: Check = {
  name: 'fontes',
  description: 'references have valid dates, one record per link, and every fonte_ids resolves',
  run(ctx: Context) {
    const entidades = ctx.source().entities;
    const { problemas, vencidas } = problemasDasFontes(entidades, new Date().toISOString().slice(0, 10));
    const total = entidades.filter((e) => e.tipo === 'fonte-guia').length;
    return problemas.length ? fail(problemas) : ok(`${total} referências${vencidas.length ? `, com revisão vencida: ${vencidas.join(', ')}` : ''}`);
  },
};
