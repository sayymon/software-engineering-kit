// SPDX-License-Identifier: MIT
// Names over the scene, in HTML. They are for the pointer: the keyboard and the screen reader use the list below the scene, so
// these stay out of the tab order. A name that would cover a more important one is hidden until its rack is lit.
import type { Ancora } from './composicao';

export interface NaTela {
  x: number;
  y: number;
  profundidade: number;
}

export function criarRotulos(host: HTMLElement) {
  let nos = new Map<string, HTMLAnchorElement>();
  let aceso: string | undefined;
  return {
    trocar(ancoras: Ancora[]): void {
      nos = new Map(
        ancoras.map((a) => {
          const no = document.createElement('a');
          no.href = a.href;
          no.textContent = a.nome;
          no.tabIndex = -1;
          no.className = 'dc-rotulo';
          no.dataset.de = a.id;
          if (a.idioma) no.lang = a.idioma;
          return [a.id, no];
        }),
      );
      host.replaceChildren(...nos.values());
    },
    realcar(id: string | undefined): void {
      aceso = id;
      for (const [chave, no] of nos) no.classList.toggle('dc-aceso', chave === id);
    },
    posicionar(lugares: ReadonlyMap<string, NaTela>): void {
      const ocupados: DOMRect[] = [];
      const ordem = [...nos].sort(([a], [b]) => Number(b === aceso) - Number(a === aceso) || lugares.get(a)!.profundidade - lugares.get(b)!.profundidade);
      for (const [id, no] of ordem) {
        const l = lugares.get(id)!;
        no.style.transform = `translate(-50%, -100%) translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px)`;
        no.style.visibility = 'visible';
        const r = new DOMRect(l.x - no.offsetWidth / 2, l.y - no.offsetHeight, no.offsetWidth, no.offsetHeight);
        const coberto = ocupados.some((o) => r.left < o.right && r.right > o.left && r.top < o.bottom && r.bottom > o.top);
        if (coberto && id !== aceso) no.style.visibility = 'hidden';
        else ocupados.push(r);
      }
    },
  };
}
