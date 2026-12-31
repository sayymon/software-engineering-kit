// SPDX-License-Identifier: MIT
// Data center of the catalog (spec catalogo-data-center-3d): reads the content for lib/experience/datacenter and renders the list
// of rooms and racks in HTML, which works without JavaScript and without WebGL.
import type { SiteIndex } from '@lib/kit';
import { apiDaSala, montarSalas, type ItemDeEntrada, type Rack, type Sala, type SalaApi } from '@lib/experience/datacenter/payload';
import { ESTANTE_DO_TIPO, RACK_DO_TIPO, type SalaId } from '@lib/experience/datacenter/salas';
import { serializar } from '@lib/experience/datacenter/estado';
import { CATEGORIAS_DE_MONITORAMENTO, PROVEDORES } from '@lib/experience/datacenter/saude';
import type { SaudeApi } from '@lib/experience/datacenter/saude-api';
import { parseWikilinks } from '@lib/common/wikilinks';
import { categoriasFiltraveis } from '../../catalog';
import { type Html, html } from '../../common/render/html';
import { descricaoDaNota } from '../../common/render/seo';
import type { Ctx } from '../../common/render/util';

const cache = new WeakMap<object, Sala[]>();

/** Rooms of a locale. `pt` is the pt-BR index: the group that names the room and the rows of the tables are in Portuguese. */
export function salasDoDatacenter(ctx: Ctx, pt: SiteIndex): Sala[] {
  const pronto = cache.get(ctx.index);
  if (pronto) return pronto;
  const paginas = ctx.index.pages;
  const refs = (v: unknown): string[] => (Array.isArray(v) ? v : []).map((x) => parseWikilinks(String(x))[0]?.id ?? String(x));
  const emPortugues = ctx.locale === 'pt-BR' ? {} : { idioma: 'pt-BR' as const };
  const categorias = paginas
    .filter((p) => p.tipo === 'categoria')
    .map((p) => ({
      id: p.id,
      nome: p.nome,
      descricao: descricaoDaNota(p.entity.data, p.entity.body),
      grupo: String(p.entity.data.grupo ?? ''),
      grupoPt: String(pt.byId.get(p.id)?.entity.data.grupo ?? ''),
      ...(p.entity.fallback ? emPortugues : {}),
    }));
  const comLugar = (tipo: string) => Object.hasOwn(ESTANTE_DO_TIPO, tipo) || Object.hasOwn(RACK_DO_TIPO, tipo);
  const notas = paginas
    .filter((p) => comLugar(p.tipo))
    .map((p): ItemDeEntrada => {
      const resumo = descricaoDaNota(p.entity.data, p.entity.body);
      return {
        id: p.id,
        tipo: p.tipo,
        nome: p.nome,
        url: ctx.href(p.route),
        ...(resumo ? { resumo } : {}),
        ...(p.entity.fallback ? emPortugues : {}),
        categorias: refs(p.entity.data.categorias).map((id) => ctx.index.resolve(id)?.id ?? id),
      };
    });
  // Products of the price tables: without them a rack shows only the few tools that already have a note.
  const idDaCategoria = new Map(pt.pages.filter((p) => p.tipo === 'categoria').map((p) => [p.nome, p.id]));
  const produtos = [...ctx.rowById.values()].map(
    (r): ItemDeEntrada => ({
      id: `tabela:${r.id}`,
      tipo: 'ferramenta',
      nome: r.nome,
      semNota: true,
      ...(r.url?.startsWith('https://') ? { url: r.url } : {}),
      ...(r.nota ? { resumo: r.nota, ...emPortugues } : {}),
      categorias: r.categorias.flatMap((n) => idDaCategoria.get(n) ?? []),
    }),
  );
  const salas = montarSalas({
    locale: ctx.locale,
    categorias,
    itens: [...notas, ...produtos],
    nomeDoTipo: (tipo) => ctx.t(`dc.estante.${tipo}`),
    alaDosTipos: ctx.t('dc.ala.tipos'),
  });
  cache.set(ctx.index, salas);
  return salas;
}

export function datacenterJson(ctx: Ctx, pt: SiteIndex, sala: SalaId): SalaApi {
  return apiDaSala(salasDoDatacenter(ctx, pt).find((s) => s.id === sala)!, ctx.locale);
}

/** Tools of the catalog that watch systems, and the page of each provider of the health board. */
export function saudeJson(ctx: Ctx, pt: SiteIndex): SaudeApi {
  const links: Record<string, string> = {};
  const ferramentas = new Map<string, SaudeApi['ferramentas'][number]>();
  const buscados = new Set(PROVEDORES.map((p) => p.item));
  for (const r of salasDoDatacenter(ctx, pt).flatMap((s) => s.racks)) {
    const categoria = 'categoria' in r.de ? CATEGORIAS_DE_MONITORAMENTO.find((c) => 'categoria' in r.de && c === r.de.categoria) : undefined;
    for (const i of r.itens) {
      if (i.url && buscados.has(i.id)) links[i.id] = i.url;
      if (!categoria) continue;
      const { id, nome, url, semNota, resumo, idioma } = i;
      const f = ferramentas.get(id) ?? {
        id,
        nome,
        ...(url && { url }),
        ...(semNota && { semNota }),
        ...(resumo && { resumo }),
        ...(idioma && { idioma }),
        categorias: [],
      };
      if (!f.categorias.includes(categoria)) f.categorias.push(categoria);
      ferramentas.set(id, f);
    }
  }
  const perdido = PROVEDORES.find((p) => !links[p.item]);
  if (perdido) throw new Error(`painel de saúde: ${perdido.item} não está mais no catálogo`);
  return {
    links,
    categorias: CATEGORIAS_DE_MONITORAMENTO.map((id) => ({ id, nome: ctx.index.byId.get(id)!.nome })),
    ferramentas: [...ferramentas.values()].sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale)),
  };
}

const nomeDoRack = (ctx: Ctx, r: Rack): string => (r.faixa ? ctx.t('dc.faixa', { nome: r.nome, de: r.faixa[0], ate: r.faixa[1] }) : r.nome);

const lang = (idioma: string | undefined) => idioma && html` lang="${idioma}"`;

/** The Catalogo filtered by what the rack holds; undefined when the Catalogo cannot filter by it. */
function naLista(ctx: Ctx, r: Rack): string | undefined {
  if ('tipo' in r.de) return `${ctx.href('catalog')}#tipo=${r.de.tipo}`;
  return categoriasFiltraveis(ctx).has(r.de.categoria) ? `${ctx.href('catalog')}#categorias=${r.de.categoria}` : undefined;
}

function cartaoDoRack(ctx: Ctx, r: Rack): Html {
  const lista = naLista(ctx, r);
  // Without JavaScript the link opens the note of the category, which lists its tools; the island points it at the rack.
  const nota = 'categoria' in r.de ? ctx.href(ctx.index.byId.get(r.de.categoria)!.route) : undefined;
  return html`<li class="card-link"${lang(r.idioma)} data-rack="${r.id}" data-chave="${r.chave}" data-itens="${r.itens.length}"${lista && html` data-lista="${lista}"`}${nota && html` data-nota="${nota}"`}><a href="${nota ?? lista}">${nomeDoRack(ctx, r)}</a>${
    r.descricao && html`<span class="muted">${r.descricao}</span>`
  }<span class="count"${r.idioma && lang(ctx.locale)}>${ctx.t(r.itens.length === 1 ? 'dc.item' : 'dc.itens', { n: r.itens.length })}</span></li>`;
}

function secaoDaSala(ctx: Ctx, s: Sala): Html {
  const alas = [...new Set(s.racks.map((r) => r.ala))];
  // The id is the address the island uses, so the links of the reception also work without it.
  return html`<section class="dc-sala" id="${serializar({ sala: s.id })}" data-sala="${s.id}"><h2 tabindex="-1">${ctx.t(`dc.sala.${s.id}`)}</h2><p>${ctx.t(`dc.frase.${s.id}`)}</p>${alas.map(
    (ala) =>
      html`${alas.length > 1 && html`<h3${lang(s.racks.find((r) => r.ala === ala)?.idioma)}>${ala}</h3>`}<ul class="cards">${s.racks.filter((r) => r.ala === ala).map((r) => cartaoDoRack(ctx, r))}</ul>`,
  )}</section>`;
}

export function renderDatacenter(ctx: Ctx, pt: SiteIndex): Html {
  const salas = salasDoDatacenter(ctx, pt);
  return html`<section id="dc-recepcao"><h2 tabindex="-1">${ctx.t('dc.recepcao')}</h2><ul class="cards">${salas.map(
    (s) =>
      html`<li class="card-link" data-porta="${s.id}"><a href="#${serializar({ sala: s.id })}">${ctx.t(`dc.sala.${s.id}`)}</a><span class="muted">${ctx.t(`dc.frase.${s.id}`)}</span><span class="count">${ctx.t('dc.itens', { n: s.total })}</span></li>`,
  )}</ul></section><div data-pagefind-ignore>${salas.map((s) => secaoDaSala(ctx, s))}</div>`;
}
