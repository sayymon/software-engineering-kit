// SPDX-License-Identifier: MIT
// Report and criteria of the highlights (spec recomendacao-e-selos, tasks 2.1 and 2.2).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { NIVEIS_DE_DESTAQUE, type Destaque } from '@lib/catalog/schema/destaques';
import { Criterio, Criterios } from '@lib/catalog/schema/recomendacao';
import { medirDestaques, usosPorCategoria } from '../../tools/relatorio-destaques/medir';

const d = (categoria: string, nivel: Destaque['nivel'], criterio = 'não verificado'): Destaque => ({ categoria, nivel, criterio });

describe('relatorio:destaques', () => {
  it('counts by target, level and owner, and orders the categories by use in the flows', () => {
    const m = medirDestaques(
      [
        { onde: 'a', tipo: 'ferramenta', lista: [d('pouco_usada', 'essencial'), d('muito_usada', 'essencial', 'preço lido')] },
        { onde: 'b', tipo: 'linha de tabela', lista: [d('muito_usada', 'custo-beneficio'), { casoDeUso: 'uc', nivel: 'essencial', criterio: 'não verificado' }] },
      ],
      new Map([['muito_usada', 7]]),
    );
    expect([m.total, m.semCriterio]).toEqual([4, 3]);
    expect(m.porAlvo).toEqual({ categoria: { total: 3, semCriterio: 2 }, 'caso de uso': { total: 1, semCriterio: 1 } });
    expect(m.porDono.ferramenta).toEqual({ total: 2, semCriterio: 1 });
    expect(m.categorias.map((c) => [c.id, c.usos, c.faixasVazias])).toEqual([
      ['muito_usada', 7, ['custo-beneficio']],
      ['pouco_usada', 0, ['essencial']],
    ]);
  });

  it('counts a step once per category of the catalog, subtasks included', () => {
    const usos = usosPorCategoria({
      categorias_ferramenta: [
        { id: 'cf_a', categoria_catalogo: 'x' },
        { id: 'cf_b', categoria_catalogo: 'x' },
        { id: 'cf_c' },
      ],
      decisoes: [{ categorias_ferramenta: ['cf_a', 'cf_b', 'cf_c'], subtarefas: [{ categorias_ferramenta: ['cf_a'] }] }],
    });
    expect([...usos]).toEqual([['x', 2]]);
  });
});

describe('criteria', () => {
  const { criterios } = Criterios.parse(parse(readFileSync('content/data/recomendacao/criterios.yaml', 'utf8')));
  it('cover every level for tools, and a model is never essential', () => {
    for (const nivel of NIVEIS_DE_DESTAQUE) expect(criterios.some((c) => c.nivel === nivel && c.tipos.includes('ferramenta'))).toBe(true);
    expect(criterios.some((c) => c.nivel === 'essencial' && c.tipos.includes('modelo'))).toBe(false);
  });
  it('a claim of quality without independent evidence is refused', () => {
    const semProva = { ...criterios.find((c) => c.nivel === 'qualidade-maxima')!, evidencias_minimas: [{ tipo: 'documentacao-oficial', quantidade: 1, independente: false }] };
    expect(Criterio.safeParse(semProva).success).toBe(false);
  });
});
