// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Seletor de Perspectiva (Requirements 19.1, 19.3, 19.4, 19.5): lists the registry, precedence URL > localStorage > default,
// the choice keeps View / Conjunto_Expandido / Subtarefas / Nó, and a blocked localStorage never breaks the page.
// A second Perspectiva stand-in (`alt`) stands for the 3D one, which is a later spec.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { criarControlador, type ControladorDaIlha } from '../../site/src/flows/client/island';
import { CHAVE_PERSPECTIVA } from '../../site/src/flows/client/perspectiva';
import { PERSPECTIVAS, type Renderizador } from '../../site/src/flows/client/renderer';
import { PERSPECTIVAS_CONHECIDAS } from '../../site/src/flows/client/state';

const no = (id: string, raia: string) => ({ id, tipo: 'tarefa', rotulo: id, raia, ordem: 0, subtarefas: [], temPlaybook: false });
const grafo = {
  versaoContrato: 1,
  demanda: 'd',
  nomeDemanda: 'D',
  raias: ['a', 'b', 'c'].map((id, ordem) => ({ id, nome: `Raia ${id}`, cor: '#336699', ordem, orquestradora: ordem === 0 })),
  nos: [no('a1', 'a'), no('b1', 'b'), no('c1', 'c')],
  arestas: [],
} as unknown as ModeloDeGrafo;

const original = PERSPECTIVAS.mermaid as Renderizador;
const original3d = PERSPECTIVAS['3d'] as Renderizador;
const conhecidas = [...PERSPECTIVAS_CONHECIDAS];
let montagens: string[];
let ultimos: Record<string, unknown>;
let controlador: ControladorDaIlha;

const standIn = (id: string): Renderizador => ({
  perspectiva: id,
  async montar(container, _g, estado) {
    montagens.push(id);
    ultimos[id] = estado;
    container.innerHTML = `<svg data-persp="${id}" width="400" viewBox="0 0 400 200"></svg>`;
    return {
      async atualizar(e) {
        ultimos[id] = e;
      },
      focarNo() {},
      destruir() {},
    };
  },
});

const tick = async (): Promise<void> => {
  for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0));
};
const opcoes = (): HTMLInputElement[] => [...document.querySelectorAll<HTMLInputElement>('[data-flow-persp] input')];
const seletor = (): HTMLInputElement => opcoes().find((o) => o.checked) as HTMLInputElement;
const escolher = async (id: string): Promise<void> => {
  const o = opcoes().find((x) => x.value === id) as HTMLInputElement;
  o.checked = true;
  o.dispatchEvent(new Event('change', { bubbles: true }));
  await tick();
};
const montar = async (hash = ''): Promise<void> => {
  window.history.replaceState(null, '', `/pt-BR/flows/d/${hash}`);
  document.body.innerHTML =
    '<main><article><div data-island="flow" data-flow-id="d" data-flow-base="" data-flow-locale="">' +
    '<div data-flow-controls hidden><div data-flow-acoes></div>' +
    '<div data-flow-tabs role="tablist"><button role="tab" id="t0" data-view="geral"></button><button role="tab" id="t1" data-view="raia:a"></button><button role="tab" id="t2" data-view="completo"></button></div>' +
    '<div id="flow-panel" role="tabpanel" data-flow-stage></div></div></div></article></main>';
  controlador = criarControlador({ carregarGrafo: async () => grafo, buscarPagina: async () => '', navegar: () => {} }, window);
  await controlador.montar(document.querySelector('[data-island="flow"]') as HTMLElement);
};

beforeEach(() => {
  montagens = [];
  ultimos = {};
  window.localStorage.clear();
  PERSPECTIVAS.mermaid = standIn('mermaid');
  PERSPECTIVAS['3d'] = standIn('3d');
  PERSPECTIVAS.alt = standIn('alt');
  (PERSPECTIVAS_CONHECIDAS as string[]).push('alt');
});

afterEach(() => {
  controlador.destruir();
  PERSPECTIVAS.mermaid = original;
  PERSPECTIVAS['3d'] = original3d;
  delete PERSPECTIVAS.alt;
  (PERSPECTIVAS_CONHECIDAS as string[]).splice(0, PERSPECTIVAS_CONHECIDAS.length, ...conhecidas);
});

describe('seletor de Perspectiva', () => {
  it('lists every registered Perspectiva (mermaid, 3d e texto), has an associated label and starts on 3D', async () => {
    await montar();
    expect(opcoes().map((o) => o.value)).toEqual(['3d', 'mermaid', 'passos', 'texto', 'alt']); // `passos` is the "Meus passos" list, before the text
    expect(seletor().value).toBe('3d');
    expect(document.querySelector('[data-flow-persp] legend')?.textContent).toBe('flow.persp.label');
    expect(montagens).toEqual(['3d']);
    expect(window.location.hash).toBe('');
  });

  it('stays visible with a single registered Perspectiva', async () => {
    delete PERSPECTIVAS.alt;
    const textoOriginal = PERSPECTIVAS.texto as Renderizador;
    delete PERSPECTIVAS.texto;
    const tresOriginal = PERSPECTIVAS['3d'] as Renderizador;
    delete PERSPECTIVAS['3d'];
    try {
      await montar();
      expect(opcoes()).toHaveLength(2); // the engine plus "Meus passos"
      expect(seletor().closest('[hidden]')).toBeNull();
      expect(seletor().disabled).toBe(false);
    } finally {
      PERSPECTIVAS['3d'] = tresOriginal;
      PERSPECTIVAS.texto = textoOriginal;
    }
  });

  it('choosing keeps View, Conjunto_Expandido, Subtarefas and Nó, writes the fragment and localStorage', async () => {
    await montar('#no=b1&exp=a,b&sub=1');
    expect(montagens).toEqual(['3d']);
    await escolher('alt');
    expect(montagens).toEqual(['3d', 'alt']);
    const estado = ultimos.alt as { view: string; expandidas: { raias: Set<string> }; subtarefas: boolean; noSelecionado: string };
    expect(estado.view).toBe('raia:a'); // a URL não nomeia View: vale a inicial (a raia orquestradora do grafo)
    expect([...estado.expandidas.raias].sort()).toEqual(['a', 'b']);
    expect(estado.subtarefas).toBe(true);
    expect(estado.noSelecionado).toBe('b1');
    expect(window.location.hash).toContain('persp=alt');
    expect(window.location.hash).toContain('no=b1');
    expect(window.location.hash).toContain('sub=1');
    expect(window.localStorage.getItem(CHAVE_PERSPECTIVA)).toBe('alt');
    expect(document.querySelector('[data-flow-stage] svg')?.getAttribute('data-persp')).toBe('alt');
  });

  it('Back returns to the previous Perspectiva', async () => {
    await montar();
    await escolher('alt');
    window.history.back();
    await new Promise((r) => setTimeout(r, 50));
    expect(montagens.at(-1)).toBe('3d');
    expect(seletor().value).toBe('3d');
  });

  it('is operable by keyboard: native radios, the chosen one reachable by Tab', async () => {
    await montar();
    seletor().focus();
    expect(document.activeElement).toBe(seletor());
    expect(seletor().tabIndex).toBe(0);
  });
});

describe('precedência da escolha', () => {
  it('uses the stored Perspectiva when the fragment has none', async () => {
    window.localStorage.setItem(CHAVE_PERSPECTIVA, 'alt');
    await montar();
    expect(montagens).toEqual(['alt']);
    expect(seletor().value).toBe('alt');
  });

  it('the fragment wins over the stored choice', async () => {
    window.localStorage.setItem(CHAVE_PERSPECTIVA, 'alt');
    await montar('#persp=mermaid');
    expect(montagens).toEqual(['mermaid']);
  });

  it('an unknown Perspectiva in the fragment falls to the default, without error', async () => {
    window.localStorage.setItem(CHAVE_PERSPECTIVA, 'alt');
    await montar('#persp=nao-existe&exp=a');
    expect(montagens).toEqual(['3d']);
    expect(seletor().value).toBe('3d');
    expect(window.location.hash).toBe('#exp=a');
  });

  it('who asks for less motion starts on the 2D, and a stored choice still wins', async () => {
    document.documentElement.dataset.movimento = 'reduzido';
    try {
      await montar();
      expect(montagens).toEqual(['mermaid']);
      window.localStorage.setItem(CHAVE_PERSPECTIVA, '3d');
      await montar();
      expect(montagens.at(-1)).toBe('3d');
    } finally {
      delete document.documentElement.dataset.movimento;
    }
  });

  it('ignores a stored value that is no longer registered', async () => {
    window.localStorage.setItem(CHAVE_PERSPECTIVA, 'removida');
    await montar();
    expect(montagens).toEqual(['3d']);
  });
});

describe('localStorage indisponível (modo privado)', () => {
  const descritor = Object.getOwnPropertyDescriptor(window, 'localStorage');
  const bloquear = (): void => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  };
  afterEach(() => {
    if (descritor) Object.defineProperty(window, 'localStorage', descritor);
  });

  it('opens on the default and still switches through the fragment', async () => {
    bloquear();
    await montar();
    expect(montagens).toEqual(['3d']);
    await escolher('alt');
    expect(window.location.hash).toContain('persp=alt');
    expect(montagens).toEqual(['3d', 'alt']);
  });

  it('setItem that throws (quota) does not break the choice', async () => {
    await montar();
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError');
    };
    try {
      await escolher('alt');
    } finally {
      Storage.prototype.setItem = original;
    }
    expect(montagens).toEqual(['3d', 'alt']);
    expect(window.location.hash).toContain('persp=alt');
  });
});
