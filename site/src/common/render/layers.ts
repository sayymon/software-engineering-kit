// SPDX-License-Identifier: MIT
// Listing pages: home, layer hubs, sections, licenses hub and the Area Jornadas_e_Competencias. Static lists, search is handled by Pagefind.
import type { Page, SiteLayer } from '@lib/kit';
import { type Html, html, juntar, raw, vazio } from './html';
import { type Ctx, anchor, buscaDaLista, cardList, cardText, contagem, groupBy, section, table, val, sectionTitle } from './util';
import { AREA_DE_CAMADA, DATACENTER_SLUG, LICENSES_SLUG } from './routes';
import { linkDosTemas, nomeDoTema, renderFundamentos } from './temas';
import { licenseNotice } from './entity';
import { GRUPOS } from '@lib/experience/ecosystem/camadas';
import { COMECE_SLUG } from './comece';
import { mcpNoSite } from '../mcp';
import { messages } from '../i18n';
import { listasDeChips, renderArea } from './areas';

/** Sections of a layer: the sub folders that hold entities, in a stable order. */
export function sectionsOf(ctx: Ctx, layer: SiteLayer): Array<{ dir: string; key: string; pages: Page[] }> {
  const pages = ctx.index.ofLayer(layer);
  const byDir = new Map<string, Page[]>();
  for (const p of pages) {
    const parts = p.route.split('/');
    const dir = parts.length > 2 ? parts.slice(0, -1).join('/') : layer;
    (byDir.get(dir) ?? byDir.set(dir, []).get(dir)!).push(p);
  }
  return [...byDir.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dir, list]) => ({ dir, key: dir === layer ? 'root' : dir.slice(layer.length + 1).replace(/\//g, '.'), pages: list }));
}

function groupKey(ctx: Ctx, p: Page): string {
  const d = p.entity.data;
  switch (p.tipo) {
    case 'algoritmo':
      return String(d.area ?? '');
    case 'categoria':
      return String(d.grupo ?? '');
    case 'guia-pratico':
      return String(d.grupo ?? '');
    case 'certificacao':
      return String(d.emissor ?? '');
    case 'padrao':
      return String(d.familia ?? '');
    case 'estrutura-de-dados':
      return String(d.familia ?? '');
    case 'stack':
      return String(d.dominio ?? '');
    case 'tecnica':
      return nomeDoTema(ctx, p.id) ?? '';
    case 'modelo':
      return String(d.familia ?? '');
    default:
      return '';
  }
}

function rotuloDoGrupo(ctx: Ctx, grupo: string): string {
  const chave = [`area.${grupo}`, `v.familia.${grupo}`].find((k) => ctx.t.has(k));
  return chave ? ctx.t(chave) : grupo || '-';
}

function groupedList(ctx: Ctx, pages: Page[]): Html {
  const groups = groupBy(pages, (p) => groupKey(ctx, p), ctx.locale);
  if (groups.length <= 1) return cardList(ctx, pages);
  return juntar(
    groups.map(
      ([g, list]) =>
        html`<h3 id="g-${g.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${rotuloDoGrupo(ctx, g)} <span class="count">${list.length}</span></h3>${cardList(ctx, list)}`,
    ),
  );
}

/** Maps index (spec palco-nas-paginas, Requirement 2): every hub, grouped by the layer it maps, in `ordem`. */
function renderMapas(ctx: Ctx): Html {
  const hubs = ctx.index.ofTipo('hub').sort((a, b) => Number(a.entity.data.ordem ?? 0) - Number(b.entity.data.ordem ?? 0));
  const porCamada = new Map<string, Page[]>();
  for (const h of hubs) {
    const camada = String(h.entity.data.camada ?? '');
    (porCamada.get(camada) ?? porCamada.set(camada, []).get(camada)!).push(h);
  }
  const grupos = [...porCamada].map(
    ([camada, lista]) =>
      html`<h3>${ctx.t.has(`layer.${camada}`) ? ctx.t(`layer.${camada}`) : camada || '-'} <span class="count">${lista.length}</span></h3><ul class="cards">${lista.map(
        (h) => html`<li class="card-link">${anchor(ctx, h)}${cardText(h)}</li>`,
      )}</ul>`,
  );
  return html`<header class="entity-head"><p class="eyebrow">${ctx.t('layer.label')}</p><h1>${ctx.t('s.maps')}</h1><p class="lede">${ctx.t('layerdesc.hubs')}</p></header>${buscaDaLista(ctx)}<h3>${ctx.t('comece.titulo')}</h3><ul class="cards"><li class="card-link"><a href="${ctx.href(COMECE_SLUG)}">${ctx.t('home.maps.comece')}</a><span class="muted">${ctx.t('home.maps.cap.comece')}</span></li></ul>${grupos}`;
}

export function renderLayer(ctx: Ctx, layer: SiteLayer): Html {
  if (layer === 'hubs') return renderMapas(ctx);
  if (layer === 'fundamentals' && ctx.temas) return renderFundamentos(ctx, ctx.temas);
  const secs = sectionsOf(ctx, layer);
  const hubs = ctx.index
    .ofTipo('hub')
    .filter((h) => h.entity.data.camada === layer)
    .sort((a, b) => Number(a.entity.data.ordem ?? 0) - Number(b.entity.data.ordem ?? 0));
  const direct = secs.find((s) => s.dir === layer);
  const sectionLinks = secs.filter((s) => s.dir !== layer);
  const cards = sectionLinks.map(
    (s) => html`<li><a href="${ctx.href(s.dir)}">${sectionTitle(ctx, layer, s.key)}</a><span class="muted">${contagem(ctx, s.pages.length)}</span></li>`,
  );
  return html`<header class="entity-head"><p class="eyebrow">${ctx.t('layer.label')}</p><h1>${ctx.t(`layer.${layer}`)}</h1><p class="lede">${ctx.t(
    `layerdesc.${layer}`,
  )}</p></header>${buscaDaLista(ctx)}${sectionLinks.length > 0 && section(ctx.t('s.sections'), html`<ul class="cards">${cards}</ul>`)}${
    direct ? section(ctx.t('s.all'), groupedList(ctx, direct.pages)) : null
  }${
    layer === 'fundamentals' &&
    section(
      ctx.t('layer.licenses'),
      html`<ul class="cards"><li><a href="${ctx.href(LICENSES_SLUG)}">${ctx.t('licenses.title')}</a><span class="muted">${ctx.t('licenses.lede')}</span></li></ul>`,
    )
  }${hubs.length > 0 && section(ctx.t('s.maps'), html`<ul class="links">${hubs.map((h) => html`<li>${anchor(ctx, h)}</li>`)}</ul>`)}`;
}

/** Title of a section page, also in the browser tab. */
export const tituloDaSecao = (ctx: Ctx, layer: SiteLayer, dir: string): string => sectionTitle(ctx, layer, dir.slice(layer.length + 1).replace(/\//g, '.'));

/** `abertura`: what a context puts before the cards of its own listing (the role by demand matrix). */
export function renderSection(ctx: Ctx, layer: SiteLayer, dir: string, abertura?: Html): Html {
  const pages = ctx.index.ofLayer(layer).filter((p) => p.route.split('/').slice(0, -1).join('/') === dir);
  const key = dir.slice(layer.length + 1).replace(/\//g, '.');
  return html`<header class="entity-head"><p class="eyebrow"><a href="${ctx.href(layer)}">${ctx.t(`layer.${layer}`)}</a></p><h1>${sectionTitle(
    ctx,
    layer,
    key,
  )}</h1><p class="lede">${contagem(ctx, pages.length)}</p>${linkDosTemas(ctx, pages)}${abrirNoCatalogo(ctx, layer, pages)}</header>${introDaSecao(ctx, key)}${abertura}${buscaDaLista(ctx)}${groupedList(ctx, pages)}`;
}

/** Editorial opening of a listing, for the folders that have one (spec ia-e-carreira-por-papel). */
const INTRODUCOES: Record<string, string[]> = { 'ia-no-papel': ['1', '2', '3', '4'].map((n) => `ia_no_papel.intro.${n}`) };

function introDaSecao(ctx: Ctx, key: string): Html {
  const chaves = INTRODUCOES[key];
  return chaves ? html`<section class="block">${chaves.map((c) => html`<p>${ctx.t(c)}</p>`)}</section>` : html``;
}

/** "Abrir no Catálogo" when every page of the listing has one tipo the Catalogo filters (Requirement 1.5). */
function abrirNoCatalogo(ctx: Ctx, layer: SiteLayer, pages: Page[]): Html {
  const tipos = new Set(pages.map((p) => p.tipo));
  if (tipos.size !== 1 || AREA_DE_CAMADA[layer] !== 'catalog') return html``;
  return html`<p><a class="glass-btn" href="${ctx.href('catalog')}#tipo=${encodeURIComponent([...tipos][0] as string)}">${ctx.t('lista.abrirNoCatalogo')}</a></p>`;
}

export function renderLicenses(ctx: Ctx): Html {
  const pages = ctx.index.ofTipo('licenca');
  const guide = ctx.index.byId.get('guia_de_escolha_de_licenca');
  const rows = pages
    .sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale))
    .map((p) => {
      const osi = val(ctx, p.entity.data.aprovacaoOSI);
      return [
        anchor(ctx, p),
        html`${String(p.entity.data.spdx ?? '')}`,
        html`${String(p.entity.data.tipoLicenca ?? '')}`,
        vazio(osi) ? html`${String(p.entity.data.aprovacaoOSI ?? '')}` : osi,
      ];
    });
  return html`<header class="entity-head"><p class="eyebrow"><a href="${ctx.href('fundamentals')}">${ctx.t('layer.fundamentals')}</a></p><h1>${ctx.t(
    'licenses.title',
  )}</h1><p class="lede">${ctx.t('licenses.lede')}</p></header>${licenseNotice(ctx)}${
    guide ? html`<section class="block"><h2>${ctx.t('licenses.guide')}</h2><p>${anchor(ctx, guide)}</p></section>` : null
  }<section class="block"><h2>${ctx.t('licenses.thisKit')}</h2><p>${ctx.t('footer.license')}</p></section>${section(
    ctx.t('licenses.list'),
    rows.length ? table([ctx.t('col.name'), 'SPDX', ctx.t('col.licenseType'), 'OSI'], rows) : html`<p class="muted">${ctx.t('licenses.empty')}</p>`,
  )}`;
}

export function renderHome(ctx: Ctx): Html {
  const t = ctx.t;
  const other = ctx.locale === 'pt-BR' ? 'en' : 'pt-BR';
  const demandaLinks = listasDeChips(ctx, 'home-chips');
  // Chips of the scenes (spec home-cenas-e-mapas): the pointer or the focus on a chip draws its icon in particles and shows its
  // caption; the click follows the link. Without JavaScript they are plain links.
  const svg = (d: string): Html =>
    html`<svg class="chip-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  const ICONE: Record<string, string> = {
    fluxos: 'M6 3v12 M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 9a9 9 0 0 1-9 9',
    artefatos: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z M12 12l8-4.5 M12 12v9 M12 12L4 7.5',
    catalogo: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
    fundamentos: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 19V5',
    aprendizado: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M8.5 13.5L7 21l5-3 5 3-1.5-7.5',
    jornada: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',
    competencia: 'M5 8h14v10H5z M12 4v4 M9 13h.01 M15 13h.01 M3 12v3 M21 12v3',
    certificacao: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M8.5 13.5L7 21l5-3 5 3-1.5-7.5',
    formacao: 'M2 9l10-5 10 5-10 5z M6 11.500V17c2 2 10 2 12 0v-5.500 M22 9v6',
    cargo: 'M4 8h16v12H4z M9 8V5h6v3 M4 13h16',
    ia_no_papel: 'M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z',
    etapa_de_selecao: 'M9 4h6v3H9z M9 5H5v16h14V5h-4 M8 13l2 2 5-5',
    tresD: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18',
    estante: 'M4 4h16v4H4z M4 10h16v4H4z M4 16h16v4H4z',
    cerebro:
      'M11 4.5a3 3 0 0 0-5 1.5 3 3 0 0 0-2.5 4 3.2 3.2 0 0 0 0 4.5A3 3 0 0 0 6 19a3 3 0 0 0 5 .5z M13 4.5a3 3 0 0 1 5 1.5 3 3 0 0 1 2.5 4 3.2 3.2 0 0 1 0 4.5A3 3 0 0 1 18 19a3 3 0 0 1-5 .5z M7.5 9.5c1 .2 2 1 2.3 2.2 M16.5 9.5c-1 .2-2 1-2.3 2.2 M7 15c1-.4 2.2 0 2.8 1 M17 15c-1-.4-2.2 0-2.8 1',
    mapa: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',
  };
  const COR: Record<string, string> = {
    fluxos: '#56B4E9',
    artefatos: '#E69F00',
    catalogo: '#009E73',
    fundamentos: '#F0E442',
    aprendizado: '#CC79A7',
    jornada: '#CC79A7',
    competencia: '#56B4E9',
    certificacao: '#E69F00',
    formacao: '#D55E00',
    cargo: '#009E73',
    ia_no_papel: '#56B4E9',
    etapa_de_selecao: '#F0E442',
    tresD: '#7aa8ff',
  };
  const chip = (href: string, icone: string, cor: string, nome: string, legenda: string, extra: Html) =>
    html`<li><a href="${href}" data-chip data-nome="${nome}" data-legenda="${legenda}" data-cor="${cor}"${extra}>${svg(icone)}<span>${nome}</span></a></li>`;
  const LISTA_GRUPO: Record<string, string> = { fluxos: 'flows', artefatos: 'flows', catalogo: 'tools', fundamentos: 'fundamentals', aprendizado: 'journeys' };
  // The catalog group is labelled by what it lists (tools), followed by the other things the Catalog filters by tipo.
  const ROTULO_GRUPO: Record<string, string> = { catalogo: 'home.chip.ferramenta', artefatos: 'home.chip.artefato' };
  const TIPOS_DO_CATALOGO: Array<[string, string, string]> = [
    ['caso-de-uso', '#E69F00', 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z'],
    ['funcionalidade', '#56B4E9', 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'],
    ['empresa', '#CC79A7', 'M4 21V5l8-2v18 M12 8h8v13 M3 21h18 M8 8h.01 M8 12h.01 M8 16h.01 M16 12h.01 M16 16h.01'],
    ['benchmark', '#D55E00', 'M4 20h16 M7 20v-7 M12 20V5 M17 20v-11'],
  ];
  const porTipo = TIPOS_DO_CATALOGO.map(([tipo, cor, icone]) =>
    chip(`${ctx.href('catalog')}#tipo=${tipo}`, icone, cor, t(`home.chip.${tipo}`), t(`home.catalog.cap.${tipo}`), html` data-tipo-home="${tipo}"`),
  );
  const grupos = html`${GRUPOS.filter((g) => g !== 'hubs').map(
    (g) =>
      html`${chip(ctx.href(LISTA_GRUPO[g] as string), ICONE[g] as string, COR[g] as string, t(ROTULO_GRUPO[g] ?? `eco.group.${g}`), t(`home.catalog.cap.${g}`), html` data-grupo="${g}"`)}${g === 'catalogo' && porTipo}`,
  )}${chip(ctx.href(DATACENTER_SLUG), ICONE.tresD as string, COR.tresD as string, t('home.view3d'), t('home.catalog.cap.3d'), html` data-acao="3d"`)}`;
  const tiposJornada = (
    [
      ['jornada', 'journeys', 'home.chip.jornada'],
      ['competencia', 'journeys', 'home.chip.competencia'],
      ['certificacao', 'certifications', 'home.chip.certificacao'],
      ['formacao', 'journeys/formacao', 'home.chip.formacao'],
      ['cargo', 'journeys/cargos', 'home.chip.cargo'],
      ['etapa_de_selecao', 'journeys/selecao', 'home.chip.selecao'],
    ] as const
  ).map(([tipo, lista, rotulo]) =>
    chip(ctx.href(lista), ICONE[tipo] as string, COR[tipo] as string, t(rotulo), t(`home.journeys.cap.${tipo}`), html` data-tipo-home="${tipo}"`),
  );
  // Maps of the kit (Requirement 5): the destination is a map note when there is one, else the listing of the type.
  const MAPAS: Array<[string, string, string, string]> = [
    ['comece', COMECE_SLUG, '#7aa8ff', 'M5 21V4 M5 4h12l-2 4 2 4H5'],
    [
      'papeis',
      'flows/papeis',
      '#CC79A7',
      'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2.5 20a5.500 5.500 0 0 1 11 0 M16 5a3 3 0 0 1 0 6 M16.500 14.500a5.500 5.500 0 0 1 5 5.500',
    ],
    ['modelos', 'ai/models', '#56B4E9', 'M9 3v2 M15 3v2 M9 19v2 M15 19v2 M3 9h2 M3 15h2 M19 9h2 M19 15h2 M6 5h12v14H6z M10 10h4v4h-4z'],
    ['tecnicas', 'fundamentals/techniques', '#009E73', ICONE.catalogo],
    ['padroes', 'hubs/hub_patterns', '#F0E442', 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z'],
    ['skills', 'ai/skills', '#CC79A7', 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'],
    ['casosDeUso', 'ai/use-cases', '#E69F00', 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z'],
    ['ferramentasIa', 'hubs/hub_ai_tools', '#7aa8ff', 'M12 2v4 M5 8h14v11H5z M9 13h.01 M15 13h.01 M9 17h6'],
    ['ferramentas', 'hubs/hub_tools', '#56B4E9', 'M4 5h16v14H4z M7 9l3 3-3 3 M13 15h4'],
    ['stacks', 'hubs/hub_stacks', '#009E73', 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5 M3 17.5l9 5 9-5'],
    ['certificacoes', 'hubs/hub_certifications', '#E69F00', ICONE.certificacao],
    ['seguranca', 'hubs/hub_seguranca', '#D55E00', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4'],
    ['algoritmos', 'hubs/hub_fundamentals', '#D55E00', 'M6 4h4v6H6z M14 14h4v6h-4z M16 4v10 M8 10v10'],
  ];
  const mapas = MAPAS.filter(
    ([, rota]) => rota === COMECE_SLUG || ctx.index.byRoute.has(rota) || ctx.index.pages.some((p) => p.route.startsWith(`${rota}/`)),
  ).map(([id, rota, cor, icone]) => chip(ctx.href(rota), icone, cor, t(`home.maps.${id}`), t(`home.maps.cap.${id}`), html` data-mapa="${id}"`));
  const legenda = html`<div class="flow-legenda" aria-live="polite" hidden><p class="flow-nome"></p><p class="flow-desc"></p></div>`;
  const cena = (id: string, faixa: string, corpo: Html, extra: Html | null = null, atributos: Html | null = null) =>
    html`<section id="cena-${id}" class="cena" data-cena="${id}" style="--faixa:${faixa}" aria-labelledby="titulo-${id}"${atributos}><div class="cena-fixa"><div class="cena-texto">${corpo}</div>${extra}</div></section>`;
  const indicador = ['apresentacao', 'fluxos', 'catalogo', 'jornadas'].map(
    (id, i) =>
      html`<li><a href="#cena-${id}" data-cena-link="${id}"${i === 0 && html` aria-current="true"`}><span class="sr-only">${t(`home.scene.${id}`)}</span></a></li>`,
  );
  // The `tipo.*` UI strings for the home script, as JSON inside a <script> (every `<` is <, so it cannot close the tag).
  const textos = raw(
    JSON.stringify(Object.fromEntries(Object.entries(messages[ctx.locale]).filter(([k]) => k.startsWith('tipo.')))).replace(/</g, '\\u003c'),
    'json-em-script',
  );
  return html`<div class="home" data-home data-base="${ctx.base}" id="topo"><script type="application/json" id="home-i18n">${textos}</script><nav class="home-lang" aria-label="${t(
    'lang.label',
  )}"><a href="${ctx.href('')}" lang="${ctx.locale}" aria-current="true">${ctx.locale === 'pt-BR' ? 'PT' : 'EN'}</a><a href="${`${ctx.base}/${other}/`}" lang="${other}" hreflang="${other}" aria-label="${t(
    `lang.switchTo.${other}`,
  )}">${other === 'pt-BR' ? 'PT' : 'EN'}</a><button type="button" class="prefs-engrenagem" data-prefs-abrir hidden aria-label="${t('prefs.titulo')}" title="${t('prefs.titulo')}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19 12l2-1-2-4-2 1-2-1.500V4h-6v2.500L7 8 5 7l-2 4 2 1-2 1 2 4 2-1 2 1.500V20h6v-2.500l2-1.500 2 1 2-4z"/></svg></button></nav><a class="pular" href="#fim">${t('home.skip.visible')}</a><nav class="indicador" aria-label="${t(
    'home.scenes',
  )}"><ol>${indicador}</ol></nav>${cena(
    'apresentacao',
    '230vh',
    html`<div class="hero-marca"><img class="marca-simbolo" src="${ctx.base}/favicon.svg" alt="" width="64" height="64"><p class="eyebrow">${t('site.tagline')}</p><h1 class="hero-title" id="titulo-apresentacao" data-hero-title><span class="hero-title-text">${t(
      'site.title',
    )}</span></h1><p class="lede">${t('home.lede')}</p></div><div class="hero-actions"><form class="search-box hero-search" role="search" action="${ctx.href(
      'search',
    )}" method="get"><label class="sr-only" for="hero-q">${t('search.label')}</label><input id="hero-q" type="search" name="q" placeholder="${t(
      'home.search.placeholder',
    )}" autocomplete="off"><button type="submit">${t('search.button')}</button></form><a class="glass-btn" href="${ctx.href(DATACENTER_SLUG)}" aria-label="${t('home.ecosystem')}" title="${t('home.ecosystem')}">3D</a>${
      mcpNoSite() && html`<a class="glass-btn" href="${ctx.href('mcp')}" aria-label="${t('nav.mcp.home')}" title="${t('nav.mcp.home')}" data-mcp>MCP</a>`
    }</div>`,
  )}${cena(
    'fluxos',
    '340vh',
    html`<p class="eyebrow">${t('home.flows.eyebrow')}</p><h2 id="titulo-fluxos">${t('home.flows.title')}</h2><p class="lede">${t(
      'home.flows.lede',
    )}</p>${demandaLinks}`,
    legenda,
    html` data-icone-inicial="${ICONE.fluxos as string}" data-cor-inicial="#7aa8ff"`,
  )}${cena(
    'catalogo',
    '300vh',
    html`<p class="eyebrow">${t('home.scene.catalogo')}</p><h2 id="titulo-catalogo">${t('home.catalog.title')}</h2><p class="lede">${t(
      'home.catalog.lede',
    )}</p><ul class="home-chips home-grupos" role="list" aria-label="${t('home.catalog.groups')}">${grupos}</ul>`,
    legenda,
    html` data-icone-inicial="${ICONE.estante as string}" data-cor-inicial="#7fded0"`,
  )}${cena(
    'jornadas',
    '300vh',
    html`<p class="eyebrow">${t('home.journeys.eyebrow')}</p><h2 id="titulo-jornadas">${t('home.journeys.title')}</h2><p class="lede">${t(
      'home.journeys.lede',
    )}</p><ul class="home-chips home-tipos" role="list" aria-label="${t('home.journeys.groups')}">${tiposJornada}</ul>`,
    legenda,
    html` data-icone-inicial="${ICONE.cerebro as string}" data-cor-inicial="#a39cff"`,
  )}<section id="fim" class="home-fim" aria-labelledby="titulo-fim" data-icone-inicial="${ICONE.mapa as string}" data-cor-inicial="#7aa8ff"><h2 id="titulo-fim">${t(
    'home.maps.title',
  )}</h2><p class="lede">${t('home.maps.lede')}</p><ul class="home-chips home-mapas" role="list" aria-label="${t('home.maps.title')}">${mapas}</ul><p class="home-links"><a class="glass-btn" href="${ctx.href(
    'hubs',
  )}">${t('home.maps.all')}</a></p>${legenda}</section></div>`;
}
