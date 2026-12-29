// SPDX-License-Identifier: MIT
// What changed, on top of what is already drawn (spec variantes-e-fluxos-3d): +2 and −1 of the variants and the dashed count of the
// skippable steps, on the tabs, on each lane and on each step. Mermaid never runs again, so zoom and position stay. Every write is
// skipped when the value is already right, because the stage observer that calls this also sees the nodes added here.
type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

const SVG = 'http://www.w3.org/2000/svg';
const CLASSE = 'flow-contagem';
const ALTURA = 22;

export interface MarcaDaEtapa {
  mais: number;
  menos: number;
  /** Steps that only changed how or by whom they are done. */
  mudam: number;
  dispensaveis: number;
  /** No step of the lane is left. */
  fora: boolean;
}
export interface MarcaDoPasso {
  mais: number;
  mudou: boolean;
  respondida: boolean;
  conflitos: number;
}

/** `tipo` picks the border: dashed for what can be skipped, solid for what the variants did. */
interface Selo {
  tipo: 'dispensavel' | 'variante';
  texto: string;
  lido: string;
}

const plural = (t: Traduzir, chave: string, n: number): string => t(n === 1 ? `${chave}.um` : chave, { n });

/** +2 −1, or a dot when steps only changed: without it the lane would look like the base. */
const contas = (mais: number, menos: number, mudou: boolean): string =>
  [mais && `+${mais}`, menos && `−${menos}`].filter(Boolean).join(' ') || (mudou ? '•' : '');

function selosDaEtapa(m: MarcaDaEtapa | undefined, t: Traduzir, curto: boolean): Selo[] {
  if (!m) return [];
  if (m.fora) return [{ tipo: 'variante', texto: t('flow.variantes.fora'), lido: t('flow.variantes.fora') }];
  const selos: Selo[] = [];
  const texto = contas(m.mais, m.menos, m.mudam > 0);
  if (texto) {
    const partes = [
      m.mais && plural(t, 'flow.variantes.mais', m.mais),
      m.menos && plural(t, 'flow.variantes.saem', m.menos),
      m.mudam && plural(t, 'flow.variantes.mudam', m.mudam),
    ];
    selos.push({ tipo: 'variante', texto, lido: partes.filter(Boolean).join(', ') });
  }
  const n = m.dispensaveis;
  if (n)
    selos.push({
      tipo: 'dispensavel',
      texto: curto ? String(n) : plural(t, 'flow.contagem', n),
      lido: t(n === 1 ? 'flow.contagem.lido.um' : 'flow.contagem.lido', { n }),
    });
  return selos;
}

function selosDoPasso(m: MarcaDoPasso | undefined, t: Traduzir): Selo[] {
  if (!m) return [];
  const visivel = [contas(m.mais, 0, m.mudou && !m.respondida), m.respondida && t('flow.variantes.respondida'), m.conflitos && '!'].filter(Boolean).join(' ');
  return visivel ? [{ tipo: 'variante', texto: visivel, lido: descricaoDoPasso(m, t) }] : [];
}

/** The marks of a step in words, for screen readers. */
export function descricaoDoPasso(m: MarcaDoPasso, t: Traduzir): string {
  const partes = [
    m.mais && plural(t, 'flow.variantes.mais', m.mais),
    m.mudou && plural(t, 'flow.variantes.mudam', 1),
    m.respondida && t('flow.variantes.respondida'),
    m.conflitos && plural(t, 'flow.variantes.conflito', m.conflitos),
  ];
  return partes.filter(Boolean).join(', ');
}

const chaveDe = (selos: readonly Selo[]): string => selos.map((s) => `${s.tipo}:${s.texto}`).join('|');
const atuais = (el: Element): Element[] => [...el.children].filter((c) => c.classList.contains(CLASSE));
const mudou = (el: Element, selos: readonly Selo[]): boolean =>
  atuais(el)
    .map((c) => c.getAttribute('data-selo-de') ?? '')
    .join('|') !== chaveDe(selos);

function noTexto(doc: Document, { tipo, texto, lido }: Selo): HTMLElement {
  const s = doc.createElement('span');
  s.className = `${CLASSE} ${CLASSE}--${tipo}`;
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

function noDesenho(doc: Document, { tipo, texto }: Selo, x: number, y: number, largura: number): SVGGElement {
  const g = doc.createElementNS(SVG, 'g') as SVGGElement;
  g.setAttribute('class', `${CLASSE} ${CLASSE}--${tipo}`);
  g.setAttribute('aria-hidden', 'true');
  g.setAttribute('transform', `translate(${x} ${y})`);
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

/** Side by side at the top left of an open lane (its right side may be out of view); on a step or a collapsed lane, over the top edge, with the skippable ones on the right. */
function desenhar(grupo: SVGGraphicsElement, selos: readonly Selo[], caixa: { x: number; y: number; width: number }): void {
  const aberta = grupo.classList.contains('cluster');
  const larguraDe = (selo: Selo): number => Math.max(ALTURA + 4, Math.round(selo.texto.length * 7.2 + 18));
  const total = selos.reduce((soma, s) => soma + larguraDe(s) + 6, 0);
  // In a narrow lane the two would touch: the one on the left goes out over the edge.
  let x = caixa.x + (aberta ? 8 : Math.min(8, caixa.width - total));
  for (const selo of selos) {
    const largura = larguraDe(selo);
    const aDireita = !aberta && selo.tipo === 'dispensavel';
    const g = noDesenho(grupo.ownerDocument, selo, aDireita ? caixa.x + caixa.width - largura - 6 : x, aberta ? caixa.y + 8 : caixa.y - ALTURA / 2, largura);
    g.setAttribute('data-selo-de', chaveDe([selo]));
    grupo.append(g);
    x += largura + 6;
  }
}

const SEM_CAIXA = { x: 0, y: 0, width: 0 };

/** Box of a shape in the space of its group: `getBBox` leaves out the shift the shape itself carries (the diamond of a gateway has one). */
function caixaDe(forma: SVGGraphicsElement): { x: number; y: number; width: number } {
  const { x, y, width } = forma.getBBox?.() ?? SEM_CAIXA;
  const proprias = forma.tagName === 'g' ? undefined : forma.transform?.baseVal;
  let [dx, dy] = [0, 0];
  for (let i = 0; i < (proprias?.numberOfItems ?? 0); i++) {
    const { e, f } = (proprias as SVGTransformList).getItem(i).matrix;
    dx += e;
    dy += f;
  }
  return { x: x + dx, y: y + dy, width };
}

/** `passos` marks the steps and `etapas` the lanes. What is in neither map loses its marks. */
export function mostrarContagem(
  raiz: HTMLElement,
  palco: HTMLElement,
  raias: readonly string[],
  etapas: ReadonlyMap<string, MarcaDaEtapa>,
  passos: ReadonlyMap<string, MarcaDoPasso>,
  t: Traduzir,
): void {
  const doc = raiz.ownerDocument;
  const conhecidas = new Set(raias);
  const escrever = (el: Element, selos: Selo[]): void => {
    if (!mudou(el, selos)) return;
    for (const velho of atuais(el)) velho.remove();
    for (const selo of selos) {
      const novo = noTexto(doc, selo);
      novo.dataset.seloDe = chaveDe([selo]);
      el.append(novo);
    }
  };
  for (const aba of raiz.querySelectorAll<HTMLElement>('[role="tab"][data-view^="raia:"]')) {
    const etapa = etapas.get((aba.dataset.view ?? '').slice('raia:'.length));
    aba.toggleAttribute('data-fora', etapa?.fora === true);
    escrever(aba, selosDaEtapa(etapa, t, true));
  }
  for (const h of palco.querySelectorAll<HTMLElement>('[data-flow-raia] > h3'))
    escrever(h, selosDaEtapa(etapas.get(h.parentElement?.dataset.flowRaia ?? ''), t, false));
  const noSvg: Array<{ grupo: SVGGraphicsElement; selos: Selo[] }> = [];
  for (const no of palco.querySelectorAll('[data-id]')) {
    const id = (no.getAttribute('data-id') ?? '').replace(/^cluster:/, '');
    const selos = conhecidas.has(id) ? selosDaEtapa(etapas.get(id), t, false) : selosDoPasso(passos.get(id), t);
    if (no.namespaceURI !== SVG) {
      if (!conhecidas.has(id)) escrever(no, selos);
    } else if (mudou(no, selos)) noSvg.push({ grupo: no as SVGGraphicsElement, selos });
  }
  // Every box is read before the first write: reading one after a change makes the browser lay out the whole drawing again.
  const caixas = noSvg.map(({ grupo, selos }) => {
    if (!selos.length) return SEM_CAIXA;
    const forma = grupo.querySelector<SVGGraphicsElement>(':scope > rect, :scope > polygon, :scope > path, :scope > g:not(.flow-contagem, .flow-selos)');
    return caixaDe(forma ?? grupo);
  });
  noSvg.forEach(({ grupo, selos }, i) => {
    for (const velho of atuais(grupo)) velho.remove();
    desenhar(grupo, selos, caixas[i] ?? SEM_CAIXA);
    if (!conhecidas.has((grupo.getAttribute('data-id') ?? '').replace(/^cluster:/, ''))) return; // the caller describes the steps
    if (selos.length) grupo.setAttribute('aria-description', selos.map((s) => s.lido).join(', '));
    else grupo.removeAttribute('aria-description');
  });
}
