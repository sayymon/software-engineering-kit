// SPDX-License-Identifier: MIT
// Every route of a locale: entity pages from the content index plus generated listing pages.
import { type SiteIndex, type SiteLayer, TRILHAS_DE_CARGO } from '@lib/kit';

export type SiteRoute =
  | { slug: string; kind: 'entity'; id: string }
  | { slug: string; kind: 'layer'; layer: SiteLayer }
  | { slug: string; kind: 'area'; area: Area }
  | { slug: string; kind: 'section'; layer: SiteLayer; dir: string }
  | { slug: string; kind: 'licenses' }
  | { slug: string; kind: 'tema'; tema: string }
  | { slug: string; kind: 'carreira'; trilha: string }
  | { slug: string; kind: 'redirect'; para: string };

export const LAYER_PAGES: SiteLayer[] = ['tools', 'ai', 'fundamentals', 'stacks', 'guides', 'certifications', 'flows', 'journeys'];
/** The three navigation Areas (Requirement 1.1), in menu order. */
export const AREAS = ['flows', 'journeys', 'catalog'] as const;
export type Area = (typeof AREAS)[number];

/**
 * Entity tipo -> Area (Requirement 1.3: one Area per tipo). Fluxos de demandas holds demanda, raia, tarefa,
 * decisao, papel and rito; Jornadas e competencias holds jornada, competencia and certificacao; every other
 * tipo (artefato, tipo-de-artefato, variavel, requisito, categoria-ferramenta, guia-pratico, stack, ...)
 * belongs to Catalogo. The Area follows the tipo and not the route folder: `artefato` pages stay at
 * `flows/artefatos/...` (Requirement 1.5, routes unchanged) but are listed and marked under Catalogo.
 */
export const AREA_DE_TIPO: Record<string, Area> = {
  demanda: 'flows',
  raia: 'flows',
  tarefa: 'flows',
  decisao: 'flows',
  papel: 'flows',
  rito: 'flows',
  jornada: 'journeys',
  competencia: 'journeys',
  cargo: 'journeys',
  ia_no_papel: 'journeys',
  etapa_de_selecao: 'journeys',
  certificacao: 'journeys',
  formacao: 'journeys',
};

/** Area of an entity page, by tipo (default Catalogo). */
export function areaDePagina(page: { tipo: string }): Area {
  return Object.hasOwn(AREA_DE_TIPO, page.tipo) ? AREA_DE_TIPO[page.tipo] : 'catalog';
}

/**
 * Layer (top folder of a route) -> Area, used only for listing pages that hold no single tipo (layer hubs).
 * Entity pages and sections take their Area from the tipo (`areaDePagina`).
 */
export const AREA_DE_CAMADA: Record<SiteLayer, Area> = {
  flows: 'flows',
  journeys: 'journeys',
  certifications: 'journeys',
  tools: 'catalog',
  ai: 'catalog',
  fundamentals: 'catalog',
  stacks: 'catalog',
  guides: 'catalog',
  hubs: 'catalog',
};

/**
 * Area home route, as linked from the header. `flows` and `journeys` keep their current slug (the page now
 * is the Area home); `catalog` is new.
 */
export const AREA_ENTRADA: Record<Area, string> = { flows: 'flows', journeys: 'journeys', catalog: 'catalog' };

/** Where the header takes to: the Catalogo opens as the 3D data center, which links to the list (spec catalogo-data-center-3d, decision 10). */
export const DATACENTER_SLUG = 'datacenter';
export const ENTRADA_NO_MENU: Record<Area, string> = { ...AREA_ENTRADA, catalog: DATACENTER_SLUG };

/**
 * Area of a page slug: an Area home, an entity page (by tipo), a section (Area of its pages) or a layer
 * listing. Undefined for pages outside any Area (home, search).
 */
export function areaDeRota(index: SiteIndex, slug: string): Area | undefined {
  const page = index.byRoute.get(slug);
  if (page) return areaDePagina(page);
  for (const a of AREAS) if (AREA_ENTRADA[a] === slug) return a;
  const inDir = index.pages.find((p) => p.route.split('/').slice(0, -1).join('/') === slug);
  if (inDir) return areaDePagina(inDir);
  if (slug.startsWith(`${CARREIRA_SLUG}/`)) return 'journeys';
  if (slug.startsWith(`${TEMAS_SLUG}/`)) return 'catalog';
  return Object.hasOwn(AREA_DE_CAMADA, slug) ? AREA_DE_CAMADA[slug as SiteLayer] : undefined;
}

export const LICENSES_SLUG = 'fundamentals/licenses';
/** Folder of the theme pages of Fundamentos (spec temas-de-fundamentos). */
export const TEMAS_SLUG = 'fundamentals/temas';
/** Folder of the career pages, one per track with cargos (spec cargos-e-carreira, R5.3). */
export const CARREIRA_SLUG = 'journeys/carreira';

/**
 * Pages that stay at the old route of a renamed entity and point to the new one (ids.lock.json `redirecionamentos`).
 * Kept apart from `siteRoutes`: they are not part of the site map, the search or the listings.
 */
export function rotasDeRedirecionamento(index: SiteIndex, redirecionamentos: Record<string, string>): SiteRoute[] {
  const out: SiteRoute[] = [];
  for (const [de, para] of Object.entries(redirecionamentos)) {
    const alvo = index.byId.get(para);
    if (!alvo) continue;
    // A technique that became a note lived in the folder of the techniques, not in the folder of the note.
    const dir = de.startsWith('tec_') ? 'fundamentals/techniques' : alvo.route.split('/').slice(0, -1).join('/');
    out.push({ slug: `${dir}/${de}`, kind: 'redirect', para: alvo.route });
  }
  return out;
}

/** `temas`: ids of the themes of Fundamentos, which come from the data and not from the index. */
export function siteRoutes(index: SiteIndex, temas: readonly string[] = []): SiteRoute[] {
  const routes: SiteRoute[] = index.pages.map((p) => ({ slug: p.route, kind: 'entity', id: p.id }));
  const taken = new Set(routes.map((r) => r.slug));
  const add = (r: SiteRoute) => {
    if (taken.has(r.slug)) throw new Error(`route collision: ${r.slug}`);
    taken.add(r.slug);
    routes.push(r);
  };
  // Area homes: `flows` and `journeys` keep their slug (the page is now the Area home); `catalog` is new.
  const areaHomes = new Map<string, Area>(AREAS.map((a) => [AREA_ENTRADA[a], a]));
  for (const layer of LAYER_PAGES)
    add(areaHomes.has(layer) ? { slug: layer, kind: 'area', area: areaHomes.get(layer)! } : { slug: layer, kind: 'layer', layer });
  add({ slug: AREA_ENTRADA.catalog, kind: 'area', area: 'catalog' });
  // Maps index (spec palco-nas-paginas, Requirement 2): kept out of LAYER_PAGES, which feeds the Home and the search.
  add({ slug: 'hubs', kind: 'layer', layer: 'hubs' });
  const dirs = new Set<string>();
  for (const p of index.pages) {
    const parts = p.route.split('/');
    if (parts.length > 2 && p.layer !== 'hubs') dirs.add(parts.slice(0, -1).join('/'));
  }
  for (const dir of [...dirs].sort()) {
    if (dir === LICENSES_SLUG) continue;
    add({ slug: dir, kind: 'section', layer: dir.split('/')[0] as SiteLayer, dir });
  }
  add({ slug: LICENSES_SLUG, kind: 'licenses' });
  for (const tema of temas) add({ slug: `${TEMAS_SLUG}/${tema}`, kind: 'tema', tema });
  const trilhas = new Set(index.ofTipo('cargo').map((c) => String(c.entity.data.trilha)));
  for (const trilha of TRILHAS_DE_CARGO) if (trilhas.has(trilha)) add({ slug: `${CARREIRA_SLUG}/${trilha}`, kind: 'carreira', trilha });
  return routes;
}
