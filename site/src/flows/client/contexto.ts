// SPDX-License-Identifier: MIT
// "What fits your context" (specs passos-por-contexto and variantes-e-fluxos-3d): the answers live in the address (`ctx`), mark each
// rule of the list and the skippable steps in the drawing. The list comes from the server, so without JavaScript every rule stays
// readable. Nothing is removed from the flow.
import { avaliar, type Condicao } from '@lib/flows/contexto';
import { escreverConfiguracao, lerConfiguracao, type Configuracao, type Pergunta } from './configuracao';

const ESTADOS = { true: 'dispensado', false: 'faca', undefined: 'depende' } as const;

export interface OpcoesDoContexto {
  t: (chave: string, vars?: Record<string, string | number>) => string;
  /** The `ctx` of the address. */
  ler(): string | undefined;
  /** Writes `ctx`: `push` for an answer (Back undoes it), `replace` to correct an address with an option that no longer exists. */
  gravar(ctx: string | undefined, modo: 'push' | 'replace'): void;
}

export interface ContextoMontado {
  /** Reads the address again and updates the form, the list and the marks. Never redraws the flow. */
  aplicar(): void;
  destruir(): void;
}

/** Wires the section to the stage and to the address. A demand without rules has no section and nothing to do. */
export function montarContexto(secao: HTMLElement | null, palco: HTMLElement, opcoes: OpcoesDoContexto): ContextoMontado {
  const form = secao?.querySelector<HTMLFormElement>('[data-contexto-form]');
  if (!secao || !form) return { aplicar: () => {}, destruir: () => {} };
  const campos = [...form.querySelectorAll('select')];
  const perguntas: Pergunta[] = campos.map((c) => ({ id: c.name, valores: [...c.options].map((o) => o.value).filter(Boolean) }));
  const itens = [...secao.querySelectorAll<HTMLElement>('[data-contexto-no]')];
  const resumo = secao.querySelector<HTMLElement>('[data-contexto-resumo]');
  const aviso = secao.querySelector<HTMLElement>('[data-contexto-aviso]');
  let atual: Configuracao = { respostas: {}, guardadas: {}, ignoradas: 0 };
  let dispensados = new Set<string>();

  const marcar = (): void => {
    for (const no of palco.querySelectorAll('[data-id]')) {
      const sai = dispensados.has(no.getAttribute('data-id') ?? '');
      if (sai === no.hasAttribute('data-dispensado')) continue;
      no.toggleAttribute('data-dispensado', sai);
      if (sai) no.setAttribute('aria-description', secao.dataset.textoDispensado ?? '');
      else no.removeAttribute('aria-description');
    }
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
    if (resumo) resumo.textContent = opcoes.t('flow.contexto.resumo', { n: dispensados.size, total: itens.length });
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

  // The stage is redrawn on every view change; only added nodes matter, so the marks never trigger this again.
  const observador = new MutationObserver(marcar);
  observador.observe(palco, { childList: true, subtree: true });
  form.hidden = false;
  form.addEventListener('change', aoMudar);
  return {
    aplicar,
    destruir() {
      observador.disconnect();
      form.removeEventListener('change', aoMudar);
      dispensados = new Set();
      marcar();
    },
  };
}
