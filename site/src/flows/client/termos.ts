// SPDX-License-Identifier: MIT
// Glossary inside the task panel (spec glossario-de-engenharia, Requirements 4 and 6): the hint of the letters R, A, C and I and the
// link on the first mention of each term. Everything enters by `createElement` and `textContent`.
import { criarLigador, ligarPrimeiraMencao, SEM_LIGACAO, type Ligador, type Termo } from '@lib/common/glossario';
import type { ContextoDoModal } from './modal';
import { el } from './modal-dom';

let proxima = 0;

/**
 * Letter of the RACI as a button that opens its meaning beside it. It works by click, touch and keyboard, and Esc closes the hint
 * without closing the panel.
 */
export function letraRaci(doc: Document, ctx: ContextoDoModal, letra: string): Node[] {
  const botao = el(doc, 'button', 'flow-modal__raci', letra);
  botao.type = 'button';
  botao.dataset.raci = letra;
  botao.setAttribute('aria-label', ctx.t(`flow.modal.raci.${letra}`));
  const dica = el(doc, 'span', 'flow-modal__dica');
  dica.id = `raci-dica-${proxima++}`;
  dica.hidden = true;
  const link = el(doc, 'a', undefined, ctx.t('flow.modal.raci.link'));
  link.dataset.termo = 'matriz_raci';
  link.hidden = true;
  dica.append(`${ctx.t(`flow.modal.raci.${letra}`)}: ${ctx.t(`flow.modal.raci.${letra}.dica`)} `, link);
  botao.setAttribute('aria-controls', dica.id);
  const mostrar = (aberta: boolean): void => {
    dica.hidden = !aberta;
    botao.setAttribute('aria-expanded', String(aberta));
  };
  mostrar(false);
  botao.addEventListener('click', () => mostrar(dica.hidden !== false));
  const aoTeclar = (ev: KeyboardEvent): void => {
    if (ev.key !== 'Escape' || dica.hidden) return;
    ev.preventDefault();
    ev.stopPropagation();
    mostrar(false);
    botao.focus();
  };
  botao.addEventListener('keydown', aoTeclar);
  dica.addEventListener('keydown', aoTeclar);
  return [botao, dica];
}

export type TermosDoPainel = { ligador: Ligador<Termo> | undefined; porId: ReadonlyMap<string, Termo> };

export async function carregarTermos(url: string): Promise<TermosDoPainel> {
  const r = await fetch(url, { credentials: 'same-origin' });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const { termos } = (await r.json()) as { termos: Termo[] };
  return { ligador: criarLigador(termos), porId: new Map(termos.map((t) => [t.id, t])) };
}

/** Sections written as prose. The others list names of steps, artifacts and roles, which are not a mention of the term. */
const TEXTO_CORRIDO = ['resumo', 'fazer', 'evitar'].map((s) => `[data-flow-secao="${s}"]`).join(',');

/** Links the first mention of each term in the prose of the panel and gives the address to the links that name a term. */
export function ligarTermos(raiz: HTMLElement, { ligador, porId }: TermosDoPainel): void {
  const doc = raiz.ownerDocument;
  for (const a of raiz.querySelectorAll<HTMLAnchorElement>('a[data-termo]')) {
    const termo = porId.get(a.dataset.termo ?? '');
    if (!termo) continue;
    a.href = termo.url;
    a.hidden = false;
  }
  if (!ligador) return;
  const ja = new Set<string>();
  const visitar = (no: Node): void => {
    if (no.nodeType === 3) {
      const texto = no.textContent ?? '';
      const pedacos = ligarPrimeiraMencao(texto, ligador, ja);
      if (!pedacos.some((p) => typeof p !== 'string')) return;
      (no as ChildNode).replaceWith(
        ...pedacos.map((p) => {
          if (typeof p === 'string') return doc.createTextNode(p);
          const a = el(doc, 'a', 'termo', p.texto);
          a.href = p.termo.url;
          return a;
        }),
      );
    } else if (no.nodeType === 1 && !SEM_LIGACAO.has((no as Element).tagName.toLowerCase())) {
      for (const filho of [...no.childNodes]) visitar(filho);
    }
  };
  for (const secao of raiz.querySelectorAll(TEXTO_CORRIDO)) visitar(secao);
}
