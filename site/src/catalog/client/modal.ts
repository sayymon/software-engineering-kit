// SPDX-License-Identifier: MIT
// Summary modal of the Catalogo island: a plain click on an item or a tier card opens it with the description, use cases,
// features, alternatives, shortcuts and quick filter chips. A chip closes the modal and applies its Filtro (island.ts).
import type { ItemDoCatalogo } from '../render/catalog-api';
import { type BaseDaIlha, type OpcaoDaFaixa, textoDoCampo } from './base';
import { idDoGuiaDoPapel } from '@lib/common/papel';
import { el } from './dom';
import { CAMPO_DO_PAPEL, quemUsaOItem } from './papel';

export interface ModalDaIlha {
  readonly elemento: HTMLDialogElement;
  abrir(id: string, opcao?: OpcaoDaFaixa): void;
  destruir(): void;
}

/** Fields whose valores become quick filter chips in the modal, in this order. */
const CAMPOS_DOS_CHIPS = ['plataformas', 'linguagens', 'porte', 'segmentos', 'modeloContratacao'];

/** Steps listed per role; the rest is only counted. */
const PASSOS_POR_PAPEL = 3;

export function criarModal(base: BaseDaIlha, aoFiltroRapido: (ev: Event) => void, papeisEscolhidos: () => readonly string[]): ModalDaIlha {
  const { doc, t, engine, rotulos } = base;
  const modal = doc.createElement('dialog');
  modal.className = 'catalog-modal';
  modal.dataset.catalogModal = '';

  const secaoDoModal = (titulo: string, refs: Array<{ nome: string; url?: string }> | undefined): HTMLElement | undefined => {
    if (!refs?.length) return undefined;
    const secao = el(doc, 'section');
    const ul = el(doc, 'ul', 'catalog-modal__lista');
    for (const r of refs) {
      const li = el(doc, 'li');
      if (r.url) {
        const a = el(doc, 'a', undefined, r.nome);
        a.href = r.url;
        li.append(a);
      } else li.textContent = r.nome;
      ul.append(li);
    }
    secao.append(el(doc, 'h3', undefined, titulo), ul);
    return secao;
  };

  /** "Used by": one fold per role, with the steps (link to the flow, already in the role) and the category that links them. */
  const usadaPor = (item: ItemDoCatalogo | undefined, escolhidos: readonly string[]): HTMLElement | undefined => {
    const todos = item ? quemUsaOItem(engine, item) : [];
    const escolhido = (p: { papel: string }): boolean => escolhidos.includes(p.papel);
    // The role the reader chose comes first and open; the others stay folded.
    const papeis = [...todos.filter(escolhido), ...todos.filter((p) => !escolhido(p))];
    if (!papeis.length) return undefined;
    const secao = el(doc, 'section');
    secao.dataset.catalogUsadaPor = '';
    secao.append(el(doc, 'h3', undefined, t('catalog.usedBy')), el(doc, 'p', 'muted', t('catalog.role.hint')));
    for (const { papel, passos } of papeis) {
      const dobra = doc.createElement('details');
      dobra.open = escolhidos.includes(papel);
      const ul = el(doc, 'ul', 'catalog-modal__passos');
      for (const p of passos.slice(0, PASSOS_POR_PAPEL)) {
        const a = el(doc, 'a', undefined, p.rotulo);
        a.href = `${p.url}#no=${p.passo}&papel=${idDoGuiaDoPapel(papel)}`;
        const li = el(doc, 'li');
        li.append(
          a,
          ' ',
          el(doc, 'span', 'muted', t('catalog.usedBy.reason', { demand: p.nome, category: engine.itens.get(p.categoria)?.nome ?? p.categoria })),
        );
        ul.append(li);
      }
      const resto = passos.length - PASSOS_POR_PAPEL;
      if (resto > 0) ul.append(el(doc, 'li', 'muted', t('catalog.usedBy.more', { n: resto })));
      dobra.append(el(doc, 'summary', undefined, `${rotulos.valor(CAMPO_DO_PAPEL, papel)} (${passos.length})`), ul);
      secao.append(dobra);
    }
    return secao;
  };

  const valorPill = (host: HTMLElement, campo: string, valor: string): void => {
    const label = rotulos.valor(campo, valor);
    const b = el(doc, 'button', 'catalog-chip catalog-chip--filter', label);
    b.type = 'button';
    b.dataset.catalogQuickFilter = campo;
    b.dataset.valor = valor;
    const definicao = engine.modelo.facetas.find((f) => f.campo === campo);
    b.setAttribute('aria-label', t('catalog.filter.add', { field: definicao ? rotulos.faceta(definicao) : textoDoCampo(campo), value: label }));
    host.append(b);
  };

  const opcoesDeFacetas = (facetas: Record<string, string[]>): HTMLElement => {
    const chips = el(doc, 'div', 'catalog-card__chips');
    for (const campo of CAMPOS_DOS_CHIPS) {
      for (const valor of facetas[campo] ?? []) valorPill(chips, campo, valor);
    }
    return chips;
  };

  function abrir(id: string, opcao?: OpcaoDaFaixa): void {
    const item: ItemDoCatalogo | undefined = engine.itens.get(id);
    const nome = item?.nome ?? opcao?.nome;
    if (!nome) return;
    const fechar = el(doc, 'button', 'catalog-modal__fechar', t('catalog.modal.close'));
    fechar.type = 'button';
    fechar.addEventListener('click', () => modal.close?.());
    const titulo = el(doc, 'h2', undefined, nome);
    titulo.id = 'catalog-modal-titulo';
    modal.setAttribute('aria-labelledby', titulo.id);
    const partes: Node[] = [fechar, titulo];
    const empresa = item?.detalhe?.empresa ?? opcao?.empresa;
    if (empresa) partes.push(el(doc, 'p', 'catalog-modal__empresa', empresa));
    const texto = opcao?.resumo || item?.resumo || item?.descricao;
    partes.push(el(doc, 'p', undefined, texto || t('catalog.modal.nodescription')));
    for (const s of [
      secaoDoModal(t('catalog.usecases'), item?.detalhe?.casosDeUso),
      usadaPor(item, papeisEscolhidos()),
      secaoDoModal(t('catalog.features'), item?.detalhe?.funcionalidades),
      secaoDoModal(t('catalog.alternatives'), item?.detalhe?.alternativas),
      secaoDoModal(
        t('catalog.shortcuts.label'),
        (item?.atalhos ?? opcao?.atalhos)?.filter((x) => x.tipo !== 'empresa'),
      ),
    ])
      if (s) partes.push(s);
    const facetas = opcao?.facetas ?? item?.facetas;
    if (facetas) partes.push(opcoesDeFacetas(facetas));
    const url = item?.url ?? opcao?.url ?? opcao?.urlExterna;
    if (url) {
      const a = el(doc, 'a', 'catalog-modal__abrir', t(item?.url || opcao?.url ? 'catalog.modal.open' : 'catalog.modal.external'));
      a.href = url;
      if (!item?.url && !opcao?.url) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      partes.push(a);
    }
    modal.replaceChildren(...partes);
    if (!modal.open) modal.showModal?.();
  }

  const aoClicar = (ev: MouseEvent): void => {
    if (ev.target === modal) modal.close?.();
    else if ((ev.target as Element).closest('[data-catalog-quick-filter]')) {
      modal.close?.();
      aoFiltroRapido(ev);
    }
  };
  modal.addEventListener('click', aoClicar);

  return {
    elemento: modal,
    abrir,
    destruir() {
      modal.removeEventListener('click', aoClicar);
      if (modal.open) modal.close?.();
    },
  };
}
