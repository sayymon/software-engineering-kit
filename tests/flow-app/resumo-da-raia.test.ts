// SPDX-License-Identifier: MIT
// What a lane adds up to, for the step that calls it (panel and 3D view).
import { describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { FluxoJson } from '../../site/src/flows/client/loader';
import { juntarRaci, resumoDaRaia } from '../../site/src/flows/client/resumo-da-raia';

const grafo = {
  nos: [
    { id: 't1', raia: 'prf' },
    { id: 't2', raia: 'prf' },
    { id: 'x', raia: 'outra' },
  ],
} as unknown as ModeloDeGrafo;
const ref = (id: string, tipo = 'artefato') => ({ id, tipo, url: null });
const fluxo = {
  nos: [
    { id: 't1', raci: { R: ['qa'], A: ['tl'], C: [], I: [] }, entradas: [ref('metas'), ref('porte', 'variavel')], saidas: [ref('plano')] },
    { id: 't2', raci: { R: ['qa'], A: [], C: ['sre'], I: [] }, entradas: [ref('plano')], saidas: [ref('relatorio')] },
    { id: 'x', raci: { R: ['pm'], A: [], C: [], I: [] }, entradas: [ref('prd')], saidas: [] },
  ],
} as unknown as FluxoJson;
const ids = (refs: Array<{ id: string }>) => refs.map((r) => r.id);

describe('resumoDaRaia', () => {
  it('joins the roles, and what one step hands to another of the lane does not come from outside', () => {
    const r = resumoDaRaia(grafo, fluxo, 'prf');
    expect(r.raci).toEqual({ R: ['qa'], A: ['tl'], C: ['sre'], I: [] });
    expect(ids(r.entradas)).toEqual(['metas']);
    expect(ids(r.saidas)).toEqual(['plano', 'relatorio']);
    expect(r.quemFaz).toEqual(['qa', 'tl']);
  });
  it('a step the variants took out does not count', () => {
    const r = resumoDaRaia(grafo, fluxo, 'prf', (id) => id !== 't1');
    expect(ids(r.entradas)).toEqual(['plano']);
    expect(r.quemFaz).toEqual(['qa']);
  });
  it('juntarRaci keeps each role once per letter', () => {
    const a = { R: ['qa'], A: [], C: [], I: [] };
    expect(juntarRaci(a, a).R).toEqual(['qa']);
  });
});
