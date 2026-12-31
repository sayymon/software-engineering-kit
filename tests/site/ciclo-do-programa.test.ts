// SPDX-License-Identifier: MIT
// Program cycle on the page of ritos (spec lacunas-por-papel, area of scale, E1).
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent, type Page, SiteIndex } from '@lib/kit';
import { makeT } from '../../site/src/common/i18n';
import type { Ctx } from '../../site/src/common/render/util';
import { cicloDeRitos, cicloDoPrograma } from '../../site/src/flows/render/ritos';

const root = fileURLToPath(new URL('../../', import.meta.url));
const index = new SiteIndex('pt-BR', loadContent(`${root}content`, 'pt-BR').entities);
const ctx = { locale: 'pt-BR', base: '', t: makeT('pt-BR'), index, href: (r: string) => `/pt-BR/${r}/` } as unknown as Ctx;
const rito = (id: string, ordem: number, seguinte?: string): Page => ({ id, entity: { data: { ordem, seguinte } } }) as unknown as Page;

describe('cicloDeRitos', () => {
  it('follows `seguinte` and stops when the loop closes', () => {
    expect(cicloDeRitos([rito('c', 3, 'a'), rito('a', 1, 'b'), rito('b', 2, 'c')]).map((r) => r.id)).toEqual(['a', 'b', 'c']);
  });
  it('is empty with no ritos', () => {
    expect(cicloDeRitos([])).toEqual([]);
  });
});

describe('cicloDoPrograma', () => {
  const html = String(cicloDoPrograma(ctx));
  it('shows the seven ritos in order', () => {
    const ordem = [...html.matchAll(/<th scope="row"><a href="[^"]*\/(rito_[a-z_]+)\//g)].map((m) => m[1]);
    expect(ordem).toEqual([
      'rito_pre_pi',
      'rito_pi_planning',
      'rito_iteracoes_time',
      'rito_art_sync',
      'rito_solution_demo',
      'rito_inspect_adapt',
      'rito_pi_retro',
    ]);
  });
  it('declares the border with the demands by artifact', () => {
    const depoisDe = (t: string): string => html.split(t)[1]!.split('</p>')[0]!;
    expect(depoisDe('Vem de fora do ciclo')).toContain('/metricas_de_fluxo/');
    expect(depoisDe('Vai para as demandas dos times')).toContain('/objetivos_do_pi/');
  });
});
