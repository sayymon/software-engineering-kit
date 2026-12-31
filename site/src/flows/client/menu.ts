// SPDX-License-Identifier: MIT
// The menu of a demand (spec variantes-e-fluxos-3d) in its three forms: a column beside the drawing on wide screens, a panel that
// rises from the bottom on narrow ones, and a drawer over the expanded stage. It is one element that changes form, never modal: the
// drawing stays in view and answers to it.
type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

export const LARGA = '(min-width: 64rem)';
const CHAVE_RECOLHIDO = 'software-engineering-kit:menu-recolhido';

export interface MenuDaDemanda {
  /** Buttons for the toolbar and for the bar that floats over the expanded stage. */
  readonly botoes: { barra: HTMLButtonElement; flutuante: HTMLButtonElement };
  /** The stage entered or left the expanded screen. */
  aoExpandir(expandido: boolean): void;
  /** How many answers were given: the closed menu says it. */
  contar(respostas: number): void;
  /** Closes the panel or the drawer; the column stays. */
  fecharPainel(): void;
  destruir(): void;
}

/** Storage can be blocked (private mode): the choice then lasts only for this page. */
function lerRecolhido(win: Window): boolean {
  try {
    return win.localStorage.getItem(CHAVE_RECOLHIDO) === '1';
  } catch {
    return false;
  }
}
function guardarRecolhido(win: Window, valor: boolean): void {
  try {
    if (valor) win.localStorage.setItem(CHAVE_RECOLHIDO, '1');
    else win.localStorage.removeItem(CHAVE_RECOLHIDO);
  } catch {
    /* only for this page */
  }
}

export function montarMenu(menu: HTMLElement, t: Traduzir, win: Window = window): MenuDaDemanda {
  const doc = menu.ownerDocument;
  const larga = win.matchMedia?.(LARGA);
  let recolhido = lerRecolhido(win);
  let aberto = false;
  let expandido = false;
  let total = 0;

  const botao = (): HTMLButtonElement => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.dataset.menuBotao = '';
    b.setAttribute('aria-controls', menu.id);
    return b;
  };
  const barra = botao();
  const flutuante = botao();
  flutuante.classList.add('flow-zoom__menu');
  const fechar = menu.querySelector<HTMLButtonElement>('[data-menu-fechar]');
  const titulo = menu.querySelector<HTMLElement>('h2');
  if (titulo) titulo.tabIndex = -1;

  const coluna = (): boolean => !expandido && (larga?.matches ?? true);
  const mostrar = (): void => {
    const emColuna = coluna();
    const visivel = emColuna ? !recolhido : aberto;
    menu.dataset.forma = emColuna ? 'coluna' : expandido ? 'gaveta' : 'painel';
    menu.hidden = !visivel;
    // The page follows by attribute: a `:has()` on an ancestor of the drawing is checked again for each piece Mermaid adds, and the
    // full diagram took three times longer to draw.
    for (const e of [menu.parentElement, menu.closest<HTMLElement>('main')]) e?.setAttribute('data-menu', visivel ? (menu.dataset.forma ?? '') : 'fechado');
    if (fechar) fechar.hidden = emColuna;
    const rotulo = emColuna && visivel ? t('flow.menu.recolher') : total ? t('flow.menu.configurar.n', { n: total }) : t('flow.menu.configurar');
    for (const b of [barra, flutuante]) {
      b.textContent = rotulo;
      b.setAttribute('aria-expanded', String(visivel));
    }
  };
  /** The button in view: beside the drawing, or in the toolbar when the role list takes the place of the drawing. */
  const naTela = (): HTMLButtonElement | undefined => [flutuante, barra].find((b) => b.getClientRects().length > 0);
  const fecharPainel = (): void => {
    if (coluna() || !aberto) return;
    const comFoco = menu.contains(doc.activeElement);
    aberto = false;
    mostrar();
    if (comFoco) naTela()?.focus({ preventScroll: true });
  };
  const alternar = (): void => {
    if (coluna()) {
      recolhido = !recolhido;
      guardarRecolhido(win, recolhido);
      mostrar();
    } else if (aberto) fecharPainel();
    else {
      aberto = true;
      mostrar();
      titulo?.focus({ preventScroll: true });
      if (!expandido) menu.closest('.flow-app')?.querySelector('[data-flow-stage]')?.scrollIntoView?.({ block: 'start' }); // the drawing goes up to the space the panel leaves free
    }
  };
  const aoTeclar = (ev: KeyboardEvent): void => {
    if (ev.key !== 'Escape' || coluna() || !aberto) return;
    ev.preventDefault();
    ev.stopPropagation(); // the first Esc closes the menu; the next one leaves the expanded screen
    fecharPainel();
  };
  const aoMudarLargura = (): void => {
    aberto = false;
    mostrar();
  };
  barra.addEventListener('click', alternar);
  flutuante.addEventListener('click', alternar);
  fechar?.addEventListener('click', fecharPainel);
  menu.addEventListener('keydown', aoTeclar);
  larga?.addEventListener('change', aoMudarLargura);
  mostrar();

  return {
    botoes: { barra, flutuante },
    aoExpandir(valor) {
      expandido = valor;
      aberto = false;
      mostrar();
    },
    contar(n) {
      total = n;
      mostrar();
    },
    fecharPainel,
    destruir() {
      fechar?.removeEventListener('click', fecharPainel);
      menu.removeEventListener('keydown', aoTeclar);
      larga?.removeEventListener('change', aoMudarLargura);
      barra.remove();
      flutuante.remove();
    },
  };
}
