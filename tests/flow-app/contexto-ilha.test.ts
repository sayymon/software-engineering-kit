// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Respostas do contexto no endereço (spec variantes-e-fluxos-3d): recarregar mantém, Voltar desfaz sem redesenhar, trocar de demanda
// leva só o contexto de quem faz, e "Copiar link" traz a configuração inteira.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { criarControlador, soMudouOContexto, type ControladorDaIlha } from '../../site/src/flows/client/island';
import { PERSPECTIVAS, type Renderizador } from '../../site/src/flows/client/renderer';

const no = (id: string, raia: string) => ({ id, tipo: 'tarefa', rotulo: id, raia, ordem: 0, subtarefas: [], temPlaybook: false });
const grafo = {
  versaoContrato: 1,
  demanda: 'd',
  nomeDemanda: 'D',
  raias: ['a', 'b'].map((id, ordem) => ({ id, nome: `Raia ${id}`, cor: '#336699', ordem, orquestradora: ordem === 0 })),
  nos: [no('a1', 'a'), no('b1', 'b')],
  arestas: [],
} as unknown as ModeloDeGrafo;
const REGRA = JSON.stringify({ todos: [{ var: 'porte', igual: 'startup' }] });
const pagina = (id: string): string =>
  `<main><article><div data-island="flow" data-flow-id="${id}" data-flow-base="" data-flow-locale="">` +
  '<div data-flow-controls hidden><div data-flow-acoes></div>' +
  '<div data-flow-tabs role="tablist"><button role="tab" id="t0" data-view="geral"></button><button role="tab" id="t1" data-view="raia:a"></button></div>' +
  '<div id="flow-panel" role="tabpanel" data-flow-stage></div></div>' +
  '<div data-contexto data-texto-dispensado="Dispensável"><p data-contexto-aviso hidden></p><form data-contexto-form hidden>' +
  '<select name="porte"><option value=""></option><option value="startup"></option><option value="grande"></option></select>' +
  '<select name="impacto"><option value=""></option><option value="baixo"></option></select></form><p data-contexto-resumo></p>' +
  `<ul><li data-contexto-no="a1" data-quando='${REGRA}'></li></ul></div></div></article></main>`;

const original = PERSPECTIVAS.mermaid as Renderizador;
delete PERSPECTIVAS['3d']; // these tests draw with a stand-in: without the 3D the flow opens on it
let desenhos = 0;
let controlador: ControladorDaIlha;
const tick = async (ms = 0): Promise<void> => {
  for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, ms));
};
const um = <T extends Element = HTMLElement>(s: string): T => document.querySelector(s) as T;
const responder = async (nome: string, valor: string): Promise<void> => {
  const campo = um<HTMLSelectElement>(`select[name="${nome}"]`);
  campo.value = valor;
  campo.dispatchEvent(new Event('change', { bubbles: true }));
  await tick();
};
const abrir = async (hash: string): Promise<void> => {
  window.history.replaceState(null, '', `/pt-BR/flows/d/${hash}`);
  document.body.innerHTML = pagina('d');
  controlador = criarControlador({ carregarGrafo: async () => grafo, buscarPagina: async () => pagina('e'), navegar: () => {} }, window);
  await controlador.montar(um('[data-island="flow"]'));
};

beforeEach(() => {
  desenhos = 0;
  const desenhar = (container: HTMLElement): void => {
    desenhos++;
    container.innerHTML = '<svg viewBox="0 0 4 2"><g data-id="a1"></g></svg>';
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
  vi.restoreAllMocks();
});

describe('respostas no endereço', () => {
  it('responder escreve no endereço, marca o passo e não redesenha', async () => {
    await abrir('#view=geral');
    const antes = desenhos;
    await responder('porte', 'startup');
    expect(window.location.hash).toBe('#view=geral&ctx=porte:startup');
    expect(um('[data-id="a1"]').hasAttribute('data-dispensado')).toBe(true);
    expect(desenhos).toBe(antes);
  });

  it('abrir o endereço restaura as respostas', async () => {
    await abrir('#view=geral&ctx=porte:startup,impacto:baixo');
    expect(um<HTMLSelectElement>('select[name="porte"]').value).toBe('startup');
    expect(um<HTMLSelectElement>('select[name="impacto"]').value).toBe('baixo');
    expect(um('[data-contexto-no]').dataset.estado).toBe('dispensado');
  });

  it('Voltar desfaz só a última resposta, sem redesenhar', async () => {
    await abrir('#view=geral');
    await responder('porte', 'startup');
    await responder('impacto', 'baixo');
    const antes = desenhos;
    um<HTMLButtonElement>('[data-flow-voltar]').click();
    await tick(20);
    expect(window.location.hash).toBe('#view=geral&ctx=porte:startup');
    expect(um<HTMLSelectElement>('select[name="impacto"]').value).toBe('');
    um<HTMLButtonElement>('[data-flow-voltar]').click();
    await tick(20);
    expect(um('[data-id="a1"]').hasAttribute('data-dispensado')).toBe(false);
    expect(desenhos).toBe(antes);
  });

  it('ignora a opção que não existe mais, avisa e corrige o endereço', async () => {
    await abrir('#view=geral&ctx=porte:gigante,impacto:baixo');
    expect(window.location.hash).toBe('#view=geral&ctx=impacto:baixo');
    expect(um('[data-contexto-aviso]').hidden).toBe(false);
    await responder('porte', 'grande');
    expect(um('[data-contexto-aviso]').hidden).toBe(true);
  });

  it('trocar de demanda leva quem faz o trabalho e deixa complexidade e impacto', async () => {
    await abrir('#view=geral&ctx=porte:startup,estrutura_do_time:uma_pessoa,impacto:baixo');
    await controlador.trocarDemanda('/pt-BR/flows/e/', true);
    expect(window.location.pathname).toBe('/pt-BR/flows/e/');
    expect(window.location.hash).toBe('#ctx=porte:startup,estrutura_do_time:uma_pessoa');
    expect(um<HTMLSelectElement>('select[name="porte"]').value).toBe('startup');
  });

  it('soMudouOContexto separa a resposta da mudança de visão', () => {
    expect(soMudouOContexto('#view=geral', '#view=geral&ctx=porte:startup', grafo)).toBe(true);
    expect(soMudouOContexto('#view=geral', '#view=raia:a&ctx=porte:startup', grafo)).toBe(false);
    expect(soMudouOContexto('#view=geral', '#view=geral', grafo)).toBe(false);
  });
});

describe('Copiar link', () => {
  const comClipboard = (writeText: (texto: string) => Promise<void>): void => {
    Object.defineProperty(window.navigator, 'clipboard', { value: { writeText }, configurable: true });
  };
  it('copia o endereço com visão e perspectiva, e confirma', async () => {
    const copiado = vi.fn(async (_texto: string) => {});
    comClipboard(copiado);
    await abrir('#ctx=porte:startup');
    um('[data-flow-copiar]').click();
    await tick();
    expect(copiado.mock.calls[0]?.[0]).toMatch(/\/pt-BR\/flows\/d\/#view=raia:a&persp=mermaid&ctx=porte:startup$/);
    expect(um('.flow-copiar [role="status"]').textContent).toBe('flow.copiar.feito');
  });
  it('sem permissão, mostra o link selecionado num campo', async () => {
    comClipboard(async () => {
      throw new Error('negado');
    });
    await abrir('#ctx=porte:startup');
    um('[data-flow-copiar]').click();
    await tick();
    const campo = um<HTMLInputElement>('.flow-copiar input');
    expect(campo.hidden).toBe(false);
    expect(campo.value).toContain('ctx=porte:startup');
    expect(document.activeElement).toBe(campo);
  });
});
