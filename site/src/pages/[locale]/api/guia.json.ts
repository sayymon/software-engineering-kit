// SPDX-License-Identifier: MIT
// Index of the guided conversation of Jornadas: name, summary, categories, roles and how much each note is referenced.
import type { APIRoute } from 'astro';
import { TIPOS_DO_GUIA } from '@lib/common/guia/indice';
import { idDoGuiaDoPapel } from '@lib/common/papel';
import { catalogJson } from '../../../catalog';
import { buildLocales, ctxFor } from '../../../common/kit';

export function getStaticPaths() {
  return buildLocales().map((locale) => ({ params: { locale } }));
}

export const GET: APIRoute = ({ params }) => {
  const ctx = ctxFor(params.locale as 'pt-BR' | 'en');
  const catalogo = new Map(catalogJson(ctx).items.map((i) => [i.id, i]));
  const referencias = new Map<string, number>();
  for (const e of ctx.index.edges()) referencias.set(e.target, (referencias.get(e.target) ?? 0) + 1);
  const texto = (v: unknown): string => (typeof v === 'string' ? v : '');
  const lista = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
  const tipos = new Set<string>(TIPOS_DO_GUIA);
  const itens = ctx.index.pages
    .filter((p) => tipos.has(p.tipo) && p.id !== 'comum')
    .map((p) => {
      const d = p.entity.data;
      const c = catalogo.get(p.id);
      return {
        id: p.id,
        tipo: p.tipo,
        nome: p.nome,
        url: ctx.href(p.route),
        resumo: (texto(d.descricao) || texto(c?.resumo) || texto(d.oQueComprova)).slice(0, 220),
        categorias: lista(c?.facetas.categorias),
        papeis: lista(d.papeis)
          .flatMap((v) => /\[\[([^|\]]+)/.exec(v)?.[1] ?? [])
          .map(idDoGuiaDoPapel),
        // The classic design patterns cite the GoF book as a source.
        grupos: lista(d.fonte_ids).includes('book_gof') ? ['gof'] : [],
        ref: referencias.get(p.id) ?? 0,
      };
    });
  const usadas = new Set(itens.flatMap((i) => i.categorias));
  const assuntos = ctx.index.pages
    .filter((p) => p.tipo === 'categoria' && usadas.has(p.id))
    .map((p) => ({ id: p.id, nome: p.nome, aliases: lista(p.entity.data.aliases) }));
  return new Response(JSON.stringify({ assuntos, itens }), { headers: { 'Content-Type': 'application/json' } });
};
