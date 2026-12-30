// SPDX-License-Identifier: MIT
// Seletor de Perspectiva (Requirement 19.1, 19.3, 19.4, 19.5). Lists the registered Perspectivas (open registry, so a new one shows up
// without touching this file), keeps the choice in the Fragmento_de_Estado (`persp`) and in `localStorage`.
// Precedence: valid `persp` in the URL, then the stored choice, then the default. An unknown `persp` in the URL falls to the default.
import { icone } from './info';
import { PERSPECTIVAS, perspectivaPadrao } from './renderer';

/** Namespaced key: other pages of the same origin never read or clash with it. */
export const CHAVE_PERSPECTIVA = 'software-engineering-kit:flow:perspectiva';

type Armazenamento = Pick<Storage, 'getItem' | 'setItem'>;

/** `localStorage`, or undefined when the browser blocks it (private mode, disabled storage). Never throws. */
function armazenamento(win: Window): Armazenamento | undefined {
  try {
    return win.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

/** Stored Perspectiva id, only when it is registered now. Never throws. */
export function lerPerspectivaGuardada(win: Window = window): string | undefined {
  try {
    const v = armazenamento(win)?.getItem(CHAVE_PERSPECTIVA);
    return v && v in PERSPECTIVAS ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Stores the choice. Returns false when the storage is unavailable (the choice then lives only in the URL). */
export function guardarPerspectiva(id: string, win: Window = window): boolean {
  try {
    const a = armazenamento(win);
    if (!a) return false;
    a.setItem(CHAVE_PERSPECTIVA, id);
    return true;
  } catch {
    return false;
  }
}

/** True when the fragment carries a `persp` key at all (valid or not). */
export function fragmentoTemPersp(hash: string): boolean {
  const texto = hash.startsWith('#') ? hash.slice(1) : hash;
  return texto.split('&').some((p) => p.startsWith('persp=') && p.length > 'persp='.length);
}

/**
 * Perspectiva in force. `doEstado` is the (normalized) `persp` of the URL state. When the URL named a Perspectiva (`urlNomeou`) that is
 * not known, the default applies and the stored choice is ignored.
 */
export function perspectivaEfetiva(doEstado: string | undefined, urlNomeou: boolean, win: Window = window): string {
  if (doEstado && doEstado in PERSPECTIVAS) return doEstado;
  if (urlNomeou) return perspectivaPadrao(win.document);
  return lerPerspectivaGuardada(win) ?? perspectivaPadrao(win.document);
}

/** Option of the same selector that is not a drawing engine: the "Meus passos" list (`vista=passos`). It comes before "Texto". */
export const OPCAO_PASSOS = 'passos';

export interface SeletorDePerspectiva {
  elemento: HTMLElement;
  atualizar(id: string): void;
  /** The list needs a role: without one the option stays disabled. */
  permitirPassos(sim: boolean): void;
  destruir(): void;
}

/** Order of the icons: the ones not named here (a new engine) come at the end. */
const ORDEM = ['3d', 'mermaid', OPCAO_PASSOS, 'texto'];

/**
 * One icon per registered Perspectiva, beside the name of the demand (owner request, 2026-12-30). They are native radios: Tab enters the
 * group and the arrows change the option. The chosen one also shows its name; the others have it as a hint and for screen readers.
 */
export function criarSeletorDePerspectiva(doc: Document, t: (chave: string) => string, aoEscolher: (id: string) => void): SeletorDePerspectiva {
  const raiz = doc.createElement('fieldset');
  raiz.className = 'flow-persp';
  raiz.dataset.flowPersp = '';
  const titulo = doc.createElement('legend');
  titulo.className = 'sr-only';
  titulo.textContent = t('flow.persp.label');
  raiz.append(titulo);
  const posicao = (id: string): number => (ORDEM.includes(id) ? ORDEM.indexOf(id) : ORDEM.length);
  const ids = [...Object.keys(PERSPECTIVAS), OPCAO_PASSOS].sort((a, b) => posicao(a) - posicao(b));
  const opcoes = new Map<string, HTMLInputElement>();
  for (const id of ids) {
    const nome = t(`flow.persp.${id}`);
    const rotulo = doc.createElement('label');
    const radio = doc.createElement('input');
    radio.type = 'radio';
    radio.name = 'flow-perspectiva';
    radio.value = id;
    const texto = doc.createElement('span');
    texto.textContent = nome === `flow.persp.${id}` ? id : nome;
    rotulo.title = texto.textContent;
    rotulo.append(radio, icone(doc, id), texto);
    raiz.append(rotulo);
    opcoes.set(id, radio);
  }
  const aoMudar = (ev: Event): void => aoEscolher((ev.target as HTMLInputElement).value);
  raiz.addEventListener('change', aoMudar);
  return {
    elemento: raiz,
    atualizar(id) {
      const o = opcoes.get(id);
      if (o) o.checked = true;
    },
    permitirPassos(sim) {
      const o = opcoes.get(OPCAO_PASSOS);
      if (!o) return;
      o.disabled = !sim;
      const nome = t('flow.persp.passos');
      o.parentElement!.title = sim ? nome : `${nome}: ${t('flow.persp.passos.sem_papel')}`;
    },
    destruir() {
      raiz.removeEventListener('change', aoMudar);
      raiz.remove();
    },
  };
}
