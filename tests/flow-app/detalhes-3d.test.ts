// SPDX-License-Identifier: MIT
// Roles and artifacts of the 3D view (spec variantes-e-fluxos-3d, design-3d.md, task 35).
import { describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { detalhesDoFluxo } from '../../site/src/flows/client/perspectives/detalhes-3d';
import { folgaDe } from '../../site/src/flows/client/perspectives/3d';
import type { FluxoJson } from '../../site/src/flows/client/loader';

const no = (id: string, raia: string, raiaChamada?: string) => ({ id, raia, raiaChamada });
const grafo = { raias: [{ id: 'orq' }, { id: 'esp' }], nos: [no('c1', 'orq', 'esp'), no('t1', 'esp'), no('t2', 'esp')] } as unknown as ModeloDeGrafo;
const ref = (id: string, tipo = 'artefato') => ({ id, tipo, url: null });
const raci = (R: string[], A: string[] = [], C: string[] = []) => ({ R, A, C, I: [] });
const fluxo = {
  papeis: ['pm', 'dev', 'qa'].map((id) => ({ id, nome: id.toUpperCase(), url: null })),
  dados: { prd: { nome: 'PRD' }, spec: { nome: 'Spec' }, plano: { nome: 'Plano' } },
  nos: [
    { id: 'c1', raci: raci([]), entradas: [], saidas: [] },
    { id: 't1', raci: raci(['pm'], ['dev'], ['qa']), entradas: [ref('prd'), ref('porte', 'variavel')], saidas: [ref('spec')] },
    { id: 't2', raci: raci(['dev']), entradas: [ref('spec')], saidas: [ref('plano')] },
  ],
} as unknown as FluxoJson;
const nomes = (d: ReturnType<typeof detalhesDoFluxo>, id: string) => {
  const { papeis, entradas, saidas } = d.get(id)!;
  return { papeis, entradas: entradas.map((a) => a.nome), saidas: saidas.map((a) => a.nome) };
};

describe('detalhesDoFluxo', () => {
  it('a step shows who does and approves it and its artifacts, never the variables', () => {
    expect(nomes(detalhesDoFluxo(grafo, fluxo), 't1')).toEqual({ papeis: ['PM', 'DEV'], entradas: ['PRD'], saidas: ['Spec'] });
  });
  it('a lane shows what comes from outside and what it delivers, and the step that calls it shows the same', () => {
    const d = detalhesDoFluxo(grafo, fluxo);
    const etapa = { papeis: ['DEV', 'PM'], entradas: ['PRD'], saidas: ['Spec', 'Plano'] };
    expect(nomes(d, 'cluster:esp')).toEqual(etapa);
    expect(nomes(d, 'c1')).toEqual(etapa);
  });
  it('a step the variants took out keeps its own details and leaves the lane', () => {
    const d = detalhesDoFluxo(grafo, fluxo, { ...fluxo, nos: fluxo.nos.filter((n) => n.id !== 't1') });
    expect(nomes(d, 't1').papeis).toEqual(['PM', 'DEV']);
    expect(nomes(d, 'cluster:esp')).toEqual({ papeis: ['DEV'], entradas: ['Spec'], saidas: ['Plano'] });
  });
  it('only what is written takes room', () => {
    expect(folgaDe(undefined)).toEqual({ atras: 0, frente: 0 });
    expect(folgaDe({ papeis: [], entradas: [], saidas: [] })).toEqual({ atras: 0, frente: 0 });
    const com = (n: number) => folgaDe({ papeis: [], entradas: Array.from({ length: n }, (_, i) => ({ id: `a${i}`, nome: 'A' })), saidas: [] }).frente;
    expect(com(3)).toBeGreaterThan(com(1));
    expect(com(4)).toBeGreaterThan(com(3)); // two past the first two: they are shown, not counted
    expect(com(5)).toBeLessThan(com(4)); // three past: a count
    expect(com(9)).toBe(com(5));
  });
});
