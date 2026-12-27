// SPDX-License-Identifier: MIT
// "What fits your context" (spec passos-por-contexto): the answers mark each rule of the list and the skipped steps in the
// drawing. The list comes from the server, so without JavaScript every rule stays readable. Nothing is removed.
import { avaliar, type Condicao, type Respostas } from '@lib/flows/contexto';

const ESTADOS = { true: 'dispensado', false: 'faca', undefined: 'depende' } as const;

/** Wires the section to the stage; returns how to undo it. */
export function montarContexto(secao: HTMLElement | null, palco: HTMLElement): () => void {
  const form = secao?.querySelector<HTMLFormElement>('[data-contexto-form]');
  if (!secao || !form) return () => {};
  const itens = [...secao.querySelectorAll<HTMLElement>('[data-contexto-no]')];
  const resumo = secao.querySelector<HTMLElement>('[data-contexto-resumo]');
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
  const aplicar = (): void => {
    const respostas: Respostas = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v)]));
    dispensados = new Set();
    for (const item of itens) {
      const estado = ESTADOS[String(avaliar(JSON.parse(item.dataset.quando ?? '{}') as Condicao, respostas)) as keyof typeof ESTADOS];
      item.dataset.estado = estado;
      for (const selo of item.querySelectorAll<HTMLElement>('[data-selo-contexto]')) selo.hidden = selo.dataset.seloContexto !== estado;
      if (estado === 'dispensado') dispensados.add(item.dataset.contextoNo ?? '');
    }
    if (resumo) resumo.textContent = (resumo.dataset.texto ?? '').replace('{n}', String(dispensados.size)).replace('{total}', String(itens.length));
    marcar();
  };
  // The stage is redrawn on every view change; only added nodes matter, so the marks never trigger this again.
  const observador = new MutationObserver(marcar);
  observador.observe(palco, { childList: true, subtree: true });
  form.hidden = false;
  form.addEventListener('change', aplicar);
  aplicar();
  return () => {
    observador.disconnect();
    form.removeEventListener('change', aplicar);
    dispensados = new Set();
    marcar();
  };
}
