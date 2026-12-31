// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Eixos no menu (spec variantes-e-fluxos-3d): escolher grava no endereço e marca sem redesenhar, Voltar desfaz, a ficha tira uma opção,
// a etapa aberta ganha a sua própria escolha e a lista diz o que mudou.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { criarControlador, type ControladorDaIlha } from '../../site/src/flows/client/island';
import { mudancasDoPasso } from '../../site/src/flows/client/mudancas';
import { PERSPECTIVAS, type Renderizador } from '../../site/src/flows/client/renderer';

const no = (id: string, tipo: string, extra = {}) => ({ id, tipo, rotulo: `Passo ${id}`, raia: id[0], ordem: 0, subtarefas: [], temPlaybook: false, ...extra });
const seta = (origem: string, destino: string, rotulo = '') => ({ origem, destino, rotulo, tracejada: false });
const grafo = {
  versaoContrato: 1,
  demanda: 'd',
  nomeDemanda: 'D',
  raias: ['a', 'b'].map((id, ordem) => ({ id, nome: `Raia ${id}`, cor: '#336699', ordem, orquestradora: ordem === 0 })),
  nos: [
    no('a0', 'inicio'),
    no('a1', 'bifurcacao'),
    no('a2', 'chamada', { raiaChamada: 'b' }),
    no('a3', 'tarefa'),
    no('a9', 'fim', { retorno: 'fim' }),
    no('b0', 'inicio'),
    no('b1', 'tarefa'),
    no('b9', 'fim', { retorno: 'ok' }),
  ],
  arestas: [],
  transicoes: [
    seta('a0', 'a1'),
    seta('a1', 'a2', 'sim'),
    seta('a1', 'a3', 'nao'),
    seta('a2', 'a3', 'ok'),
    seta('a3', 'a9'),
    seta('b0', 'b1'),
    seta('b1', 'b9'),
  ],
} as unknown as ModeloDeGrafo;
const m = { motivo: 'Porque sim.', fontes: ['nota'] };
const opcao = (id: string, nome: string, deltas: object[]) => ({ id, nome, descricao: nome, deltas });
const DADOS = {
  eixos: [
    {
      id: 'modo_ia',
      nome: 'Modo',
      pergunta: '?',
      selecao: 'uma',
      opcoes: [
        opcao('sem', 'Sem', [{ responde: 'a1', segue_por: 'a3', ...m }]),
        opcao('com', 'Com', [{ complementa: 'b1', item: 'tecnica', texto: 'Conferir', ...m }]),
      ],
    },
    {
      id: 'camada',
      nome: 'Camada',
      pergunta: '?',
      selecao: 'varias',
      opcoes: [
        opcao('tela', 'Tela', [{ complementa: 'a3', item: 'artefato', texto: 'Estados <b>', ...m }]),
        opcao('dados', 'Dados', [{ muda: 'a3', item: 'passo', texto: 'Outro jeito', ...m }]),
      ],
    },
  ],
  regras: [],
  indispensaveis: [],
  fontes: { nota: { nome: 'Nota', url: '/n/' } },
  subtarefas: {},
};
const pagina = (id: string): string =>
  `<main><article><div data-island="flow" data-flow-id="${id}" data-flow-base="" data-flow-locale="">` +
  '<div data-flow-controls hidden><div data-flow-acoes></div>' +
  '<div data-flow-tabs role="tablist"><button role="tab" id="t0" data-view="geral"></button><button role="tab" id="t1" data-view="raia:a"></button><button role="tab" id="t2" data-view="raia:b"></button></div>' +
  '<div id="flow-panel" role="tabpanel" data-flow-stage></div></div>' +
  `<div data-contexto id="menu"><p data-contexto-aviso hidden></p><ul data-contexto-escolhas></ul><p data-contexto-resumo></p><button type="button" data-contexto-limpar></button><script type="application/json" data-variantes-dados>${JSON.stringify(DADOS).replace(/</g, '\\u003c')}</script>` +
  '<p data-variantes-resumo hidden></p><form data-eixos-form hidden><div data-eixo="modo_ia"><select name="modo_ia"><option value=""></option><option value="sem"></option><option value="com"></option></select></div>' +
  '<fieldset data-eixo="camada"><input type="checkbox" name="camada" value="tela"><input type="checkbox" name="camada" value="dados"></fieldset></form>' +
  '<div data-variantes-etapa hidden></div><p data-variantes-contradicao hidden></p><section data-mudancas hidden></section></div></div></article></main>';

const original = PERSPECTIVAS.mermaid as Renderizador;
delete PERSPECTIVAS['3d']; // these tests draw with a stand-in: without the 3D the flow opens on it
let desenhos = 0;
let controlador: ControladorDaIlha;
const tick = async (ms = 0): Promise<void> => {
  for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, ms));
};
const um = <T extends Element = HTMLElement>(s: string): T => document.querySelector(s) as T;
const mudar = async (el: HTMLElement): Promise<void> => {
  el.dispatchEvent(new Event('change', { bubbles: true }));
  await tick();
};
const modo = async (valor: string, onde = '[data-eixos-form]'): Promise<void> => {
  const campo = um<HTMLSelectElement>(`${onde} select`);
  campo.value = valor;
  await mudar(campo);
};
const marcar = async (valor: string): Promise<void> => {
  const campo = um<HTMLInputElement>(`[data-eixos-form] input[value="${valor}"]`);
  campo.checked = !campo.checked;
  await mudar(campo);
};
const abrir = async (hash: string): Promise<void> => {
  window.history.replaceState(null, '', `/pt-BR/flows/d/${hash}`);
  document.body.innerHTML = pagina('d');
  controlador = criarControlador({ carregarGrafo: async () => grafo, buscarPagina: async () => pagina('e'), navegar: () => {} }, window);
  await controlador.montar(um('[data-island="flow"]'));
};
const fora = (): string[] => [...document.querySelectorAll('[data-flow-stage] [data-fora]')].map((e) => e.getAttribute('data-id') ?? '');

beforeEach(() => {
  desenhos = 0;
  const desenhar = (container: HTMLElement): void => {
    desenhos++;
    container.innerHTML = `<svg viewBox="0 0 4 2">${grafo.nos.map((n) => `<g data-id="${n.id}"><rect></rect></g>`).join('')}<g data-id="cluster:b"><rect></rect></g></svg>`;
  };
  PERSPECTIVAS.mermaid = {
    perspectiva: 'mermaid',
    async montar(container) {
      desenhar(container);
      return { atualizar: async () => desenhar(container), focarNo() {}, destruir() {} };
    },
  };
});
afterEach(() => {
  controlador?.destruir();
  PERSPECTIVAS.mermaid = original;
});

describe('eixos no menu', () => {
  it('escolher grava no endereço, apaga o que saiu e não redesenha; Voltar desfaz', async () => {
    await abrir('#view=geral');
    const antes = desenhos;
    await modo('sem');
    expect(window.location.hash).toBe('#view=geral&var=modo_ia:sem');
    expect(fora()).toEqual(['a2', 'b0', 'b1', 'b9', 'cluster:b']);
    expect(um('[data-view="raia:b"]').hasAttribute('data-fora')).toBe(true);
    expect(um('[data-view="raia:a"] .flow-contagem--variante').textContent).toContain('−1');
    expect(um('[data-id="a1"]').getAttribute('aria-description')).toBe('flow.variantes.respondida');
    um<HTMLButtonElement>('[data-flow-voltar]').click();
    await tick(20);
    expect(window.location.hash).toBe('#view=geral');
    expect(fora()).toEqual([]);
    expect(document.querySelectorAll('.flow-contagem')).toHaveLength(0);
    expect(desenhos).toBe(antes);
  });
  it('várias opções somam; a ficha tira só uma', async () => {
    await abrir('#view=geral');
    await marcar('dados');
    expect(um('[data-id="a3"] .flow-contagem').textContent).toBe('•');
    await marcar('tela');
    expect(window.location.hash).toBe('#view=geral&var=camada:tela.dados');
    expect(um('[data-id="a3"] .flow-contagem').textContent).toBe('+1');
    um<HTMLButtonElement>('[data-variante-tirar="tela"]').click();
    await tick();
    expect(window.location.hash).toBe('#view=geral&var=camada:dados');
    um<HTMLButtonElement>('[data-contexto-limpar]').click();
    await tick();
    expect(window.location.hash).toBe('#view=geral');
  });
  it('a lista diz o que mudou, com o texto do guia só como texto', async () => {
    await abrir('#view=raia:a&var=camada:tela');
    const lista = um('[data-mudancas]');
    expect(lista.hidden).toBe(false);
    expect(lista.textContent).toContain('Estados <b>');
    expect(lista.querySelector('b')).toBeNull();
    expect(lista.textContent).toContain('Porque sim.');
  });
  it('a etapa aberta tem a sua escolha, que vale no lugar da geral', async () => {
    await abrir('#view=raia:b&var=modo_ia:sem');
    expect(um('[data-variantes-etapa]').hidden).toBe(false);
    expect(document.querySelectorAll('[data-variantes-etapa] [data-eixo]')).toHaveLength(1); // camada has no rule for this lane
    await modo('com', '[data-variantes-etapa]');
    expect(window.location.hash).toBe('#view=raia:b&var=modo_ia:sem,b@modo_ia:com');
    await modo('', '[data-variantes-etapa]');
    expect(window.location.hash).toBe('#view=raia:b&var=modo_ia:sem');
  });
  it('opção que não existe mais é avisada e corrigida; trocar de demanda leva só o modo de trabalho', async () => {
    await abrir('#view=geral&var=modo_ia:com,camada:lua.tela');
    expect(window.location.hash).toBe('#view=geral&var=modo_ia:com,camada:tela');
    expect(um('[data-contexto-aviso]').hidden).toBe(false);
    await controlador.trocarDemanda('/pt-BR/flows/e/', true);
    expect(window.location.hash).toBe('#var=modo_ia:com');
  });
});

describe('link da fonte no painel do passo', () => {
  it('fica no próprio site mesmo com um endereço estranho nos dados', () => {
    const item = { item: 'tecnica', texto: 'Conferir', motivo: 'Porque sim.', fontes: ['certa', 'script', 'fora'], origens: ['x:y'] };
    const resultado = { saem: new Map(), respostas: new Map(), mudancas: new Map(), conflitos: [], complementos: new Map([['a1', [item]]]) };
    const leitura = {
      doc: document,
      t: (chave: string) => chave,
      grafo: { nos: [], raias: [] },
      com: { resultado },
      dados: {
        eixos: [{ id: 'x', nome: 'X', opcoes: [{ id: 'y', nome: 'Y' }] }],
        regras: [],
        fontes: {
          certa: { nome: 'Certa', url: '/pt-BR/n/' },
          script: { nome: 'Script', url: 'javascript:alert(1)' },
          fora: { nome: 'Fora', url: '//fora.example/x' },
        },
      },
    } as unknown as Parameters<typeof mudancasDoPasso>[0];
    const links = (mudancasDoPasso(leitura, 'a1') ?? []).flatMap((e) => [...e.querySelectorAll('a')]);
    expect(links).toHaveLength(3);
    expect(links[0]!.pathname).toBe('/pt-BR/n/');
    for (const a of links) expect([a.protocol, a.host]).toEqual([location.protocol, location.host]);
  });
});
