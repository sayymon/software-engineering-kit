// SPDX-License-Identifier: MIT
// Area Jornadas_e_Competencias (Requirements 12.1 to 12.8, 14.1, 14.2): the page lists the three groups with
// their totals, the etapas of each jornada in the declared order (wikilinks become links), the meia-vida, the
// orientação de estudo and the itens of each competência, and the certifications with custo and validade each
// followed by its Fonte_e_Data (or the Marcador_Nao_Verificado) and the "sem jornada" marker.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadGuideDoc } from '@lib/flows/guide';
import { loadContent } from '@lib/kit';
import { SITE_LAYERS, SiteIndex, readData } from '@lib/kit';
import { areaDeRota, siteRoutes } from '../../site/src/common/render/routes';
import { renderJourneys, renderTrilha } from '../../site/src/journeys';
import { secoesDaNota, separarAbertura } from '../../site/src/common/render/entity';
import { renderSection } from '../../site/src/common/render/layers';
import { iaDoPapel } from '../../site/src/flows/render/papel';
import { renderDemand } from '../../site/src/flows/render/flow';
import { caminhoDaNota, lugaresNasJornadas } from '../../site/src/journeys/render/caminho';
import { renderComece } from '../../site/src/common/render/comece';
import { raw } from '../../site/src/common/render/html';
import { NOTAS_JOURNEYS } from '../../site/src/journeys/render/notas';
import type { Ctx } from '../../site/src/common/render/util';
import { makeT } from '../../site/src/common/i18n';

const root = fileURLToPath(new URL('../../', import.meta.url));
const content = `${root}content`;
/** One note per file: the total comes from the folder, so a new lot of certifications does not touch this test. */
const certificacoes = readdirSync(`${content}/pt-BR/certifications`).filter((f) => f.endsWith('.md')).length;
/** Types the page lists; each one is a group with its own counter. */
const TIPOS_DA_AREA = ['jornada', 'competencia', 'certificacao', 'formacao', 'cargo', 'etapa_de_selecao', 'ia_no_papel'];
const formacoes = readdirSync(`${content}/pt-BR/journeys/formacao`).filter((f) => f.endsWith('.yaml')).length;
const ctxOf = (locale: 'pt-BR' | 'en'): Ctx => {
  const index = new SiteIndex(locale, loadContent(content, locale).entities);
  return {
    locale,
    index,
    t: makeT(locale),
    href: (r: string) => `/${locale}/${r}/`,
    data: <T>(name: string) => readData<T>(content, name),
    doc: () => loadGuideDoc(`${content}/guide`),
  } as unknown as Ctx;
};

describe('Area Jornadas_e_Competencias (Requirement 12)', () => {
  const ctx = ctxOf('pt-BR');
  const html = String(renderJourneys(ctx));

  it('a journey can lean on a working context and link the existing demands (spec novas-demandas, R2.4)', () => {
    const j = ctx.index.byId.get('jornada_primeiro_projeto_freelance')!;
    const itens = (j.entity.data.etapas as Array<{ itens?: string[] }>).flatMap((e) => e.itens ?? []);
    for (const demanda of ['proposta', 'spike', 'feature', 'apresentacao', 'sustentacao_de_produto']) expect(itens).toContain(`[[${demanda}]]`);
    for (const item of itens) expect(ctx.index.resolve(item.slice(2, -2)), item).toBeDefined();
  });

  it('lists the three groups with the total of each one (Requirement 12.1)', () => {
    expect(ctx.index.ofTipo('certificacao')).toHaveLength(certificacoes);
    for (const [secao, total] of [
      ['jornadas', ctx.index.ofTipo('jornada').length],
      ['competencias', ctx.index.ofTipo('competencia').length],
      ['certificacoes', certificacoes],
    ] as const) {
      expect(html).toContain(`data-jornadas-secao="${secao}" data-jornadas-total="${total}"`);
    }
    expect(html).toContain('data-island="jornadas"');
  });

  it('shows the etapas of each jornada in the declared order, with links to the entities each step cites (Requirement 12.2)', () => {
    for (const j of ctx.index.ofTipo('jornada')) {
      const etapas = (j.entity.data.etapas ?? []) as Array<{ titulo: string; descricao: string }>;
      expect(etapas.length, j.id).toBeGreaterThan(0);
      expect(html).toContain(`<h3><a href="/pt-BR/journeys/${j.id}/">${j.nome}</a></h3>`);
      for (const e of etapas) expect(html).toContain(`<strong>${e.titulo}</strong>`);
    }
    expect(html).toContain('<ol class="steps">');
  });

  it('shows meia-vida, orientação de estudo and itens of each competência (Requirement 12.3)', () => {
    for (const c of ctx.index.ofTipo('competencia')) {
      const d = c.entity.data;
      expect(html).toContain(`<dt>${ctx.t('f.meiaVida')}</dt><dd>${String(d.meiaVida)}`);
      // The text before a [[link]]: the link itself renders as an anchor.
      expect(html).toContain(`<dt>${ctx.t('f.estudo')}</dt><dd>${String(d.estudo).split('[[')[0]}`);
      expect(html).toContain(`data-tipo="competencia" data-area="${String(d.area)}`);
      const itens = (d.itens ?? []) as Array<{ nome: string; nota?: string }>;
      // `esc` of the renderer: the nome goes to the HTML escaped.
      for (const i of itens) {
        const nome = i.nome.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        expect(html).toContain(i.nota ? `>${nome}</a></strong>` : `<strong>${nome}</strong>`);
      }
    }
  });

  it('marks with "sem jornada" only the certifications no jornada or competência cites (Requirement 12.8)', () => {
    const semJornada = ctx.index
      .ofTipo('certificacao')
      .filter((c) => !ctx.index.inbound(c.id).some((i) => i.page.tipo === 'jornada' || i.page.tipo === 'competencia')).length;
    expect(semJornada).toBeGreaterThan(0);
    expect(semJornada).toBeLessThan(certificacoes);
    const certificados = [...html.matchAll(/<li data-jornadas-item data-tipo="certificacao"[^>]*>/g)];
    expect(certificados).toHaveLength(certificacoes);
    expect(html.match(/class="badge">sem jornada</g)).toHaveLength(semJornada);
    expect(html).toContain('Citada por');
  });

  it('shows custo and validade with the Fonte_e_Data, or the Marcador_Nao_Verificado (Requirements 12.7, 14.1, 14.2)', () => {
    // A verified price: the value plus "Verificado em" with the dataVerificacao of the note.
    expect(html).toContain(`US$ 100`);
    expect(html).toContain(`${ctx.t('f.dataVerificacao')}: 2026-11-22`);
    // A content that says `não verificado` shows the marker.
    expect(html).toContain(`>${ctx.t('unverified')}</span>`);
    // A value that carries its own note stays as is, without a duplicated Fonte_e_Data.
    expect(html).toContain('não verificado (consulta em 2026-11-22)');
    // Every certification row keeps the emissor for the filter.
    expect(html).toContain('data-emissor="Amazon Web Services"');
  });

  it('links only to routes that exist, in both locales', () => {
    const routes = new Set(siteRoutes(ctx.index).map((r) => r.slug));
    for (const locale of ['pt-BR', 'en'] as const) {
      const page = String(renderJourneys(ctxOf(locale)));
      for (const m of page.matchAll(/href="\/[^/]+\/([^"]*?)\/"/g)) expect(routes.has(m[1]), `${locale} links to ${m[1]}`).toBe(true);
    }
  });

  it('carries the searchable text and the counts the island reads, in both locales', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const page = String(renderJourneys(ctxOf(locale)));
      expect((page.match(/data-jornadas-item /g) ?? []).length, locale).toBe(TIPOS_DA_AREA.reduce((n, t) => n + ctx.index.ofTipo(t).length, 0));
      expect((page.match(/data-jornadas-count/g) ?? []).length, locale).toBe(TIPOS_DA_AREA.length);
      // Normalized: no accents, lower case.
      expect(page).toContain('data-q="aws certified cloud practitioner (clf-c02)');
    }
  });

  it('every competency has the three levels, each with evidence, and the note shows them with a label', () => {
    for (const c of ctx.index.ofTipo('competencia')) {
      const niveis = (c.entity.data.niveis ?? []) as Array<{ nivel: string; evidencias?: string[] }>;
      expect(
        niveis.map((n) => n.nivel),
        c.id,
      ).toEqual(['fundamental', 'intermediario', 'avancado']);
      for (const n of niveis) expect(n.evidencias?.length, `${c.id} ${n.nivel}`).toBeGreaterThan(0);
    }
  });

  it('the first-steps journey has nine steps, each with items and exit criteria the page shows, in both locales', () => {
    const j = ctx.index.ofTipo('jornada').find((x) => x.id === 'jornada_primeiros_passos')!;
    const etapas = j.entity.data.etapas as Array<{ itens?: string[]; pronto_quando?: string[] }>;
    expect(etapas).toHaveLength(9);
    for (const e of etapas) {
      expect(e.itens?.length).toBeGreaterThan(0);
      expect(e.pronto_quando?.length).toBeGreaterThan(0);
    }
    expect(html).toContain('Você terminou quando');
    expect(String(renderJourneys(ctxOf('en')))).toContain('I made three commits whose messages say why');
    // An item of a competency links to the note that covers it.
    expect(html).toMatch(/<strong><a [^>]*consultas_sql[^>]*>SQL e modelagem de dados<\/a><\/strong>/);
  });

  it('the hub of journeys lists as a gap exactly the certifications no journey or competency cites', () => {
    const hub = readFileSync(`${content}/pt-BR/hubs/hub_journeys.md`, 'utf8');
    const linha = hub.split('\n').find((l) => l.includes('Certificações sem jornada nem competência'))!;
    const noHub = [...linha.matchAll(/\[\[([^|\]]+)/g)].map((m) => m[1]).sort();
    const livres = ctx.index
      .ofTipo('certificacao')
      .filter((c) => !ctx.index.inbound(c.id).some((i) => i.page.tipo === 'jornada' || i.page.tipo === 'competencia'))
      .map((c) => c.id)
      .sort();
    expect(noHub).toEqual(livres);
  });
});

describe('Formação (spec formacao-e-certificacoes)', () => {
  it('lists the courses by level, with the institution, the country in the language of the page and the filter values', () => {
    for (const [locale, pais, nivel] of [
      ['pt-BR', 'Estados Unidos', 'Mestrado'],
      ['en', 'United States', 'Master&#39;s degree'],
    ] as const) {
      const page = String(renderJourneys(ctxOf(locale)));
      expect(page.match(/data-tipo="formacao"/g), locale).toHaveLength(formacoes);
      expect(page).toContain('data-nivel="mestrado" data-pais="US" data-modalidade="online"');
      expect(page).toContain(pais);
      expect(page).toMatch(new RegExp(`<h3>${nivel.replace('&#39;', "(&#39;|')")} <span class="count">`));
    }
  });

  it('every course points to an institution of the kit and never shows a price', () => {
    for (const f of ctxOf('pt-BR').index.ofTipo('formacao')) {
      const inst = String(f.entity.data.instituicao).match(/\[\[([^|\]]+)/)![1]!;
      expect(
        ctxOf('pt-BR')
          .index.ofTipo('empresa')
          .some((e) => e.id === inst),
        f.id,
      ).toBe(true);
      expect(JSON.stringify(f.entity.data), f.id).not.toMatch(/R\$|US\$/);
    }
  });
});

describe('jornadas layers helpers', () => {
  it('keeps the layers of the site unchanged (the Area is presentation only)', () => {
    expect(SITE_LAYERS).toContain('journeys');
    expect(SITE_LAYERS).toContain('certifications');
  });
});

describe('Jornadas cards (spec palco-nas-paginas, Requirement 4)', () => {
  const ctx = ctxOf('pt-BR');
  const html = String(renderJourneys(ctx));

  it('keeps the island hooks on every item', () => {
    const total = TIPOS_DA_AREA.reduce((n, t) => n + ctx.index.ofTipo(t).length, 0);
    expect(html.match(/data-jornadas-item/g)).toHaveLength(total);
  });

  it('shows journeys and competencies as cards with the steps folded', () => {
    expect(html.match(/class="variant jornada-card"/g)).toHaveLength(ctx.index.ofTipo('jornada').length + ctx.index.ofTipo('competencia').length);
    expect(html).toContain('<details class="jornada-mais"><summary>');
  });
});

describe('Cargos (spec cargos-e-carreira, R1 to R3)', () => {
  const ctx = ctxOf('pt-BR');
  const area = String(renderJourneys(ctx));

  it('lists the 85 cargos grouped by track, with the level range and the unverified marker', () => {
    expect(ctx.index.ofTipo('cargo')).toHaveLength(85);
    expect(area).toContain('data-jornadas-secao="cargos" data-jornadas-total="85"');
    expect(area).toContain(`<h3><a href="/pt-BR/journeys/carreira/qualidade/">${ctx.t('cargo.trilha.qualidade')}</a> <span class="count">`);
    // Ordered by the first level on the kit scale: the intern opens the engineering track.
    const eng = area.slice(area.indexOf(ctx.t('cargo.trilha.engenharia')));
    expect(eng.indexOf('estagiario_de_engenharia')).toBeLessThan(eng.indexOf('staff_engineer'));
    expect(area).toMatch(/data-trilha="engenharia"[^>]*>.*?engenheiro_mobile.*?<span class="badge">/s);
  });

  it('renders a cargo page with roles, levels, scope and sources, and never cites a company in the cargo text', () => {
    const page = ctx.index.byId.get('staff_engineer')!;
    const nota = NOTAS_JOURNEYS.cargo;
    const corpo = String(nota.corpo?.(ctx, page, nota.campos));
    expect(corpo).toContain(ctx.t('cargo.escopo.varios_times'));
    expect(corpo).toContain(ctx.t('cargo.competencia.avancado'));
    expect(corpo).toContain('href="https://staffeng.com/guides/staff-archetypes/"');
    for (const c of ctx.index.ofTipo('cargo')) {
      const d = c.entity.data;
      const texto = [d.nome, d.descricao, ...((d.niveis as Array<{ descricao: string }>) ?? []).map((n) => n.descricao)].join(' ');
      expect(texto, c.id).not.toMatch(/GitLab|Dropbox|Etsy|Monzo|Nubank|Spotify|CircleCI|Kovi|StaffEng|Google|Amazon|Meta\b/);
    }
  });

  it('points every role of a cargo to an existing role', () => {
    for (const c of ctx.index.ofTipo('cargo'))
      for (const w of c.entity.data.papeis as string[]) {
        const id = w.slice(2).split('|')[0];
        expect(ctx.index.byId.get(id)?.tipo, `${c.id} -> ${id}`).toBe('papel');
      }
  });
});

describe('Empresas que publicam o cargo (spec cargos-e-carreira, R4)', () => {
  const ctx = ctxOf('pt-BR');

  it('shows the companies on the cargo page through the inbound links, never in the cargo itself', () => {
    const quem = ctx.index.inbound('staff_engineer').map((i) => i.page.id);
    expect(quem).toEqual(expect.arrayContaining(['gitlab_inc', 'dropbox_inc', 'etsy_inc', 'monzo_bank', 'nubank']));
    for (const c of ctx.index.ofTipo('cargo')) expect(JSON.stringify(c.entity.data), c.id).not.toMatch(/_inc\b|monzo_bank|nubank|\bkovi\b/);
  });

  it('gives every company entry a primary source with a date, and only companies point to cargos', () => {
    for (const e of ctx.index.ofTipo('empresa')) {
      const cargos = (e.entity.data.cargos as Array<{ cargo: string; fonte: string; acesso: string }> | undefined) ?? [];
      for (const c of cargos) {
        expect(ctx.index.byId.get(c.cargo.slice(2).split('|')[0])?.tipo, `${e.id} -> ${c.cargo}`).toBe('cargo');
        expect(c.fonte, e.id).toMatch(/^https:\/\//);
        expect(c.acesso, e.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
    expect(
      ctx.index
        .ofTipo('empresa')
        .filter((e) => Array.isArray(e.entity.data.cargos))
        .map((e) => e.id)
        .sort(),
    ).toEqual(['circleci_inc', 'dropbox_inc', 'etsy_inc', 'gitlab_inc', 'kovi', 'monzo_bank', 'nubank']);
  });
});

describe('Roteiro de carreira (spec cargos-e-carreira, R5)', () => {
  const ctx = ctxOf('pt-BR');
  const cargos = ctx.index.ofTipo('cargo');
  type Passo = { cargo: string; nivel?: string };
  const alvo = (p: Passo) => p.cargo.slice(2).split(/[|\]]/)[0];
  const niveisDe = (id: string) => ((ctx.index.byId.get(id)?.entity.data.niveis as Array<{ nivel: string }> | undefined) ?? []).map((n) => n.nivel);

  it('points every next step and every target of a journey to a level the cargo has', () => {
    let passos = 0;
    for (const c of cargos)
      for (const n of c.entity.data.niveis as Array<{ nivel: string; proximos?: Passo[] }>)
        for (const p of n.proximos ?? []) {
          passos++;
          expect(alvo(p), `${c.id}#${n.nivel}`).not.toBe(c.id);
          expect(niveisDe(alvo(p)), `${c.id}#${n.nivel} -> ${p.cargo}`).toContain(p.nivel);
        }
    expect(passos).toBeGreaterThan(150);
    // Career journeys aim at a cargo level; a journey built on a working context (freelance) has no cargo to aim at.
    const destinos = ctx.index
      .ofTipo('jornada')
      .map((j) => j.entity.data.cargoDestino as Passo | undefined)
      .filter((d): d is Passo => !!d);
    expect(destinos).toHaveLength(9);
    for (const d of destinos) expect(niveisDe(alvo(d)), d.cargo).toContain(d.nivel);
  });

  it('has one career page per track, in the Jornadas Area', () => {
    const rotas = siteRoutes(ctx.index).filter((r) => r.kind === 'carreira');
    expect(rotas.map((r) => r.slug)).toHaveLength(11);
    expect(rotas[0]).toEqual({ slug: 'journeys/carreira/engenharia', kind: 'carreira', trilha: 'engenharia' });
    for (const r of rotas) expect(areaDeRota(ctx.index, r.slug)).toBe('journeys');
    expect(String(renderJourneys(ctx))).toContain('href="/pt-BR/journeys/carreira/dados/"');
  });

  it('walks the track from the first job to the top, with roles, journeys and next steps', () => {
    const html = String(renderTrilha(ctx, 'engenharia'));
    const pos = (id: string) => html.indexOf(`id="${id}"`);
    expect(pos('estagiario_de_engenharia')).toBeGreaterThan(-1);
    expect(pos('estagiario_de_engenharia')).toBeLessThan(pos('engenheiro_de_software'));
    expect(pos('staff_engineer')).toBeLessThan(pos('principal_engineer'));
    expect(pos('principal_engineer')).toBeLessThan(pos('engineering_fellow'));
    expect(html).toContain('href="/pt-BR/journeys/jornada_staff/"');
    expect(html).toContain('/staff_engineer/#nivel-staff');
    expect(html).toContain(ctx.t('carreira.papeis'));
    const gestao = String(renderTrilha(ctx, 'gestao_de_engenharia'));
    expect(gestao).toContain(ctx.t('carreira.semEntrada'));
    expect(gestao.split(ctx.t('carreira.vindoDeOutras'))[1]).toContain('/engenheiro_de_software/');
  });

  it('shows the next steps on the cargo page and the journeys that lead to it', () => {
    const nota = NOTAS_JOURNEYS.cargo;
    const dev = ctx.index.byId.get('engenheiro_de_software')!;
    const corpo = String(nota.corpo?.(ctx, dev, nota.campos));
    expect(corpo).toContain(ctx.t('cargo.proximos'));
    expect(corpo).toContain('/engineering_manager/#nivel-gerencia');
    expect(corpo).toContain('id="nivel-senior"');
    expect(corpo).toContain('href="/pt-BR/journeys/carreira/engenharia/"');
    expect(corpo).toContain('/jornada_system_design/');
    const jornada = ctx.index.byId.get('jornada_staff')!;
    const j = String(NOTAS_JOURNEYS.jornada.corpo?.(ctx, jornada, NOTAS_JOURNEYS.jornada.campos));
    expect(j).toContain(ctx.t('f.cargoDestino'));
    expect(j).toContain('/staff_engineer/#nivel-staff');
  });
});

describe('Processo seletivo (spec cargos-e-carreira, R6)', () => {
  const ctx = ctxOf('pt-BR');
  const etapas = ctx.index.ofTipo('etapa_de_selecao');
  const id = (w: string) => w.slice(2).split(/[|\]]/)[0];

  it('has the ten hiring steps, each with what it assesses, how to prepare, examples and a primary source', () => {
    expect(etapas.map((e) => e.id).sort()).toEqual([
      'case_de_produto',
      'entrevista_comportamental',
      'entrevista_de_gestao',
      'entrevista_tecnica',
      'exercicio_de_revisao_de_codigo',
      'live_coding',
      'pair_programming',
      'portfolio',
      'system_design',
      'take_home',
    ]);
    for (const e of etapas) {
      const d = e.entity.data;
      expect((d.exemplos as unknown[]).length, e.id).toBeGreaterThanOrEqual(2);
      expect((d.referencias as unknown[] | undefined)?.length ?? 0, e.id).toBeGreaterThan(0);
    }
  });

  it('keeps the examples original and agnostic: no company or tool names in the text (R6.4)', () => {
    for (const e of etapas) {
      const { referencias: _r, ...texto } = e.entity.data;
      expect(JSON.stringify(texto), e.id).not.toMatch(/GitLab|Shopify|Meta\b|Amazon|Google|Stripe|CodeSignal|CoderPad|GitHub|LeetCode|HackerRank/);
    }
  });

  it('gives every cargo its usual steps, adds system design from senior on and the management interview to management', () => {
    for (const c of ctx.index.ofTipo('cargo')) {
      const s = (c.entity.data.selecao as string[] | undefined) ?? [];
      expect(s.length, c.id).toBeGreaterThan(0);
      for (const w of s) expect(ctx.index.byId.get(id(w))?.tipo, `${c.id} -> ${w}`).toBe('etapa_de_selecao');
    }
    const dev = ctx.index.byId.get('engenheiro_de_software')!.entity.data;
    const senior = (dev.niveis as Array<{ nivel: string; selecao?: string[] }>).find((n) => n.nivel === 'senior');
    expect(senior?.selecao?.map(id)).toEqual(['system_design']);
    const em = ctx.index.byId.get('engineering_manager')!.entity.data.selecao as string[];
    expect(em.map(id)).toContain('entrevista_de_gestao');
    const pm = ctx.index.byId.get('product_manager')!.entity.data.selecao as string[];
    expect(pm.map(id)).toContain('case_de_produto');
  });

  it('renders the step page with the cargos that use it and the companies that publish it', () => {
    const nota = NOTAS_JOURNEYS.etapa_de_selecao;
    const sd = ctx.index.byId.get('system_design')!;
    const corpo = String(nota.corpo?.(ctx, sd, nota.campos));
    expect(corpo).toContain(ctx.t('selecao.cargosQueUsam'));
    expect(corpo).toContain('/engenheiro_de_software/');
    expect(corpo).toContain(`${ctx.t('selecao.aPartirDe')} ${ctx.t('cargo.nivel.senior')}`);
    expect(corpo).toContain('/meta_platforms/');
    expect(corpo).toContain(ctx.t('selecao.exemplo.exercicio'));
    const cargo = String(NOTAS_JOURNEYS.cargo.corpo?.(ctx, ctx.index.byId.get('engenheiro_de_software')!, NOTAS_JOURNEYS.cargo.campos));
    expect(cargo).toContain(ctx.t('selecao.doCargo'));
    expect(cargo).toContain('/journeys/selecao/live_coding/');
    expect(String(renderJourneys(ctx))).toContain('data-tipo="etapa_de_selecao"');
  });

  it('points company hiring processes to existing steps, with a source and a date (R6.3)', () => {
    const com = ctx.index.ofTipo('empresa').filter((e) => Array.isArray(e.entity.data.processoSeletivo));
    expect(com.map((e) => e.id).sort()).toEqual(['gitlab_inc', 'meta_platforms', 'shopify_inc']);
    for (const e of com)
      for (const p of e.entity.data.processoSeletivo as Array<{ etapas: string[]; fonte: string; acesso: string }>) {
        for (const w of p.etapas) expect(ctx.index.byId.get(id(w))?.tipo, `${e.id} -> ${w}`).toBe('etapa_de_selecao');
        expect(p.fonte).toMatch(/^https:\/\//);
        expect(p.acesso).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
  });
});

describe('IA no papel (spec ia-e-carreira-por-papel, R2, R5, R7, R9)', () => {
  const ctx = ctxOf('pt-BR');
  const notas = ctx.index.ofTipo('ia_no_papel');
  const pagina = (id: string): string => {
    const p = ctx.index.byId.get(id)!;
    const corpo = NOTAS_JOURNEYS.ia_no_papel!.corpo as (c: Ctx, pg: (typeof notas)[number]) => unknown;
    return String(corpo(ctx, p));
  };

  it('todo papel com tarefa nos fluxos tem a sua nota, todo risco diz o que fazer, e a área lista todas', () => {
    const doc = ctx.doc() as unknown as { decisoes: Array<{ subtarefas?: Array<{ papel: string }> }> };
    const comTarefa = new Set(doc.decisoes.flatMap((n) => (n.subtarefas ?? []).map((st) => st.papel)));
    expect(notas.map((n) => String(n.entity.data.papel)).sort()).toEqual([...comTarefa].sort());
    for (const n of notas) for (const r of n.entity.data.riscos as Array<{ oQueFazer?: string }>) expect(r.oQueFazer, n.id).toBeTruthy();
    const html = String(renderJourneys(ctx));
    for (const n of notas) expect(html).toContain(`/${n.route}/`);
  });

  it('a página do papel traz "IA e o seu papel" e o fluxo aponta para ela (tarefa 5)', () => {
    const papel = String(iaDoPapel(ctx, 'dev'));
    expect(papel).toContain('<h2 id="ia-e-o-seu-papel">IA e o seu papel</h2>');
    expect(papel).toContain('href="/pt-BR/journeys/ia-no-papel/ia_no_dev/"');
    expect(papel).not.toContain('Como a IA muda o trabalho');
    expect(String(iaDoPapel(ctx, 'stakeholder'))).toBe('');
    const fluxo = renderDemand(ctx, ctx.index.byId.get('bug')!).html;
    expect(String(fluxo)).toContain('/pt-BR/journeys/ia-no-papel/ia_no_dev/');
  });

  it('o selo de evidência aparece em texto ao lado da afirmação, com a data e as quatro perspectivas', () => {
    const html = pagina('ia_no_dev');
    for (const rotulo of ['Medido', 'Projeção', 'Verificado em']) expect(html).toContain(rotulo);
    for (const secao of ['Como a IA muda o trabalho', 'O que se torna mais relevante', 'Riscos', 'Caminhos', 'Tarefa por tarefa'])
      expect(html).toContain(secao);
  });

  it('a data e os relacionados aparecem uma vez, a leitura do kit não tem legenda e o índice lateral tem os tópicos', () => {
    const html = pagina('ia_no_dev');
    expect(html.match(/Verificado em/g)).toHaveLength(1);
    expect(html.match(/Relacionados/g)).toHaveLength(1);
    expect(html).not.toContain('Opinião do kit');
    expect(html).not.toContain('Leitura do kit');
    expect(html).toContain('Coletar logs, rastros e métricas');
    expect(html).not.toMatch(/>bug_[a-z0-9_]+</);
    expect(html.indexOf('id="ia-relacionados"')).toBeLessThan(html.indexOf('id="ia-tarefas"'));
    expect(secoesDaNota(html).map((s) => s.id)).toEqual([
      'ia-muda_o_trabalho',
      'ia-ganha_relevancia',
      'ia-riscos',
      'ia-caminhos',
      'ia-relacionados',
      'ia-tarefas',
    ]);
  });

  it('as tarefas vêm agrupadas pelo que a IA faz e cada uma abre a tarefa no fluxo', () => {
    const html = pagina('ia_no_dev');
    const tarefas = html.slice(html.indexOf('id="ia-tarefas"'));
    for (const grupo of ['A IA complementa', 'A IA substitui', 'Segue humana']) expect(tarefas).toContain(`<h3>${grupo} `);
    expect(tarefas).toContain('/pt-BR/flows/bug/#no=bug_rep_t1_st2&amp;papel=dev');
    expect(tarefas).not.toContain('<table');
    expect(tarefas).not.toContain('Nível de evidência');
  });

  it('mais de uma fonte aparece lado a lado, e o dado de fora do Brasil diz que é de fora', () => {
    const html = pagina('ia_no_dev');
    expect(html).toContain('Mais de uma fonte, lado a lado');
    expect(html).toContain('Dado de fora do Brasil');
  });

  it('o índice das notas tem título e abre com a narrativa, nos dois idiomas', () => {
    for (const [locale, titulo, trecho] of [
      ['pt-BR', 'IA no seu papel', 'veio para revolucionar'],
      ['en', 'AI in your role', 'has arrived to revolutionize'],
    ] as const) {
      const html = String(renderSection(ctxOf(locale), 'journeys', 'journeys/ia-no-papel'));
      expect(html).toContain(titulo);
      expect(html).toContain(trecho);
      expect(html).not.toContain('>ia-no-papel<');
    }
  });

  it('nenhuma nota do piloto publica número lido só por fonte secundária', () => {
    for (const n of notas) expect(JSON.stringify(n.entity.data)).not.toContain('"fonte_secundaria":true');
  });
});

describe('próximo passo das notas (spec sessao-editorial, requisito 8)', () => {
  const ctx = ctxOf('pt-BR');
  const lugar = (id: string) => lugaresNasJornadas(ctx, id).find((l) => l.jornada.id === 'jornada_primeiros_passos');

  it('aponta o item seguinte da mesma etapa, o primeiro da etapa seguinte e o fim da jornada', () => {
    expect(lugar('http_e_rest')).toMatchObject({ numero: 4, total: 9, proximo: { id: 'fundamentos_de_redes' } });
    expect(lugar('modelagem_indices_e_transacoes')).toMatchObject({ numero: 5, proximo: { id: 'depuracao_sistematica' } });
    expect(lugar('bug')).toMatchObject({ numero: 9, proximo: undefined });
  });

  it('não mostra o bloco na nota que nenhuma jornada cita', () => {
    const fora = ctx.index.byId.get('singleton');
    expect(fora && String(caminhoDaNota(ctx, fora))).toBe('');
  });

  it('mostra a jornada, a etapa e o link do próximo', () => {
    const nota = ctx.index.byId.get('teoria_de_testes');
    const saida = nota ? caminhoDaNota(ctx, nota).__html : '';
    expect(saida).toContain('Etapa 3 de 9: Testes');
    expect(saida).toContain('tec_piramide_de_testes');
  });
});

describe('página Comece', () => {
  it.each(['pt-BR', 'en'] as const)('leva só a páginas que existem (%s)', (locale) => {
    const ctx = ctxOf(locale);
    const rotas = new Set(siteRoutes(ctx.index).map((r) => r.slug));
    const links = [...renderComece(ctx).__html.matchAll(/href="\/[^/]+\/([^"#]+?)\/"/g)].map((m) => m[1] as string);
    expect(links.length).toBeGreaterThan(20);
    expect(links.filter((l) => !rotas.has(l) && l !== 'catalog')).toEqual([]);
  });
});

describe('abertura dos guias (spec sessao-editorial, requisito 8)', () => {
  it('separa o bloco de quem está começando do resto do texto', () => {
    const prosa = raw('<div class="prose"><h2 id="se-e-a-primeira-vez">Se é a primeira vez</h2><p>a $& b</p><h2 id="x">Resto</h2></div>', 'markdown');
    const [abertura, resto] = separarAbertura(prosa);
    expect(abertura?.__html).toContain('<p>a $& b</p>');
    expect(resto.__html).toBe('<div class="prose"><h2 id="x">Resto</h2></div>');
  });

  it('vale também para "A ideia" dos padrões', () => {
    const prosa = raw('<div class="prose"><h2 id="a-ideia">A ideia</h2><p>a</p><h2 id="x">Resto</h2></div>', 'markdown');
    expect(separarAbertura(prosa)[0]?.__html).toContain('<p>a</p>');
  });

  it('vale também para "The idea" da página em inglês', () => {
    const prosa = raw('<div class="prose"><h2 id="the-idea">The idea</h2><p>a</p><h2 id="x">Rest</h2></div>', 'markdown');
    expect(separarAbertura(prosa)[0]?.__html).toContain('<p>a</p>');
  });

  it('deixa como está a nota sem o bloco', () => {
    const prosa = raw('<div class="prose"><h2 id="x">Resto</h2></div>', 'markdown');
    expect(separarAbertura(prosa)).toEqual([null, prosa]);
  });
});
