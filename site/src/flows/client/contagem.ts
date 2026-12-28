// SPDX-License-Identifier: MIT
// Count per lane (spec variantes-e-fluxos-3d) on the tabs, over the finished drawing and in the text. It is drawn on top of what is
// there: Mermaid never runs again, so zoom and position stay. Every write is skipped when the value is already right, because the
// stage observer that calls this also sees the nodes added here.
type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

const SVG = 'http://www.w3.org/2000/svg';
const CLASSE = 'flow-contagem';
const ALTURA = 22;

const filha = (el: Element): Element | undefined => [...el.children].find((c) => c.classList.contains(CLASSE));

/** Puts, updates or removes the count of `el`; `criar` builds it from the text. */
function escrever(el: Element, n: number, criar: () => Element): boolean {
  const antiga = filha(el);
  if ((antiga?.getAttribute('data-n') ?? '0') === String(n)) return false;
  antiga?.remove();
  if (n) {
    const nova = criar();
    nova.setAttribute('data-n', String(n));
    el.append(nova);
  }
  return true;
}

function selo(doc: Document, texto: string, lido = texto): HTMLElement {
  const s = doc.createElement('span');
  s.className = CLASSE;
  s.title = lido;
  const visivel = doc.createElement('span');
  visivel.textContent = texto;
  s.append(' ', visivel);
  if (lido !== texto) {
    visivel.setAttribute('aria-hidden', 'true');
    const oculto = doc.createElement('span');
    oculto.className = 'sr-only';
    oculto.textContent = lido;
    s.append(oculto);
  }
  return s;
}

/** Badge at the top corner of a lane (the right one of a collapsed lane, the left one of an open lane, whose right side may be out of view), inside its own group: it moves and scales with the drawing. */
function seloSvg(grupo: SVGGraphicsElement, texto: string): SVGGElement {
  const doc = grupo.ownerDocument;
  const forma = grupo.querySelector<SVGGraphicsElement>(':scope > rect, :scope > polygon, :scope > path, :scope > g');
  const caixa = (forma ?? grupo).getBBox?.() ?? { x: 0, y: 0, width: 0, height: 0 };
  const aberta = grupo.classList.contains('cluster');
  const largura = Math.round(texto.length * 7.2 + 18);
  const g = doc.createElementNS(SVG, 'g') as SVGGElement;
  g.setAttribute('class', CLASSE);
  g.setAttribute('aria-hidden', 'true');
  g.setAttribute('transform', `translate(${aberta ? caixa.x + 8 : caixa.x + caixa.width - largura - 6} ${aberta ? caixa.y + 8 : caixa.y - ALTURA / 2})`);
  const fundo = doc.createElementNS(SVG, 'rect');
  fundo.setAttribute('width', String(largura));
  fundo.setAttribute('height', String(ALTURA));
  fundo.setAttribute('rx', String(ALTURA / 2));
  const rotulo = doc.createElementNS(SVG, 'text');
  rotulo.setAttribute('x', String(largura / 2));
  rotulo.setAttribute('y', String(ALTURA / 2));
  rotulo.textContent = texto;
  g.append(fundo, rotulo);
  return g;
}

export function mostrarContagem(raiz: HTMLElement, palco: HTMLElement, raias: readonly string[], contagem: ReadonlyMap<string, number>, t: Traduzir): void {
  const doc = raiz.ownerDocument;
  const conhecidas = new Set(raias);
  const texto = (n: number): string => t(n === 1 ? 'flow.contagem.um' : 'flow.contagem', { n });
  const lido = (n: number): string => t(n === 1 ? 'flow.contagem.lido.um' : 'flow.contagem.lido', { n });
  for (const aba of raiz.querySelectorAll<HTMLElement>('[role="tab"][data-view^="raia:"]')) {
    const n = contagem.get((aba.dataset.view ?? '').slice('raia:'.length)) ?? 0;
    escrever(aba, n, () => selo(doc, String(n), lido(n)));
  }
  for (const h of palco.querySelectorAll<HTMLElement>('[data-flow-raia] > h3')) {
    const n = contagem.get(h.parentElement?.dataset.flowRaia ?? '') ?? 0;
    escrever(h, n, () => selo(doc, texto(n)));
  }
  for (const g of palco.querySelectorAll<SVGGraphicsElement>('svg g[data-id]')) {
    const id = (g.getAttribute('data-id') ?? '').replace(/^cluster:/, '');
    if (!conhecidas.has(id)) continue;
    const n = contagem.get(id) ?? 0;
    if (!escrever(g, n, () => seloSvg(g, texto(n)))) continue;
    if (n) g.setAttribute('aria-description', lido(n));
    else g.removeAttribute('aria-description');
  }
}
