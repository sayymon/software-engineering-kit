// SPDX-License-Identifier: MIT
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent } from '@lib/kit';
import { SITE_LAYERS, SiteIndex } from '@lib/kit';
import { AREAS, AREA_DE_CAMADA, AREA_ENTRADA, areaDePagina, areaDeRota, siteRoutes } from '../../site/src/common/render/routes';
import { AREA_GRUPOS, areaGroups, cartaoDeDemanda, grupoDePagina, ordemDasDemandas, renderArea } from '../../site/src/common/render/areas';
import type { Ctx } from '../../site/src/common/render/util';
import { makeT } from '../../site/src/common/i18n';

const root = fileURLToPath(new URL('../../', import.meta.url));
const index = new SiteIndex('pt-BR', loadContent(`${root}content`, 'pt-BR').entities);
const ctxOf = (locale: 'pt-BR' | 'en'): Ctx => ({ locale, index, t: makeT(locale), href: (r: string) => `/${locale}/${r}/` }) as unknown as Ctx;

/** Inner HTML of one group section of an Area home. */
const grupo = (html: string, id: string): string => {
  const m = new RegExp(`<section[^>]*data-group="${id}"[^>]*>([\\s\\S]*?)</section>`).exec(html);
  expect(m, `group ${id} must render`).toBeTruthy();
  return m![1];
};

describe('Areas (Requirement 1)', () => {
  it('lists the three Areas in order, each with a label, a description and an Area home route', () => {
    expect(AREAS).toEqual(['flows', 'journeys', 'catalog']);
    for (const locale of ['pt-BR', 'en'] as const) {
      const t = makeT(locale);
      for (const a of AREAS) {
        expect(t(`nav.area.${a}`)).not.toBe(`nav.area.${a}`);
        expect(t(`areadesc.${a}`)).toBeTruthy();
      }
    }
    const homes = siteRoutes(index).filter((r) => r.kind === 'area');
    expect(homes.map((r) => r.slug)).toEqual(expect.arrayContaining(AREAS.map((a) => AREA_ENTRADA[a])));
    expect(homes).toHaveLength(3);
  });

  it('maps every layer to an Area and resolves the Area of any page', () => {
    for (const layer of SITE_LAYERS) expect(AREAS).toContain(AREA_DE_CAMADA[layer]);
    expect(areaDeRota(index, 'flows')).toBe('flows');
    expect(areaDeRota(index, 'catalog')).toBe('catalog');
    expect(areaDeRota(index, 'certifications')).toBe('journeys');
    expect(areaDeRota(index, 'tools')).toBe('catalog');
    expect(areaDeRota(index, 'fundamentals/licenses')).toBe('catalog');
    expect(areaDeRota(index, 'flows/papeis')).toBe('flows');
    expect(areaDeRota(index, 'search')).toBeUndefined();
    expect(areaDeRota(index, '')).toBeUndefined();
    expect(areaDeRota(index, 'constructor')).toBeUndefined();
  });

  it('follows Requirement 1.3: artefato belongs to Catalogo while its route stays under flows/', () => {
    const artefato = index.ofTipo('artefato')[0];
    expect(artefato.route.startsWith('flows/artefatos/')).toBe(true);
    expect(areaDePagina(artefato)).toBe('catalog');
    expect(areaDeRota(index, artefato.route)).toBe('catalog');
    expect(areaDeRota(index, 'flows/artefatos')).toBe('catalog');
    for (const tipo of ['demanda', 'raia', 'tarefa', 'decisao', 'papel', 'rito']) expect(areaDePagina({ tipo })).toBe('flows');
    for (const tipo of ['jornada', 'competencia', 'certificacao']) expect(areaDePagina({ tipo })).toBe('journeys');
    for (const tipo of ['guia-pratico', 'stack', 'ferramenta', 'artefato', 'tipo-de-artefato', 'variavel']) expect(areaDePagina({ tipo })).toBe('catalog');
  });

  it('places every page in exactly one group of its Area, so group totals add up (Requirement 1.4)', () => {
    for (const p of index.pages) expect(AREA_GRUPOS[areaDePagina(p)], p.route).toContain(grupoDePagina(p));
    let all = 0;
    for (const area of AREAS) {
      const groups = areaGroups(ctxOf('pt-BR'), area);
      const expected = index.pages.filter((p) => areaDePagina(p) === area).length;
      expect(groups.reduce((n, g) => n + g.total, 0)).toBe(expected);
      for (const g of groups) expect(g.rows.reduce((n, r) => n + r.count, 0)).toBe(g.total);
      all += expected;
    }
    expect(all).toBe(index.pages.length);
  });

  it('renders each Area home with group totals and links to canonical pages, in both locales', () => {
    const routes = new Set([...siteRoutes(index).map((r) => r.slug), 'datacenter']); // the data center has a page of its own
    for (const locale of ['pt-BR', 'en'] as const) {
      const ctx = ctxOf(locale);
      for (const area of AREAS) {
        const html = String(renderArea(ctx, area, { inline: area !== 'journeys' }));
        for (const g of areaGroups(ctx, area).filter((x) => x.total > 0)) expect(html).toContain(`data-group="${g.id}" data-total="${g.total}"`);
        for (const m of html.matchAll(/href="\/[^/]+\/([^"]*?)\/"/g)) expect(routes.has(m[1]), `${locale} ${area} links to ${m[1]}`).toBe(true);
      }
    }
    const catalog = String(renderArea(ctxOf('pt-BR'), 'catalog'));
    expect(catalog).toContain('data-island="catalog"');
    expect(catalog).toMatch(/data-island="catalog"[^>]*\bhidden\b[^>]*><\/div>/);
    expect(String(renderArea(ctxOf('pt-BR'), 'flows'))).not.toContain('data-island="catalog"');
  });
});

describe('Fluxos home (task 8.5: Demandas grouped and totaled in the site standard)', () => {
  it('lists the fourteen Demandas in the guide order (`ordem_das_demandas`) with the shared-lane library last', () => {
    const ordem = (index.byId.get('comum')!.entity.data.ordem_das_demandas as string[]).map((id) => index.byId.get(id)!.nome);
    expect(ordem).toHaveLength(20);
    const pages = areaGroups(ctxOf('pt-BR'), 'flows').find((g) => g.id === 'demands')!.rows[0].pages;
    const ordered = ordemDasDemandas(ctxOf('pt-BR'), pages);
    expect(ordered.map((p) => p.id)).toEqual([...(index.byId.get('comum')!.entity.data.ordem_das_demandas as string[]), 'comum']);
    for (const locale of ['pt-BR', 'en'] as const) {
      const demands = grupo(String(renderArea(ctxOf(locale), 'flows')), 'demands');
      const nomes = [...demands.matchAll(/<a href="[^"]+">([^<]+)<\/a>/g)].map((m) => m[1]);
      expect(nomes).toEqual([...ordem, index.byId.get('comum')!.nome]);
    }
  });

  it('shows the lane and node totals of each Demanda, in both locales', () => {
    const feature = index.byId.get('feature')!;
    const raias = (feature.entity.data.raias as unknown[]).length;
    const nos = (feature.entity.data.decisoes as unknown[]).length;
    expect(String(cartaoDeDemanda(ctxOf('pt-BR'), feature))).toContain(`Raias: ${raias} · Nós: ${nos}`);
    expect(String(cartaoDeDemanda(ctxOf('pt-BR'), feature))).toContain('href="/pt-BR/flows/feature/"');
    expect(String(cartaoDeDemanda(ctxOf('en'), feature))).toContain(`Lanes: ${raias} · Nodes: ${nos}`);
  });

  it('marks the library entry once `fluxos.demanda.biblioteca` exists, and degrades to the counts only when the key is absent', () => {
    const base = ctxOf('pt-BR');
    const comum = index.byId.get('comum')!;
    // Degraded state (key absent from the i18n files): the card renders the counts only.
    const tSem = Object.assign((key: string, vars?: Record<string, string | number>) => (key === 'fluxos.demanda.biblioteca' ? key : base.t(key, vars)), {
      has: (key: string) => key !== 'fluxos.demanda.biblioteca' && base.t.has(key),
    });
    const degradado = String(cartaoDeDemanda({ ...base, t: tSem } as unknown as Ctx, comum));
    expect(degradado).toContain('href="/pt-BR/flows/comum/"');
    expect((degradado.match(/class="muted"/g) ?? []).length).toBe(1);
    // With the key present (both locales), the card carries the marker.
    const marcado = 'Biblioteca de raias comuns às demandas';
    const tCom = Object.assign((key: string, vars?: Record<string, string | number>) => (key === 'fluxos.demanda.biblioteca' ? marcado : base.t(key, vars)), {
      has: (key: string) => key === 'fluxos.demanda.biblioteca' || base.t.has(key),
    });
    const com = String(cartaoDeDemanda({ ...base, t: tCom } as unknown as Ctx, comum));
    expect(com).toContain(marcado);
    expect((com.match(/class="muted"/g) ?? []).length).toBe(2);
    // The real i18n files carry the key today, so the real card renders the marker too.
    expect((String(cartaoDeDemanda(base, comum)).match(/class="muted"/g) ?? []).length).toBe(2);
  });

  it('collapses a group whose single row has no listing page: no empty cards list, no duplicated heading', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = String(renderArea(ctxOf(locale), 'flows'));
      expect(html).not.toContain('<ul class="cards"></ul>');
      expect(grupo(html, 'demands')).not.toContain('<h3>');
      // The shared mechanics also hold for the maps group of Catalogo (hubs have no listing page of their own).
      expect(String(renderArea(ctxOf(locale), 'catalog'))).not.toContain('<ul class="cards"></ul>');
    }
    // Groups with listing rows keep them: the section pages of the previous build stay the entry points.
    const structure = grupo(String(renderArea(ctxOf('pt-BR'), 'flows')), 'structure');
    for (const dir of ['flows/decisoes', 'flows/raias', 'flows/tarefas']) expect(structure).toContain(`href="/pt-BR/${dir}/"`);
    const people = grupo(String(renderArea(ctxOf('pt-BR'), 'flows')), 'people');
    for (const dir of ['flows/papeis', 'flows/ritos']) expect(people).toContain(`href="/pt-BR/${dir}/"`);
  });
});
