// SPDX-License-Identifier: MIT
// spec hierarquia-de-demandas, P4: the demand page shows "Orquestra" and "Pode fazer parte de" as links, and the selector groups
// the demands into "Demandas" and "Projeto e programa".
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent, SiteIndex } from '@lib/kit';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { hierarquiaDoGuia } from '@lib/flows/hierarquia';
import { renderDemand, seletorDeDemanda } from '../../site/src/flows/render/flow';
import type { Ctx } from '../../site/src/common/render/util';
import { makeT } from '../../site/src/common/i18n';

const root = fileURLToPath(new URL('../../', import.meta.url));
const index = new SiteIndex('pt-BR', loadContent(`${root}content`, 'pt-BR').entities);
const doc = loadGuideDoc(guideDir(`${root}content`));
const ctx = { locale: 'pt-BR', base: '/', index, doc: () => doc, t: makeT('pt-BR'), href: (r: string) => `/pt-BR/${r}/` } as unknown as Ctx;
const pagina = (id: string): string => String(renderDemand(ctx, index.byId.get(id)!).html);

describe('hierarchy of demands', () => {
  it('computes children and parents from the orquestra links only', () => {
    const h = hierarquiaDoGuia(doc);
    expect(h.get('projeto')).toMatchObject({ nivel: 'projeto', pais: ['programa'] });
    expect(h.get('programa')).toEqual({ nivel: 'programa', filhas: ['formacao_de_time', 'criacao_de_unidade', 'projeto', 'apresentacao'], pais: [] });
    expect(h.get('projeto')?.filhas).toContain('migracao');
    expect(h.get('feature')).toEqual({ nivel: 'execucao', filhas: [], pais: ['projeto'] });
    expect(h.get('proposta')?.pais).toEqual([]);
  });

  it('the projeto page lists what it orchestrates, each a link', () => {
    const html = pagina('projeto');
    expect(html).toContain('Orquestra:');
    expect(html).toContain('href="/pt-BR/flows/feature/"');
  });

  it('the projeto page shows both chips: what it orchestrates and the programa it can be part of', () => {
    const html = pagina('projeto');
    expect(html).toContain('Pode fazer parte de:');
    expect(html).toContain('href="/pt-BR/flows/programa/"');
  });

  it('a child page says it can be part of a projeto; a demand outside the hierarchy shows no chips', () => {
    expect(pagina('feature')).toContain('Pode fazer parte de:');
    expect(pagina('mentoria')).not.toContain('data-demanda-hierarquia');
  });

  it('the selector groups the demands, projeto in its own group', () => {
    const html = String(seletorDeDemanda(ctx, index.byId.get('feature')!));
    expect(html).toContain('<optgroup label="Demandas">');
    const grupo = html.slice(html.indexOf('<optgroup label="Projeto e programa">'));
    const opcoes = grupo.slice(0, grupo.indexOf('</optgroup>'));
    expect(opcoes).toContain('/pt-BR/flows/projeto/');
    expect(opcoes).toContain('/pt-BR/flows/programa/');
  });
});
