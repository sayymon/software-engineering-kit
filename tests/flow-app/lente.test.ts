// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Marks of the role lens outside the drawing (spec experiencia-por-papel, Requirement 3): lane tabs, lane summaries and suggestions.
import { beforeEach, describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { CORES, marcarAbas, marcarResumos, montarLente } from '../../site/src/flows/client/lente';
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
  const l = montarLente({
    raiz,
    palco: raiz.querySelector('#palco')!,
    grafo,
    t,
    carregar: () => Promise.resolve(fluxo),
    verTudo: () => {},
    alternarMin: () => {},
  });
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

  it('o botão de escolher papéis flutua mesmo sem papel, conta os escolhidos e sai com a ilha', async () => {
    const lugar = document.createElement('div');
    lugar.dataset.flowAtalhos = '';
    document.querySelector('#raiz')!.append(lugar);
    const { l } = lente([]);
    const botao = lugar.querySelector('button')!;
    const conta = lugar.querySelector<HTMLElement>('.flow-atalho__conta')!;
    expect(botao.getAttribute('aria-label')).toBe('Escolher papéis');
    expect(conta.hidden).toBe(true);
    await l.aplicar(['dev', 'qa']);
    expect([conta.hidden, conta.textContent]).toEqual([false, '2']);
    l.destruir();
    expect(lugar.childElementCount).toBe(0);
  });
});

describe('caminho mínimo', () => {
  const comCaminho = { ...fluxo, caminhoMinimo: { desfecho: 'a2', nos: ['a1', 'a2'], alternativas: ['a2'], tarefas: 1 } } as FluxoJson;
  const montar = (alternarMin = () => {}) => {
    const raiz = document.querySelector<HTMLElement>('#raiz')!;
    raiz.dataset.flowMin = '';
    raiz.querySelector('#palco')!.innerHTML = '<button data-id="a1">a1</button><button data-id="b1">b1</button>';
    const l = montarLente({
      raiz,
      palco: raiz.querySelector('#palco')!,
      grafo,
      t,
      carregar: () => Promise.resolve(comCaminho),
      verTudo: () => {},
      alternarMin,
    });
    return { l, botao: raiz.querySelector<HTMLButtonElement>('.flow-lente__min')! };
  };
  const fora = (id: string): boolean => document.querySelector(`#palco [data-id="${id}"]`)!.hasAttribute('data-papel-fora');

  it('sem papel esmaece o que está fora, conta as tarefas e diz aonde leva', async () => {
    const { l, botao } = montar();
    await l.aplicar([], true);
    expect(botao.getAttribute('aria-pressed')).toBe('true');
    expect([fora('a1'), fora('b1')]).toEqual([false, true]);
    expect(document.querySelector('.flow-lente__status')!.textContent).toBe('Caminho mínimo: 1 de 3 tarefas');
    expect(document.querySelector('.flow-lente__nota')!.textContent).toContain('“a2”');
    await l.aplicar([]);
    expect(botao.getAttribute('aria-pressed')).toBe('false');
    expect([fora('a1'), fora('b1')]).toEqual([false, false]);
    expect(document.querySelector<HTMLElement>('.flow-lente')!.hidden).toBe(true);
  });

  it('com papel mostra só a interseção', async () => {
    const { l } = montar();
    await l.aplicar(['pm'], true); // the only step of pm is off the path
    expect(document.querySelector('.flow-lente__status')!.textContent).toContain('nenhum passo seu no caminho mínimo');
    await l.aplicar(['dev'], true);
    expect(document.querySelector('.flow-lente__status')!.textContent).toBe(
      'Vendo como Dev: 2 passos seus no caminho mínimo, com as decisões e as opções equivalentes',
    );
  });

  it('o botão só aparece na demanda com desfecho revisado, e chama a ilha', () => {
    let vezes = 0;
    const { l, botao } = montar(() => vezes++);
    expect(botao.hidden).toBe(false);
    botao.click();
    expect(vezes).toBe(1);
    l.destruir();
    expect(document.querySelector('.flow-lente__min')).toBeNull();
    delete document.querySelector<HTMLElement>('#raiz')!.dataset.flowMin;
    lente([]);
    expect(document.querySelector<HTMLElement>('.flow-lente__min')!.hidden).toBe(true);
  });
});

// Machado et al. (2009), severity 1.0, applied in linear RGB; the last one is total colour blindness (luminance only).
const VISOES: Record<string, number[][]> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
  acromatopsia: Array(3).fill([0.2126, 0.7152, 0.0722]) as number[][],
};
const linear = (hex: string): number[] =>
  [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));

describe('a letra do selo segue legível com daltonismo', () => {
  it.each(Object.entries(VISOES))('%s', (_nome, m) => {
    for (const cor of CORES) {
      const [r, g, b] = m.map((linha) =>
        Math.min(
          1,
          Math.max(
            0,
            linha.reduce((n, x, i) => n + x * linear(cor)[i]!, 0),
          ),
        ),
      );
      // Black letter on the role colour: (L + 0.05) / 0.05.
      expect((0.2126 * r! + 0.7152 * g! + 0.0722 * b! + 0.05) / 0.05, cor).toBeGreaterThanOrEqual(4.5);
    }
  });
});
