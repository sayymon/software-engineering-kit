// SPDX-License-Identifier: MIT
// Mermaid turns line wrapping on only when a label measures exactly its maximum width (`width === 120`). On a scaled screen
// (Windows at 175%, browser zoom) the browser measures 120.00003, the label stays on one line and the box cuts the text.
// This rounds the measured width of the labels, the <div> right inside a <foreignObject>, when it is off by a rounding error.
const TOLERANCIA = 0.05;
let ligado = false;

export function arredondar(largura: number): number {
  const inteiro = Math.round(largura);
  return Math.abs(largura - inteiro) < TOLERANCIA ? inteiro : largura;
}

/** Call before the first Mermaid render. Every other element keeps the browser's own measure. */
export function corrigirMedidaDoRotulo(): void {
  if (ligado || typeof HTMLDivElement === 'undefined') return;
  ligado = true;
  const original = Element.prototype.getBoundingClientRect;
  HTMLDivElement.prototype.getBoundingClientRect = function (this: HTMLDivElement): DOMRect {
    const r = original.call(this);
    if (this.parentNode?.nodeName !== 'foreignObject') return r;
    const largura = arredondar(r.width);
    return largura === r.width ? r : new DOMRect(r.x, r.y, largura, r.height);
  };
}
