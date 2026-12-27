// SPDX-License-Identifier: MIT
// "What fits your context" (specs passos-por-contexto and variantes-e-fluxos-3d): the answers live in the address (`ctx`), mark each
// rule of the list and the skippable steps in the drawing. The list comes from the server, so without JavaScript every rule stays
// readable. Nothing is removed from the flow.
import { avaliar, type Condicao } from '@lib/flows/contexto';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { contarPorRaia, escreverConfiguracao, lerConfiguracao, type Configuracao, type Pergunta } from './configuracao';
import { mostrarContagem } from './contagem';

const ESTADOS = { true: 'dispensado', false: 'faca', undefined: 'depende' } as const;

export interface OpcoesDoContexto {
  t: (chave: string, vars?: Record<string, string | number>) => string;
  /** The `ctx` of the address. */
  ler(): string | undefined;
  /** Writes `ctx`: `push` for an answer (Back undoes it), `replace` to correct an address with an option that no longer exists. */
  gravar(ctx: string | undefined, modo: 'push' | 'replace'): void;
  /** Shows a step in the flow ("Ver no fluxo"). */
  verNoFluxo(id: string): void;
  /** How many questions were answered. */
  aoMudar?(respostas: number): void;
}

export interface ContextoMontado {
  /** Reads the address again and updates the form, the list and the marks. Never redraws the flow. */
  aplicar(): void;
  destruir(): void;
}

/** Wires the section to the stage and to the address. A demand without rules has no section and nothing to do. */
export function montarContexto(
  secao: HTMLElement | null,
  raiz: HTMLElement,
  palco: HTMLElement,
  grafo: Pick<ModeloDeGrafo, 'nos' | 'raias'>,
  opcoes: OpcoesDoContexto,
): ContextoMontado {
  const form = secao?.querySelector<HTMLFormElement>('[data-contexto-form]');
  if (!secao || !form) return { aplicar: () => {}, destruir: () => {} };
  const campos = [...form.querySelectorAll('select')];
  const perguntas: Pergunta[] = campos.map((c) => ({ id: c.name, valores: [...c.options].map((o) => o.value).filter(Boolean) }));
  const itens = [...secao.querySelectorAll<HTMLElement>('[data-contexto-no]')];
  const resumo = secao.querySelector<HTMLElement>('[data-contexto-resumo]');
  const escolhas = secao.querySelector<HTMLElement>('[data-contexto-escolhas]');
  const limpar = secao.querySelector<HTMLButtonElement>('[data-contexto-limpar]');
  const aplicaveis = secao.querySelector<HTMLElement>('[data-contexto-aplicaveis]');
  const listaAplicaveis = aplicaveis?.querySelector('ul');
  const todas = secao.querySelector<HTMLDetailsElement>('[data-contexto-todas]');
  const listaTodas = todas?.querySelector('ul');
  const raias = grafo.raias.map((r) => r.id);
  const aviso = secao.querySelector<HTMLElement>('[data-contexto-aviso]');
  let atual: Configuracao = { respostas: {}, guardadas: {}, ignoradas: 0 };
  let dispensados = new Set<string>();
  let contagem = new Map<string, number>();

  const marcar = (): void => {
    mostrarContagem(raiz, palco, raias, contagem, opcoes.t);
    for (const no of palco.querySelectorAll('[data-id]')) {
      const sai = dispensados.has(no.getAttribute('data-id') ?? '');
      if (sai === no.hasAttribute('data-dispensado')) continue;
      no.toggleAttribute('data-dispensado', sai);
      if (sai) no.setAttribute('aria-description', secao.dataset.textoDispensado ?? '');
      else no.removeAttribute('aria-description');
    }
  };
  /** The answers as chips on top of the menu: one click takes one out. */
  const mostrarEscolhas = (): void => {
    const dadas = campos.filter((c) => c.value);
    escolhas?.replaceChildren(
      ...dadas.map((c) => {
        const li = secao.ownerDocument.createElement('li');
        const b = secao.ownerDocument.createElement('button');
        b.type = 'button';
        b.dataset.contextoTirar = c.name;
        const valor = c.selectedOptions[0]?.textContent ?? c.value;
        const pergunta = c.labels?.[0]?.firstChild?.textContent?.trim() ?? c.name;
        b.textContent = `${pergunta}: ${valor} ×`;
        b.setAttribute('aria-label', opcoes.t('flow.contexto.tirar', { pergunta, valor }));
        li.append(b);
        return li;
      }),
    );
    if (escolhas) escolhas.hidden = !dadas.length;
    if (limpar) limpar.hidden = !dadas.length;
    opcoes.aoMudar?.(dadas.length);
  };
  const mostrar = (): void => {
    for (const c of campos) c.value = atual.respostas[c.name] ?? '';
    dispensados = new Set();
    for (const item of itens) {
      const quando = JSON.parse(item.dataset.quando ?? '{}') as Condicao;
      const estado = ESTADOS[String(avaliar(quando, atual.respostas)) as keyof typeof ESTADOS];
      item.dataset.estado = estado;
      for (const selo of item.querySelectorAll<HTMLElement>('[data-selo-contexto]')) selo.hidden = selo.dataset.seloContexto !== estado;
      if (estado === 'dispensado') dispensados.add(item.dataset.contextoNo ?? '');
    }
    contagem = contarPorRaia(dispensados, grafo);
    // The server order is kept in both lists.
    listaAplicaveis?.append(...itens.filter((i) => i.dataset.estado === 'dispensado'));
    listaTodas?.append(...itens.filter((i) => i.dataset.estado !== 'dispensado'));
    if (aplicaveis) aplicaveis.hidden = !dispensados.size;
    if (todas) todas.hidden = dispensados.size === itens.length;
    if (resumo) {
      const respondeu = Object.keys(atual.respostas).length > 0;
      const n = dispensados.size;
      resumo.textContent = opcoes.t(!respondeu ? 'flow.contexto.convite' : n === 1 ? 'flow.contexto.resumo.um' : 'flow.contexto.resumo', {
        n,
        total: itens.length,
      });
    }
    mostrarEscolhas();
    marcar();
  };
  const avisar = (ignoradas: number): void => {
    if (!aviso) return;
    aviso.hidden = ignoradas === 0;
    aviso.textContent = ignoradas ? opcoes.t(ignoradas === 1 ? 'flow.contexto.aviso.um' : 'flow.contexto.aviso', { n: ignoradas }) : '';
  };
  const aplicar = (): void => {
    atual = lerConfiguracao(opcoes.ler(), perguntas);
    avisar(atual.ignoradas);
    if (atual.ignoradas) opcoes.gravar(escreverConfiguracao({ ...atual.guardadas, ...atual.respostas }), 'replace');
    mostrar();
  };
  const responder = (respostas: Record<string, string>): void => {
    atual = { ...atual, respostas, ignoradas: 0 };
    opcoes.gravar(escreverConfiguracao({ ...atual.guardadas, ...respostas }), 'push');
    avisar(0);
    mostrar();
  };
  const aoMudar = (): void => responder(Object.fromEntries(campos.filter((c) => c.value).map((c) => [c.name, c.value])));

  const aoClicar = (ev: Event): void => {
    const alvo = ev.target as Element;
    const tirar = alvo.closest<HTMLElement>('[data-contexto-tirar]')?.dataset.contextoTirar;
    const ver = alvo.closest<HTMLElement>('[data-contexto-ver]')?.dataset.contextoVer;
    if (tirar) {
      const { [tirar]: _fora, ...resto } = atual.respostas;
      responder(resto);
      campos.find((c) => c.name === tirar)?.focus(); // the chip is gone: its question takes the focus
    } else if (limpar?.contains(alvo)) {
      responder({});
      campos[0]?.focus();
    } else if (ver) opcoes.verNoFluxo(ver);
  };

  // The stage is redrawn on every view change; only added nodes matter, so the marks never trigger this again.
  const observador = new MutationObserver(marcar);
  observador.observe(palco, { childList: true, subtree: true });
  form.hidden = false;
  if (todas) todas.open = false; // open only without JavaScript, when it is the whole content
  for (const b of secao.querySelectorAll<HTMLElement>('[data-contexto-ver]')) b.hidden = false;
  secao.addEventListener('click', aoClicar);
  form.addEventListener('change', aoMudar);
  return {
    aplicar,
    destruir() {
      observador.disconnect();
      form.removeEventListener('change', aoMudar);
      secao.removeEventListener('click', aoClicar);
      dispensados = new Set();
      contagem = new Map();
      marcar();
    },
  };
}
