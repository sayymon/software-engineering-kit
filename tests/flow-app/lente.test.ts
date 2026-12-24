// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Marks of the role lens outside the drawing (spec experiencia-por-papel, Requirement 3): lane tabs, lane summaries and suggestions.
import { beforeEach, describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { marcarAbas, marcarResumos, montarLente } from '../../site/src/flows/client/lente';
import type { FluxoJson } from '../../site/src/flows/client/loader';
import { CHAVES_DO_CLIENTE } from '../../site/src/flows/render/flow';
import pt from '../../site/src/common/i18n/pt-BR.json';

const t = (chave: string, vars: Record<string, string | number> = {}): string =>
  ((pt as Record<string, string>)[chave] ?? chave).replace(/\{(\w+)\}/g, (_m, n: string) => String(vars[n]));

const raci = (r: Partial<Record<'R' | 'A' | 'C' | 'I', string[]>>) => ({ R: [], A: [], C: [], I: [], ...r });
const no = (id: string, raia: string, r: ReturnType<typeof raci>) => ({ id, raia, raci: r, entradas: [], saidas: [], subtarefas: [] });
const grafo = {
  raias: [
    { id: 'a', nome: 'A', ordem: 0 },
    { id: 'b', nome: 'B', ordem: 1 },
  ],
  nos: ['a1', 'a2', 'b1'].map((id, ordem) => ({ id, tipo: 'tarefa', rotulo: id, raia: id[0], ordem, subtarefas: [] })),
} as unknown as ModeloDeGrafo;
const fluxo = {
  papeis: [
    { id: 'dev', nome: 'Dev' },
    { id: 'qa', nome: 'QA' },
  ],
  decisoes: [],
  nos: [no('a1', 'a', raci({ R: ['dev'] })), no('a2', 'a', raci({ A: ['dev'] })), no('b1', 'b', raci({ R: ['pm'], C: ['qa'] }))],
} as unknown as FluxoJson;

const aba = (view: string): string => document.querySelector(`[data-view="${view}"]`)!.textContent!;
const lente = (papel: string[]) => {
  const raiz = document.querySelector<HTMLElement>('#raiz')!;
  const l = montarLente({ raiz, palco: raiz.querySelector('#palco')!, grafo, t, carregar: () => Promise.resolve(fluxo), verTudo: () => {} });
  return { l, pronto: l.aplicar(papel) };
};

beforeEach(() => {
  document.body.innerHTML = `<div id="raiz"><button role="tab" data-view="geral">Geral</button><button role="tab" data-view="raia:a">A</button><button role="tab" data-view="raia:b">B</button><span data-papel-resumo="dev">Dev</span><span data-papel-resumo="qa">QA</span><div id="palco"></div></div>`;
  document.querySelector<HTMLElement>('#raiz')!.dataset.flowOutras = JSON.stringify({ qa: [{ nome: 'Feature', url: '/flows/feature/#papel=qa', n: 4 }] });
});

describe('lente fora do desenho', () => {
  it('conta os passos em cada aba de raia e não mostra zero', async () => {
    const { l, pronto } = lente(['dev']);
    await pronto;
    expect(aba('raia:a')).toBe('A2 (2 passos seus)');
    expect(aba('raia:b')).toBe('B');
    expect(aba('geral')).toBe('Geral');
    await l.aplicar(['dev']); // reaplicar não repete a contagem
    expect(aba('raia:a')).toBe('A2 (2 passos seus)');
    await l.aplicar([]);
    expect(aba('raia:a')).toBe('A');
  });

  it('usa o singular com um passo só', () => {
    marcarAbas(document, t, new Map([['b', 1]]));
    expect(aba('raia:b')).toBe('B1 (1 passo seu)');
  });

  it('marca o papel no resumo com texto além da cor, e limpa', () => {
    marcarResumos(document, t, ['qa']);
    marcarResumos(document, t, ['qa']);
    const [dev, qa] = [...document.querySelectorAll<HTMLElement>('[data-papel-resumo]')];
    expect(dev!.hasAttribute('data-papel-escolhido')).toBe(false);
    expect(qa!.textContent).toBe('QA (papel escolhido)');
    marcarResumos(document, t, []);
    expect(qa!.outerHTML).not.toContain('escolhido');
  });

  it('sugere as demandas com passos quando não há nenhum nesta', async () => {
    const { l, pronto } = lente(['qa']);
    await pronto;
    const link = document.querySelector<HTMLAnchorElement>('.flow-lente__outras a')!;
    expect(link.textContent).toBe('Feature (4)');
    expect(link.getAttribute('href')).toBe('/flows/feature/#papel=qa');
    await l.aplicar(['dev', 'qa']);
    expect(document.querySelector('.flow-lente__outras')!.childElementCount).toBe(0);
  });

  it('as chaves usadas vão para o cliente', () => {
    for (const k of ['outras', 'contagem', 'contagem.um', 'escolhido']) expect(CHAVES_DO_CLIENTE).toContain(`flow.lente.${k}`);
  });
});
