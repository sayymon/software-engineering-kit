// SPDX-License-Identifier: MIT
// Roles derived from the flows (spec experiencia-por-papel, Requirement 6), over a small guide.
import { describe, expect, it } from 'vitest';
import { papeisDasCategorias, passosPorCategoria } from '@lib/catalog/papeis-derivados';
import { citacoesDoGuia } from '@lib/flows';

const guia = {
  demandas: [{ id: 'bug' }, { id: 'comuns', biblioteca: true }],
  raias: [
    { id: 'r1', demanda: 'bug' },
    { id: 'rc', demanda: 'comuns' },
  ],
  categorias_ferramenta: [{ id: 'cf_testes', categoria_catalogo: 'testes' }, { id: 'cf_logs', categoria_catalogo: 'logs' }, { id: 'cf_solta' }],
  decisoes: [
    {
      id: 't1',
      raia: 'r1',
      rotulo: 'Reproduzir',
      papel: 'qa',
      consultado: ['pm'],
      categorias_ferramenta: ['cf_testes'],
      subtarefas: [
        { id: 't1_a', papel: 'dev', apoio: ['sre'], categorias_ferramenta: ['cf_logs', 'cf_solta'] },
        { id: 't1_b', papel: 'qa', informado: ['suporte'], categorias_ferramenta: ['cf_logs'] },
      ],
    },
    { id: 't2', raia: 'r1', rotulo: 'Corrigir', papel: 'dev', aprova: 'tech_lead', categorias_ferramenta: ['cf_testes'] },
    { id: 't3', raia: 'r1', rotulo: 'Sem categoria', papel: 'pm' },
    { id: 'x', raia: 'rc', rotulo: 'Biblioteca', papel: 'pm', categorias_ferramenta: ['cf_testes'] },
  ],
};
const passos = passosPorCategoria(citacoesDoGuia(guia));
const papeisDe = (...categorias: string[]) => papeisDasCategorias(categorias, (c) => passos.get(c));

describe('roles derived from the steps', () => {
  it('counts who does (R) or approves (A), and never who is consulted or informed', () => {
    expect(passos.get('testes')).toEqual([
      { demanda: 'bug', passo: 't1', rotulo: 'Reproduzir', papeis: ['qa', 'dev', 'sre'] },
      { demanda: 'bug', passo: 't2', rotulo: 'Corrigir', papeis: ['dev', 'tech_lead'] },
    ]);
  });

  it('gives what a subtask cites only to its own roles, one entry per step', () => {
    expect(passos.get('logs')).toEqual([{ demanda: 'bug', passo: 't1', rotulo: 'Reproduzir', papeis: ['dev', 'sre', 'qa'] }]);
  });

  it('puts the role with more steps first and keeps the category that links each step', () => {
    const papeis = papeisDe('logs', 'testes');
    expect(papeis.map((p) => [p.papel, p.passos.length])).toEqual([
      ['dev', 2],
      ['qa', 1],
      ['sre', 1],
      ['tech_lead', 1],
    ]);
    expect(papeis[0].passos.map((p) => [p.passo, p.categoria])).toEqual([
      ['t1', 'logs'],
      ['t2', 'testes'],
    ]);
  });

  it('leaves an item without any cited category without roles', () => {
    expect(papeisDe('outra')).toEqual([]);
    expect(papeisDe()).toEqual([]);
  });
});
