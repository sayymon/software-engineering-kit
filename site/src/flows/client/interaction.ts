// SPDX-License-Identifier: MIT
// Interaction of the Diagrama (Requirements 3.2 to 3.11): click (up to 3 px of movement) opens the Nó, a longer drag pans the area
// with the `grabbing` cursor and opens nothing, arrows scroll the area (or move focus between Nós), Ctrl/Cmd + wheel zooms (a plain
// wheel keeps scrolling the page), zoom buttons, the expanded-screen toggle (a fixed overlay over the viewport, Esc leaves it),
// a gesture help text tied by `aria-describedby`, Enter/Space on a focused Nó.
// Independent of the island: it receives the scroll container (the stage), a translator and, optionally, a callback. Opening a Nó
// emits `CustomEvent('flow:abrir-no', { detail: { id }, bubbles: true })` on the container (the modal listens to it, phase 7).
// Zoom is kept in this module and re-applied to every svg the Renderizador draws, so it survives a redraw. It only changes the
// svg width: `data-id`, focus and selection are untouched.
// `aplicarPerspectiva` follows the Perspectiva in force: `texto` hides the zoom buttons (there is no svg to scale) and swaps the
// gesture help; the expanded-screen toggle stays for every Perspectiva.

export const LIMITE_DE_CLIQUE_PX = 3;
export const ZOOM_MIN = 0.25;
export const ZOOM_MAX = 3;
/**
 * Spec correcoes-da-avaliacao, D08: the zoom a View opens with never goes below this. The node labels are 16 px at 100%, so
 * 62.5% keeps them at 10 px, the smallest size that still reads; a larger drawing opens readable and scrolls.
 */
export const ZOOM_PISO_LEGIVEL = 0.625;
/** Narrower than this, the 3D does not open as far away as "Ajustar" goes: on a phone the cards would be too small to touch. */
const PALCO_ESTREITO_PX = 600;
const ZOOM_PISO_NO_CELULAR = 0.35;
const PASSO_ZOOM = 1.2;
const PASSO_ROLAGEM_PX = 60;
export const EVENTO_ABRIR_NO = 'flow:abrir-no';
/** Asks the panel for something that is not a step, such as an artifact: `detail` is `{ tipo, id }`. */
export const EVENTO_ABRIR_ITEM = 'flow:abrir-item';
/** A collapsed Cluster_de_Raia was activated (click or Enter/Space): `detail.raia` is the lane id (Requirement 20.3, 20.11). */
export const EVENTO_EXPANDIR_RAIA = 'flow:expandir-raia';
/** The label of an expanded lane was clicked: open the View `raia:<id>` (Requirement 4.3). */
export const EVENTO_ABRIR_RAIA = 'flow:abrir-raia';
/** The zoom changed. A Perspectiva without an svg (the 3D one) listens to it and moves its camera. */
export const EVENTO_ZOOM = 'flow:zoom';
export interface DetalheDoZoom {
  zoom: number;
  /** A view was opened or fitted: go to the start of the drawing. */
  abrir: boolean;
}
const PREFIXO_CLUSTER = 'cluster:';
/** Perspectives the help text knows: `texto` swaps it. Anything else keeps the diagram help. */
export const PERSPECTIVA_TEXTO = 'texto';

const SELETOR_NO = '[data-id][role="button"]';

export type TraduzirInteracao = (chave: string, vars?: Record<string, string | number>) => string;

export interface OpcoesDeInteracao {
  t: TraduzirInteracao;
  /** Called besides the event, when given. */
  aoAbrirNo?: (id: string) => void;
  /** The stage entered or left the expanded screen. */
  aoExpandir?: (expandido: boolean) => void;
}

export interface InteracaoMontada {
  zoom(): number;
  definirZoom(valor: number): void;
  /** Zoom that shows the whole drawing: the width of the stage and the visible height of the window, never above 100%. */
  ajustarATela(): void;
  /** Zoom a View opens with: the width of the stage, never above 100% nor below the readable floor (D08). */
  abrirLegivel(): void;
  /** True while the stage covers the viewport (the "tela expandida" mode). */
  expandido(): boolean;
  /** Covers the viewport with the stage (`true`) or returns it to its place in the page (`false`). */
  definirExpandido(valor: boolean): void;
  /** Adapts the controls to the Perspectiva in force (`texto` hides the zoom buttons and swaps the help). */
  aplicarPerspectiva(perspectiva: string): void;
  destruir(): void;
}

const limitar = (v: number): number => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, v));

function larguraBase(svg: SVGSVGElement): number {
  const cache = Number(svg.dataset.flowBase);
  if (cache > 0) return cache;
  svg.style.width = '';
  svg.style.maxWidth = 'none';
  let largura = svg.getBoundingClientRect().width;
  if (!(largura > 0)) largura = svg.viewBox?.baseVal?.width || Number.parseFloat(svg.getAttribute('width') ?? '') || 0;
  if (largura > 0) svg.dataset.flowBase = String(largura);
  return largura;
}

function aplicarZoomAoSvg(svg: SVGSVGElement, zoom: number): void {
  if (zoom === 1) {
    svg.style.width = '';
    svg.style.maxWidth = '';
    return;
  }
  const base = larguraBase(svg);
  if (base > 0) {
    svg.style.maxWidth = 'none';
    svg.style.width = `${Math.round(base * zoom)}px`;
  }
}

export function montarInteracao(palco: HTMLElement, opcoes: OpcoesDeInteracao): InteracaoMontada {
  const { t } = opcoes;
  const doc = palco.ownerDocument;
  let zoom = 1;
  let emTelaExpandida = false;

  // --- help text and zoom buttons (outside the stage: a redraw replaces the stage children) ---
  const ajuda = doc.createElement('p');
  ajuda.className = 'flow-ajuda muted';
  ajuda.id = `${palco.id || 'flow-stage'}-ajuda`;
  ajuda.textContent = t('flow.gestures.help');
  const barra = doc.createElement('div');
  barra.className = 'flow-zoom';
  const grupoZoom = doc.createElement('span');
  grupoZoom.className = 'flow-zoom__botoes';
  grupoZoom.setAttribute('role', 'group');
  grupoZoom.setAttribute('aria-label', t('flow.zoom.group'));
  const botao = (acao: string, texto: string, rotulo: string): HTMLButtonElement => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.dataset.flowZoom = acao;
    b.textContent = texto;
    b.setAttribute('aria-label', rotulo);
    return b;
  };
  const menos = botao('menos', '−', t('flow.zoom.out'));
  const reset = botao('reset', '100%', t('flow.zoom.reset'));
  const mais = botao('mais', '+', t('flow.zoom.in'));
  const ajustar = botao('ajustar', t('flow.zoom.ajustar'), t('flow.zoom.ajustar.rotulo'));
  grupoZoom.append(menos, reset, mais, ajustar);
  // "Tela expandida": the stage covers the viewport (a fixed overlay, so it also works where the Fullscreen API is not
  // available), Esc and the button itself leave it, and the controls float over the stage.
  const expandir = doc.createElement('button');
  expandir.type = 'button';
  expandir.dataset.flowExpandir = '';
  expandir.textContent = t('flow.expandir');
  expandir.setAttribute('aria-label', t('flow.expandir.rotulo'));
  expandir.setAttribute('aria-pressed', 'false');
  barra.append(grupoZoom, expandir);
  palco.before(barra, ajuda);
  const descrevia = palco.getAttribute('aria-describedby');
  palco.setAttribute('aria-describedby', [descrevia, ajuda.id].filter(Boolean).join(' '));

  const avisarZoom = (abrir: boolean): void => {
    palco.dispatchEvent(new CustomEvent<DetalheDoZoom>(EVENTO_ZOOM, { detail: { zoom, abrir } }));
  };
  /** Size of a drawing that is not an svg, at 100%: the 3D scene writes it on its root. */
  const cena = (): { largura: number; altura: number } | undefined => {
    const d = palco.querySelector<HTMLElement>('[data-cena-largura]')?.dataset;
    return d && palco.clientWidth > 0 ? { largura: Number(d.cenaLargura), altura: Number(d.cenaAltura) } : undefined;
  };
  const mostrarZoom = (): void => {
    reset.textContent = `${Math.round(zoom * 100)}%`;
    menos.disabled = zoom <= ZOOM_MIN;
    mais.disabled = zoom >= ZOOM_MAX;
  };
  const aplicarZoom = (): void => {
    palco.querySelectorAll<SVGSVGElement>('svg').forEach((svg) => {
      if (svg.closest('.flow-erro')) return;
      aplicarZoomAoSvg(svg, zoom);
    });
  };
  const definirZoom = (valor: number): void => {
    const novo = limitar(valor);
    if (novo === zoom) return;
    // Keep the center of the viewport at the same point of the drawing.
    const cx = (palco.scrollLeft + palco.clientWidth / 2) / (palco.scrollWidth || 1);
    const cy = (palco.scrollTop + palco.clientHeight / 2) / (palco.scrollHeight || 1);
    zoom = novo;
    aplicarZoom();
    mostrarZoom();
    avisarZoom(false);
    palco.scrollLeft = cx * palco.scrollWidth - palco.clientWidth / 2;
    palco.scrollTop = cy * palco.scrollHeight - palco.clientHeight / 2;
  };
  mostrarZoom();

  const zoomQueCabe = (c: { largura: number; altura: number }): number =>
    limitar(Math.min(1, palco.clientWidth / c.largura, palco.clientHeight / c.altura) * 0.94);
  const ajustarATela = (): void => {
    const c = cena();
    if (c) {
      zoom = zoomQueCabe(c);
      mostrarZoom();
      avisarZoom(true);
      return;
    }
    const svg = [...palco.querySelectorAll<SVGSVGElement>('svg')].find((x) => !x.closest('.flow-erro'));
    // Without layout (a hidden stage, or a test document) there is nothing to measure: the zoom stays as it is.
    if (!svg || !(palco.clientWidth > 0)) return;
    svg.removeAttribute('data-flow-base');
    const base = larguraBase(svg);
    const vb = svg.viewBox?.baseVal;
    if (!(base > 0) || !vb || !(vb.width > 0)) return;
    const altura = base * (vb.height / vb.width);
    const topo = Math.max(0, palco.getBoundingClientRect().top);
    const larguraLivre = palco.clientWidth - 24;
    const alturaLivre = Math.max(240, (doc.defaultView?.innerHeight ?? 800) - Math.min(topo, 160) - 48);
    zoom = limitar(Math.min(1, larguraLivre / base, alturaLivre / altura));
    aplicarZoom();
    mostrarZoom();
    palco.scrollLeft = 0;
    palco.scrollTop = 0;
  };

  const abrirLegivel = (): void => {
    const c = cena();
    if (c) {
      // The scene opens as "Ajustar" leaves it (owner request, 2026-12-30): most of the flow in sight, and the active step grows to be read.
      zoom = Math.max(zoomQueCabe(c), palco.clientWidth < PALCO_ESTREITO_PX ? ZOOM_PISO_NO_CELULAR : ZOOM_MIN);
      mostrarZoom();
      avisarZoom(true);
      return;
    }
    const svg = [...palco.querySelectorAll<SVGSVGElement>('svg')].find((x) => !x.closest('.flow-erro'));
    if (!svg || !(palco.clientWidth > 0)) return;
    svg.removeAttribute('data-flow-base');
    const base = larguraBase(svg);
    if (!(base > 0)) return;
    zoom = limitar(Math.max(ZOOM_PISO_LEGIVEL, Math.min(1, (palco.clientWidth - 24) / base)));
    aplicarZoom();
    mostrarZoom();
    palco.scrollLeft = 0;
    palco.scrollTop = 0;
  };

  const aoZoomClicar = (ev: Event): void => {
    const b = (ev.target as Element).closest<HTMLElement>('[data-flow-zoom]');
    if (!b) return;
    const acao = b.dataset.flowZoom;
    if (acao === 'mais') definirZoom(zoom * PASSO_ZOOM);
    else if (acao === 'menos') definirZoom(zoom / PASSO_ZOOM);
    else if (acao === 'ajustar') ajustarATela();
    else definirZoom(1);
  };
  barra.addEventListener('click', aoZoomClicar);

  // --- tela expandida: the stage covers the viewport, the controls float over it ---
  const definirExpandido = (valor: boolean): void => {
    if (valor === emTelaExpandida) return;
    emTelaExpandida = valor;
    palco.classList.toggle('flow-stage--expandido', valor);
    barra.classList.toggle('flow-zoom--flutuante', valor);
    ajuda.classList.toggle('flow-ajuda--flutuante', valor);
    expandir.textContent = t(valor ? 'flow.expandir.sair' : 'flow.expandir');
    expandir.setAttribute('aria-label', t(valor ? 'flow.expandir.sair.rotulo' : 'flow.expandir.rotulo'));
    expandir.setAttribute('aria-pressed', String(valor));
    opcoes.aoExpandir?.(valor);
    if (valor)
      palco.focus(); // the stage owns the keyboard: Esc leaves the mode
    else expandir.focus();
  };
  const aoExpandirClicar = (): void => definirExpandido(!emTelaExpandida);
  expandir.addEventListener('click', aoExpandirClicar);
  // Esc leaves the expanded screen. Only when the focus is inside the stage or its bar: the modal (a dialog outside it) keeps its own Esc.
  const aoTeclarDoc = (ev: KeyboardEvent): void => {
    if (ev.key !== 'Escape' || !emTelaExpandida) return;
    if (!palco.contains(doc.activeElement) && !barra.contains(doc.activeElement)) return;
    ev.preventDefault();
    definirExpandido(false);
  };
  doc.addEventListener('keydown', aoTeclarDoc);

  // A redraw replaces the svg (inside the Perspectiva container, not as a direct child of the stage): apply the current zoom to the new one.
  // `aplicarZoom` only writes `style`, which a `childList` observer does not see, so it cannot loop.
  const observador = new MutationObserver(() => {
    if (zoom !== 1) aplicarZoom();
  });
  observador.observe(palco, { childList: true, subtree: true });

  // --- opening a Nó ---
  const abrir = (id: string): void => {
    // A collapsed Cluster_de_Raia is not a Nó: it expands in place and never reaches the playbook modal.
    if (id.startsWith(PREFIXO_CLUSTER)) {
      palco.dispatchEvent(new CustomEvent(EVENTO_EXPANDIR_RAIA, { detail: { raia: id.slice(PREFIXO_CLUSTER.length) }, bubbles: true }));
      return;
    }
    palco.dispatchEvent(new CustomEvent(EVENTO_ABRIR_NO, { detail: { id }, bubbles: true }));
    opcoes.aoAbrirNo?.(id);
  };
  const rotuloDeRaiaDe = (alvo: EventTarget | null): string | null => {
    if (!(alvo instanceof Element) || !alvo.closest('.cluster-label')) return null;
    return alvo.closest('g.cluster[data-id]')?.getAttribute('data-id') ?? null;
  };
  const noDe = (alvo: EventTarget | null): HTMLElement | null => (alvo instanceof Element ? (alvo.closest(SELETOR_NO) as HTMLElement | null) : null);

  // --- pointer: click up to 3 px, drag beyond it pans ---
  let gesto: { id: number; x: number; y: number; esq: number; topo: number; noId: string | null; raiaId: string | null; arrastando: boolean } | undefined;
  let arrastouRecentemente = false;

  const aoApertar = (ev: PointerEvent): void => {
    if (ev.button !== 0 || gesto) return;
    gesto = {
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      esq: palco.scrollLeft,
      topo: palco.scrollTop,
      noId: noDe(ev.target)?.dataset.id ?? null,
      raiaId: rotuloDeRaiaDe(ev.target),
      arrastando: false,
    };
  };
  const aoMover = (ev: PointerEvent): void => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const dx = ev.clientX - gesto.x;
    const dy = ev.clientY - gesto.y;
    if (!gesto.arrastando) {
      if (Math.hypot(dx, dy) <= LIMITE_DE_CLIQUE_PX) return;
      gesto.arrastando = true;
      palco.classList.add('flow-stage--grabbing');
      palco.style.cursor = 'grabbing';
      try {
        palco.setPointerCapture?.(ev.pointerId);
      } catch {
        /* the pointer is gone: the drag still works with the events it gets */
      }
    }
    palco.scrollLeft = gesto.esq - dx;
    palco.scrollTop = gesto.topo - dy;
    ev.preventDefault();
  };
  const encerrar = (ev: PointerEvent, cancelado: boolean): void => {
    if (!gesto || ev.pointerId !== gesto.id) return;
    const g = gesto;
    gesto = undefined;
    if (g.arrastando) {
      palco.classList.remove('flow-stage--grabbing');
      palco.style.cursor = '';
      try {
        palco.releasePointerCapture?.(ev.pointerId);
      } catch {
        /* already released */
      }
      arrastouRecentemente = true;
      setTimeout(() => (arrastouRecentemente = false), 0);
      return;
    }
    if (cancelado) return;
    if (g.noId) abrir(g.noId);
    else if (g.raiaId) palco.dispatchEvent(new CustomEvent(EVENTO_ABRIR_RAIA, { detail: { raia: g.raiaId }, bubbles: true }));
  };
  const aoSoltar = (ev: PointerEvent): void => encerrar(ev, false);
  const aoCancelar = (ev: PointerEvent): void => encerrar(ev, true);
  // After a drag the browser still sends a `click` to the element under the pointer: swallow it.
  const aoClicarNativo = (ev: MouseEvent): void => {
    if (arrastouRecentemente) {
      ev.stopPropagation();
      ev.preventDefault();
    }
  };

  // --- wheel: only Ctrl/Cmd zooms, a plain wheel is left to the browser (scroll) ---
  const aoRoda = (ev: WheelEvent): void => {
    if (!ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    definirZoom(zoom * (ev.deltaY < 0 ? PASSO_ZOOM : 1 / PASSO_ZOOM));
  };

  // --- keyboard ---
  const aoTeclar = (ev: KeyboardEvent): void => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const no = noDe(ev.target);
    if (no && (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar')) {
      ev.preventDefault();
      if (no.dataset.id) abrir(no.dataset.id);
      return;
    }
    const direcao: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = direcao[ev.key];
    if (!d || (ev.target !== palco && !no)) return;
    ev.preventDefault();
    if (no) {
      const vizinho = vizinhoNaDirecao(palco, no, d);
      if (vizinho) {
        vizinho.focus();
        vizinho.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
        return;
      }
    }
    palco.scrollLeft += d[0] * PASSO_ROLAGEM_PX;
    palco.scrollTop += d[1] * PASSO_ROLAGEM_PX;
  };

  palco.addEventListener('pointerdown', aoApertar);
  palco.addEventListener('pointermove', aoMover);
  palco.addEventListener('pointerup', aoSoltar);
  palco.addEventListener('pointercancel', aoCancelar);
  palco.addEventListener('click', aoClicarNativo, true);
  palco.addEventListener('wheel', aoRoda, { passive: false });
  palco.addEventListener('keydown', aoTeclar);

  return {
    zoom: () => zoom,
    definirZoom,
    ajustarATela,
    abrirLegivel,
    expandido: () => emTelaExpandida,
    definirExpandido,
    aplicarPerspectiva(perspectiva: string) {
      const texto = perspectiva === PERSPECTIVA_TEXTO;
      grupoZoom.hidden = texto; // a text flow has no svg to scale
      ajuda.textContent = t(texto ? 'flow.gestures.help.texto' : perspectiva === '3d' ? 'flow.gestures.help.3d' : 'flow.gestures.help');
    },
    destruir() {
      palco.removeEventListener('pointerdown', aoApertar);
      palco.removeEventListener('pointermove', aoMover);
      palco.removeEventListener('pointerup', aoSoltar);
      palco.removeEventListener('pointercancel', aoCancelar);
      palco.removeEventListener('click', aoClicarNativo, true);
      palco.removeEventListener('wheel', aoRoda);
      palco.removeEventListener('keydown', aoTeclar);
      doc.removeEventListener('keydown', aoTeclarDoc);
      expandir.removeEventListener('click', aoExpandirClicar);
      barra.removeEventListener('click', aoZoomClicar);
      observador.disconnect();
      definirExpandido(false);
      barra.remove();
      ajuda.remove();
      palco.classList.remove('flow-stage--grabbing');
      palco.style.cursor = '';
      if (descrevia) palco.setAttribute('aria-describedby', descrevia);
      else palco.removeAttribute('aria-describedby');
    },
  };
}

/** Nearest Nó whose center lies in the arrow direction (a 90° cone), or null when there is none. */
export function vizinhoNaDirecao(palco: HTMLElement, atual: HTMLElement, [dx, dy]: [number, number]): HTMLElement | null {
  const centro = (e: Element): [number, number] => {
    const r = e.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const [cx, cy] = centro(atual);
  let melhor: HTMLElement | null = null;
  let menor = Infinity;
  for (const no of palco.querySelectorAll<HTMLElement>(SELETOR_NO)) {
    if (no === atual) continue;
    const [x, y] = centro(no);
    const along = (x - cx) * dx + (y - cy) * dy;
    const across = Math.abs((x - cx) * dy) + Math.abs((y - cy) * dx);
    if (along <= 0 || across > along) continue;
    const dist = along * along + across * across;
    if (dist < menor) {
      menor = dist;
      melhor = no;
    }
  }
  return melhor;
}
