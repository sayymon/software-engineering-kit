// SPDX-License-Identifier: MIT
// Round buttons on the right of a demand, above the SEK Bot (owner request, 2026-12-30): "Info" opens the facts of the demand and the
// summary of the lane in view, and the role lens puts "Escolher papéis" beside it. The panel is never modal: the flow stays in use.
type Traduzir = (chave: string) => string;

const SVG = 'http://www.w3.org/2000/svg';
/** Paths of a 24 by 24 box, drawn with the colour of the text. */
export const ICONES = {
  info: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 11v5.5M12 7.5v.2',
  papeis:
    'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7M2.5 20v-1.5A4.5 4.5 0 0 1 7 14h4a4.5 4.5 0 0 1 4.5 4.5V20M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.3a4.5 4.5 0 0 1 3.5 4.2V20',
  '3d': 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12L4 7.5M12 12v9',
  mermaid: 'M3 4h7v5H3zM14 15h7v5h-7zM6.5 9v8.5H14',
  passos: 'M4 6l1.5 1.5L8 5M4 12.5L5.5 14L8 11.5M4 19l1.5 1.5L8 18M11.5 6.5H20M11.5 13H20M11.5 19.5H20',
  texto: 'M5 5h14M5 9.7h14M5 14.3h14M5 19h8',
} as const;

export function icone(doc: Document, nome: string): SVGElement {
  const svg = doc.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: '22', height: '22', 'aria-hidden': 'true', class: 'flow-icone' })) svg.setAttribute(k, v);
  const path = doc.createElementNS(SVG, 'path');
  path.setAttribute('d', (ICONES as Record<string, string>)[nome] ?? ICONES.mermaid);
  svg.append(path);
  return svg;
}

/** A round button with an icon: its name is read aloud and shows up as a hint. */
export function criarAtalho(doc: Document, nomeDoIcone: keyof typeof ICONES, rotulo: string): HTMLButtonElement {
  const b = doc.createElement('button');
  b.type = 'button';
  b.className = 'flow-atalho';
  b.title = rotulo;
  b.setAttribute('aria-label', rotulo);
  b.append(icone(doc, nomeDoIcone));
  return b;
}

/** Wires the panel the server wrote. Undefined when the page has none. */
export function montarInfo(raiz: HTMLElement, t: Traduzir): { destruir(): void } | undefined {
  const painel = raiz.querySelector<HTMLElement>('[data-flow-info]');
  const lugar = raiz.querySelector<HTMLElement>('[data-flow-atalhos]');
  if (!painel || !lugar) return undefined;
  const botao = criarAtalho(raiz.ownerDocument, 'info', t('flow.info.abrir'));
  botao.setAttribute('aria-controls', painel.id);
  const fechar = painel.querySelector<HTMLButtonElement>('[data-flow-info-fechar]');
  const titulo = painel.querySelector<HTMLElement>('h2');
  if (titulo) titulo.tabIndex = -1;
  const mostrar = (sim: boolean): void => {
    painel.hidden = !sim;
    botao.setAttribute('aria-expanded', String(sim));
  };
  const aoAbrir = (): void => {
    mostrar(painel.hidden !== false);
    if (!painel.hidden) titulo?.focus({ preventScroll: true });
  };
  const aoFechar = (): void => {
    mostrar(false);
    botao.focus({ preventScroll: true });
  };
  const aoTeclar = (ev: KeyboardEvent): void => {
    if (ev.key !== 'Escape' || painel.hidden) return;
    ev.stopPropagation();
    aoFechar();
  };
  botao.addEventListener('click', aoAbrir);
  botao.addEventListener('keydown', aoTeclar);
  painel.addEventListener('keydown', aoTeclar);
  fechar?.addEventListener('click', aoFechar);
  mostrar(false);
  lugar.prepend(botao);
  return {
    destruir() {
      mostrar(false);
      painel.removeEventListener('keydown', aoTeclar);
      fechar?.removeEventListener('click', aoFechar);
      botao.remove();
    },
  };
}
