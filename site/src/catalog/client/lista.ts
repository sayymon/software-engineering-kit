// SPDX-License-Identifier: MIT
// Results of the Catalogo island: the list drawn in windows (an IntersectionObserver extends it as the reader scrolls),
// the "nenhum item" state with its undo button and, in the category view, the folds for the other tools, the guides,
// the other content and the use cases of the listed items.
import { selosVisiveis } from '@lib/catalog/selos';
import type { ItemDoCatalogo } from '../render/catalog-api';
import type { BaseDaIlha } from './base';
import type { EngineDoCatalogo } from './contexto';
import { el } from './dom';

/** How many list items each render window draws (the IntersectionObserver extends it; without one, everything renders). */
export const JANELA = 120;

/** A category with at most this many tools opens its tool list by default; bigger ones stay folded. */
export const LIMITE_PARA_ABRIR = 20;

export interface AcoesDaLista {
  /** A plain click on an item or card asks for the summary modal. */
  abrir(id: string): void;
  /** The ids of the last result, redrawn when the window grows. */
  idsDoResultado(): readonly string[] | undefined;
}

export interface ListaDaIlha {
  /** The results column: category detail, list, folds and the "nenhum item" state. */
  readonly principal: HTMLElement;
  /** The undo button of the "nenhum item" state; island.ts fills its data with the Filtro to remove. */
  readonly desfazer: HTMLButtonElement;
  /**
   * Draws the ids from the first window, for the selected category (folds) or for the whole catalog. `nosPassos` are the items
   * used in the steps of the selected role, already in order: they open the list as a group of their own.
   */
  mostrar(ids: readonly string[], categoria: ItemDoCatalogo | undefined, nosPassos?: readonly string[]): void;
  destruir(): void;
}

/** Items marked as essential in some category. Without any declared essential, returns the whole list. */
export function filtrarEssenciais(engine: EngineDoCatalogo, ids: readonly string[]): string[] {
  // Seals are off the screen (spec recomendacao-e-selos, D18): the neutral rule is the whole list.
  if (!selosVisiveis('essencial')) return [...ids];
  const essenciais = new Set<string>();
  for (const item of engine.itens.values()) {
    if (item.tipo === 'categoria' && item.faixas) {
      for (const id of item.faixas.essenciais ?? []) essenciais.add(id);
    }
  }
  return essenciais.size ? ids.filter((id) => essenciais.has(id)) : [...ids];
}

export function criarLista(base: BaseDaIlha, detalheCategoria: HTMLElement, acoes: AcoesDaLista): ListaDaIlha {
  const { doc, t, engine, win } = base;
  let vivo = true;

  const lista = el(doc, 'ul', 'catalog-lista');
  lista.dataset.catalogList = '';

  const vazio = el(doc, 'p', 'catalog-vazio');
  vazio.dataset.catalogEmpty = '';
  vazio.hidden = true;
  vazio.append(el(doc, 'span', undefined, t('catalog.empty')));
  const desfazer = el(doc, 'button', 'catalog-desfazer', t('catalog.empty.undo'));
  desfazer.type = 'button';
  desfazer.dataset.catalogUndo = '';
  desfazer.hidden = true;
  vazio.append(desfazer);

  const sentinela = el(doc, 'div', 'catalog-sentinela');
  sentinela.dataset.catalogSentinel = '';
  sentinela.hidden = true;

  const principal = el(doc, 'section', 'catalog-main');
  principal.dataset.catalogMain = '';
  const tituloResultados = el(doc, 'h2', 'catalog-results-heading', t('catalog.results.title'));
  tituloResultados.dataset.catalogResultsHeading = '';
  const doPapel = el(doc, 'section', 'catalog-do-papel');
  doPapel.dataset.catalogNosPassos = '';
  doPapel.hidden = true;
  const doPapelTitulo = el(doc, 'h2', 'catalog-results-heading');
  const doPapelLista = el(doc, 'ul', 'catalog-lista');
  doPapel.append(doPapelTitulo, el(doc, 'p', 'muted', t('catalog.role.hint')), doPapelLista);
  // With a category selected the full list is folded under "Demais ferramentas"; use cases get their own fold.
  const demais = doc.createElement('details');
  demais.className = 'catalog-dobra';
  demais.dataset.catalogDemais = '';
  const demaisTitulo = el(doc, 'summary', undefined, t('catalog.others'));
  demais.append(demaisTitulo);
  const usos = doc.createElement('details');
  usos.className = 'catalog-dobra';
  usos.dataset.catalogUsos = '';
  const usosTitulo = el(doc, 'summary', undefined, t('catalog.usecases'));
  const usosLista = el(doc, 'ul', 'catalog-usos');
  usos.append(usosTitulo, usosLista);
  const dobraComLista = (marca: string): { dobra: HTMLDetailsElement; titulo: HTMLElement; ul: HTMLUListElement } => {
    const dobra = doc.createElement('details');
    dobra.className = 'catalog-dobra';
    dobra.dataset[marca] = '';
    dobra.hidden = true;
    const titulo = el(doc, 'summary');
    const ul = el(doc, 'ul', 'catalog-lista');
    dobra.append(titulo, ul);
    return { dobra, titulo, ul };
  };
  // One fold per type that carries meaning on its own. "Outros conteúdos" only holds what is left, and use cases are not
  // there: they are listed (once) in their own fold, together with the use cases the tools declare.
  const POR_TIPO = [
    { tipo: 'guia-pratico', chave: 'catalog.guides', marca: 'catalogGuias' },
    { tipo: 'stack', chave: 'catalog.stacks', marca: 'catalogStacks' },
    { tipo: 'modelo', chave: 'catalog.models', marca: 'catalogModelos' },
    { tipo: 'padrao', chave: 'catalog.patterns', marca: 'catalogPadroes' },
  ] as const;
  const dobrasPorTipo = POR_TIPO.map((d) => ({ ...d, ...dobraComLista(d.marca) }));
  const outros = dobraComLista('catalogOutros');
  const resultados = el(doc, 'div', 'catalog-results');
  resultados.append(lista, sentinela);
  principal.append(detalheCategoria, doPapel, tituloResultados, resultados, demais, ...dobrasPorTipo.map((d) => d.dobra), outros.dobra, usos, vazio);

  let janela = JANELA;
  let observador: IntersectionObserver | undefined;
  if (typeof win.IntersectionObserver === 'function') {
    observador = new win.IntersectionObserver(
      (entradas) => {
        const ids = acoes.idsDoResultado();
        if (!vivo || !ids || !entradas.some((e) => e.isIntersecting)) return;
        janela += JANELA;
        desenharLista(ids);
      },
      { rootMargin: '600px' },
    );
    observador.observe(sentinela);
  }

  function itemLi(item: ItemDoCatalogo): HTMLLIElement {
    const li = el(doc, 'li');
    li.dataset.itemId = item.id;
    const a = el(doc, 'a', undefined, item.nome);
    a.href = item.url;
    a.dataset.catalogOpen = item.id;
    li.append(a, ' ', el(doc, 'span', 'badge', t.has(`tipo.${item.tipo}`) ? t(`tipo.${item.tipo}`) : item.tipo));
    const texto = item.resumo || item.descricao;
    if (texto) li.append(el(doc, 'span', 'muted', texto.length > 160 ? `${texto.slice(0, 157)}...` : texto));
    return li;
  }

  function desenharLista(ids: readonly string[]): void {
    const mostrar = observador ? ids.slice(0, janela) : ids;
    const fragmento = doc.createDocumentFragment();
    for (const id of mostrar) {
      const item = engine.itens.get(id);
      if (item) fragmento.append(itemLi(item));
    }
    lista.replaceChildren(fragmento);
    sentinela.hidden = !observador || ids.length <= janela;
  }

  const resumo = el(doc, 'p', 'catalog-category-head__counts');
  resumo.dataset.catalogCategoryCounts = '';
  let categoriaAberta: string | undefined;

  /** Category view: the list goes inside the "Ferramentas" fold and the use cases of its items get a fold of their own. */
  function organizar(categoria: ItemDoCatalogo | undefined, todos: readonly string[]): void {
    // What already appears in a tier is not repeated under "Demais".
    const nasFaixas = new Set(
      selosVisiveis() && categoria?.faixas
        ? [...categoria.faixas.maisBarata, ...categoria.faixas.custoBeneficio, ...categoria.faixas.qualidadeMaxima].map((o) => o.id)
        : [],
    );
    const ids = todos.filter((id) => !nasFaixas.has(id) && id !== categoria?.id);
    const tipoDe = (id: string): string => engine.itens.get(id)?.tipo ?? '';
    const ferramentas = ids.filter((id) => tipoDe(id) === 'ferramenta');
    if (categoria) {
      desenharLista(ferramentas);
      demais.append(resultados);
      demaisTitulo.textContent = `${t('catalog.others')} (${ferramentas.length})`;
    } else principal.insertBefore(resultados, demais);
    demais.hidden = !categoria || ferramentas.length === 0;
    // Without seals there is no "Principais" above the list: a small category shows its tools open. Only when the category
    // changes, so the reader's own fold choice survives a filter.
    if (categoria?.id !== categoriaAberta) {
      categoriaAberta = categoria?.id;
      demais.open = !!categoria && ferramentas.length > 0 && ferramentas.length <= LIMITE_PARA_ABRIR;
    }
    tituloResultados.hidden = !!categoria;
    const preencher = (alvo: ReturnType<typeof dobraComLista>, chave: string, lista_: string[]): void => {
      alvo.dobra.hidden = !categoria || lista_.length === 0;
      alvo.titulo.textContent = `${t(chave)} (${lista_.length})`;
      alvo.ul.replaceChildren(...(categoria ? lista_ : []).map((id) => itemLi(engine.itens.get(id)!)));
    };
    const tiposComDobra = new Set<string>(POR_TIPO.map((d) => d.tipo));
    const doTipo = (tipo: string): string[] => ids.filter((id) => tipoDe(id) === tipo);
    for (const d of dobrasPorTipo) preencher(d, d.chave, doTipo(d.tipo));
    const restantes = ids.filter((id) => !['ferramenta', 'caso-de-uso'].includes(tipoDe(id)) && !tiposComDobra.has(tipoDe(id)));
    preencher(outros, 'catalog.otherContent', restantes);
    // Use cases: the ones the tools declare plus the use case notes of the category, one line per name (the note gives the link).
    const casos = new Map<string, { nome: string; url?: string; ferramentas: string[] }>();
    if (categoria)
      for (const id of todos) {
        const item = engine.itens.get(id);
        if (!item) continue;
        if (item.tipo === 'caso-de-uso') {
          const atual = casos.get(item.nome) ?? casos.set(item.nome, { nome: item.nome, ferramentas: [] }).get(item.nome)!;
          atual.url = item.url;
        }
        for (const c of item.detalhe?.casosDeUso ?? []) {
          const atual = casos.get(c.nome) ?? casos.set(c.nome, { ...c, ferramentas: [] }).get(c.nome)!;
          if (!atual.url && c.url) atual.url = c.url;
          atual.ferramentas.push(item.nome);
        }
      }
    const partes = [
      [ferramentas.length, 'catalog.others'],
      ...dobrasPorTipo.map((d) => [doTipo(d.tipo).length, d.chave] as const),
      [restantes.length, 'catalog.otherContent'],
      [casos.size, 'catalog.usecases'],
    ] as const;
    // The sidebar counts every item of the category; this line says where they went, so the numbers add up.
    resumo.textContent = partes
      .filter(([n]) => n > 0)
      .map(([n, chave]) => `${t(chave)}: ${n}`)
      .join(' · ');
    resumo.hidden = !categoria || !resumo.textContent;
    if (categoria) detalheCategoria.append(resumo);
    else resumo.remove();
    usos.hidden = casos.size === 0;
    usosTitulo.textContent = `${t('catalog.usecases')} (${casos.size})`;
    usosLista.replaceChildren(
      ...[...casos.values()]
        .sort((a, b) => a.nome.localeCompare(b.nome))
        .map((c) => {
          const li = el(doc, 'li');
          const nome = c.url ? el(doc, 'a', undefined, c.nome) : el(doc, 'strong', undefined, c.nome);
          if (c.url) (nome as HTMLAnchorElement).href = c.url;
          li.append(nome, el(doc, 'span', 'muted', c.ferramentas.join(', ')));
          return li;
        }),
    );
  }

  // Plain click opens the summary modal; modified clicks keep the browser behaviour (new tab).
  const aoAbrir = (ev: MouseEvent): void => {
    const alvo = (ev.target as Element).closest<HTMLElement>('[data-catalog-open]');
    if (!alvo || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    ev.preventDefault();
    acoes.abrir(alvo.dataset.catalogOpen!);
  };
  principal.addEventListener('click', aoAbrir);

  return {
    principal,
    desfazer,
    mostrar(ids, categoria, nosPassos = []) {
      doPapel.hidden = nosPassos.length === 0;
      doPapelTitulo.textContent = `${t('catalog.role.used')} (${nosPassos.length})`;
      doPapelLista.replaceChildren(...nosPassos.map((id) => itemLi(engine.itens.get(id)!)));
      const titulo = nosPassos.length ? t('catalog.role.others') : t('catalog.results.title');
      tituloResultados.textContent = categoria ? t('catalog.results.inCategory', { name: categoria.nome }) : titulo;
      janela = JANELA;
      desenharLista(ids);
      organizar(categoria, ids);
      if (nosPassos.length && !ids.length) tituloResultados.hidden = true;
      vazio.hidden = ids.length + nosPassos.length > 0;
    },
    destruir() {
      vivo = false;
      observador?.disconnect();
      principal.removeEventListener('click', aoAbrir);
    },
  };
}
