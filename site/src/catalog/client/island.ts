// SPDX-License-Identifier: MIT
// Island `data-island="catalog"` of the Catalogo Area (Requirements 11.1 to 11.11, 11.13). The page server-renders the
// static groups (render/areas.ts) as the no-JavaScript fallback; this module takes over when it runs: it fetches the two
// published files once (loader.ts), rebuilds the engine context (contexto.ts) and renders one filterable list.
// Every node comes from `createElement`/`textContent` (never `innerHTML` with data). The state lives in the
// Fragmento_de_Estado (state.ts): each applied Filtro pushes to `history` (Back undoes it), the fragment is
// canonicalized on mount and `popstate` re-renders, so copying the URL reproduces the same result.
// This file is the controller: it loads, owns the state, the undo stack and the busca, and joins the parts of the
// screen, each in its own module: facetas.ts (filter menu), categorias.ts (sidebar and category detail), lista.ts
// (results) and modal.ts (item summary).
import { filtrar } from '@lib/catalog/facets/filtrar';
// Type-only: render/catalog-api.ts is build-side; only its types cross into the client bundle.
import type { CatalogoApi, FacetasApi } from '../render/catalog-api';
import { type BaseDaIlha, criarRotulos, tradutor } from './base';
import { criarCategorias } from './categorias';
import { montarEngine, type EngineDoCatalogo } from './contexto';
import { el } from './dom';
import { criarFacetas } from './facetas';
import { criarLista, filtrarEssenciais } from './lista';
import { carregarCatalogo, carregarFacetas } from './loader';
import { criarModal } from './modal';
import { CAMPO_DO_PAPEL, comPapelGuardado, criarSeletorDePapel, usadasNosPassos } from './papel';
import { atualizarEstado, escreverEstado, lerDaUrl, type EstadoDoCatalogo } from './state';

export { type Traduzir, tradutor } from './base';
export { JANELA } from './lista';

export interface ConfigDaIlha {
  /** Site base path without trailing slash, as the layout renders it. */
  base?: string;
  locale?: string;
  /** UI strings read from the `#catalog-i18n` JSON (CatalogIsland.astro). A missing key falls back to the key itself. */
  textos?: Record<string, string>;
  /** Debounce of the busca input, in ms. Default 200. */
  atrasoDaBusca?: number;
}

export interface DependenciasDaIlha {
  carregarCatalogo?(base: string, locale: string): Promise<CatalogoApi>;
  carregarFacetas?(base: string, locale: string): Promise<FacetasApi>;
}

export interface ControladorDoCatalogo {
  montar(raiz: HTMLElement, config?: ConfigDaIlha): Promise<void>;
  destruir(): void;
}

const ATRASO_PADRAO = 200;

/** A Filtro the user applied (in apply order): the "nenhum item" state suggests undoing the last one still active. */
interface FiltroAplicado {
  campo?: string;
  valor?: string;
  busca?: string;
}

const chaveDo = (a: FiltroAplicado): string => (a.busca !== undefined ? `q:${a.busca}` : `${a.campo}:${a.valor}`);

export function criarControlador(deps: DependenciasDaIlha = {}, win: Window & typeof globalThis = window): ControladorDoCatalogo {
  const doc = win.document;
  let montada: { destruir(): void } | undefined;

  async function montar(raiz: HTMLElement, config: ConfigDaIlha = {}): Promise<void> {
    montada?.destruir();
    montada = undefined;
    const t = tradutor(config.textos);
    const base_ = config.base ?? '';
    const locale = config.locale ?? (doc.documentElement.lang || 'pt-BR');
    let engine: EngineDoCatalogo;
    try {
      const [catalogo, facetas] = await Promise.all([
        (deps.carregarCatalogo ?? carregarCatalogo)(base_, locale),
        (deps.carregarFacetas ?? carregarFacetas)(base_, locale),
      ]);
      engine = montarEngine(catalogo, facetas);
    } catch {
      // Load failed: the static groups stay as the fallback, and the alert explains what did not load.
      const alerta = el(doc, 'div', 'flow-erro', t('catalog.error'));
      alerta.setAttribute('role', 'alert');
      raiz.hidden = false;
      raiz.replaceChildren(alerta);
      return;
    }

    let vivo = true;
    const M = engine.ids.length;
    const modelo = engine.modelo;
    const aplicados: FiltroAplicado[] = [];
    /** What the windowed list shows: the result without the group of the role. */
    let restantes: readonly string[] | undefined;
    const base: BaseDaIlha = { doc, win, t, locale, engine, rotulos: criarRotulos(t, engine) };

    // Fragmento_de_Estado: canonicalize what the URL opened with (unknown keys/valores fall out, the form normalizes).
    const daUrl = lerDaUrl(modelo, win);
    const inicial = comPapelGuardado(engine, daUrl, win);
    if (inicial !== daUrl) for (const valor of inicial.facetas[CAMPO_DO_PAPEL] ?? []) aplicados.push({ campo: CAMPO_DO_PAPEL, valor });
    escreverEstado(modelo, inicial, 'replace', win);

    // Busca em primeiro plano; o seletor de dimensões abre um multiselect e só então mostra valores da Faceta.
    const buscaEl = doc.createElement('input');
    buscaEl.type = 'search';
    buscaEl.className = 'catalog-busca';
    buscaEl.id = 'catalog-busca';
    buscaEl.autocomplete = 'off';
    buscaEl.placeholder = t('catalog.search.placeholder');
    buscaEl.setAttribute('aria-label', t('catalog.search.label'));
    buscaEl.dataset.catalogSearch = '';
    buscaEl.value = inicial.busca ?? '';

    const limpar = el(doc, 'button', 'catalog-limpar', t('catalog.clear'));
    limpar.type = 'button';
    limpar.dataset.catalogClear = '';

    const contagem = el(doc, 'p', 'count', t('catalog.count', { n: 0, m: M }));
    contagem.dataset.catalogCount = '';
    contagem.setAttribute('role', 'status');

    const facetas = criarFacetas(base, inicial, { alternarValor, alterarCampo: alterarCampoAtivo });
    const modal = criarModal(base, aoClicarChip, () => lerDaUrl(modelo, win).facetas[CAMPO_DO_PAPEL] ?? []);
    const categorias = criarCategorias(base, raiz, inicial, { selecionar: selecionarCategoria, filtroRapido: aoClicarChip });
    const lista = criarLista(base, categorias.detalhe, {
      abrir: (id) => modal.abrir(id, categorias.opcao(id)),
      idsDoResultado: () => restantes,
    });
    const desfazer = lista.desfazer;
    const seletorDePapel = criarSeletorDePapel(base, escolherPapel);

    const controles = el(doc, 'div', 'catalog-controls');
    controles.append(buscaEl, seletorDePapel.elemento, limpar, contagem, facetas.botao);
    const layout = el(doc, 'div', 'catalog-layout');
    layout.dataset.catalogLayout = '';
    const coluna = el(doc, 'div', 'catalog-coluna');
    const cabecalhoDaArea = raiz.parentElement?.querySelector<HTMLElement>(':scope > header.entity-head') ?? undefined;
    if (cabecalhoDaArea) coluna.append(cabecalhoDaArea);
    coluna.append(controles, lista.principal);
    layout.append(coluna);

    raiz.classList.add('catalog-app');
    raiz.dataset.catalogTotal = String(M);
    // Both floating panels (categories on the left, filters on the right) live outside the grid: they take no room from the text.
    raiz.replaceChildren(layout, categorias.lateral, facetas.menu, modal.elemento);

    // With the island running, the static groups are redundant: hide them (destruir restores them, and a failed load
    // never reaches this point, so the no-JavaScript fallback keeps working).
    const escondidos: HTMLElement[] = [];
    const artigo = raiz.parentElement;
    if (artigo) {
      for (const g of artigo.querySelectorAll<HTMLElement>('section.area-group')) {
        if (g.hidden) continue;
        g.hidden = true;
        escondidos.push(g);
      }
    }

    function alterarCampoAtivo(campo: string, ativo: boolean): void {
      if (ativo) {
        facetas.ativar(campo);
        facetas.sincronizar(lerDaUrl(modelo, win));
        return;
      }
      facetas.desativar(campo);
      const atual = lerDaUrl(modelo, win);
      if (atual.facetas[campo]?.length) {
        const restantes = { ...atual.facetas };
        delete restantes[campo];
        for (const valor of atual.facetas[campo] ?? []) retirarDaPilha({ campo, valor });
        desenhar(atualizarEstado(modelo, { facetas: restantes }, 'push', win));
      }
      facetas.sincronizar(lerDaUrl(modelo, win));
    }

    function selecionarCategoria(id: string): void {
      facetas.ativar('categorias');
      facetas.sincronizar(lerDaUrl(modelo, win));
      const atual = lerDaUrl(modelo, win);
      aplicados.push({ campo: 'categorias', valor: id });
      desenhar(atualizarEstado(modelo, { facetas: { ...atual.facetas, categorias: [id] } }, 'push', win));
    }

    /** The role selector replaces the roles of the `papeis` facet; no role takes the filter out. */
    function escolherPapel(papel: string | undefined): void {
      if (!vivo) return;
      const atual = lerDaUrl(modelo, win);
      const { [CAMPO_DO_PAPEL]: anteriores = [], ...outras } = atual.facetas;
      for (const valor of anteriores) retirarDaPilha({ campo: CAMPO_DO_PAPEL, valor });
      if (papel) aplicados.push({ campo: CAMPO_DO_PAPEL, valor: papel });
      desenhar(atualizarEstado(modelo, { facetas: papel ? { ...outras, [CAMPO_DO_PAPEL]: [papel] } : outras }, 'push', win));
    }

    /** A quick filter chip (category detail or modal) toggles its valor. */
    function aoClicarChip(ev: Event): void {
      const b = (ev.target as Element).closest<HTMLButtonElement>('[data-catalog-quick-filter]');
      const campo = b?.dataset.catalogQuickFilter;
      const valor = b?.dataset.valor;
      if (!campo || !valor) return;
      if (!facetas.ativo(campo)) {
        facetas.ativar(campo);
        facetas.sincronizar(lerDaUrl(modelo, win));
      }
      const ativos = new Set(lerDaUrl(modelo, win).facetas[campo] ?? []);
      alternarValor(campo, valor, !ativos.has(valor));
    }

    /** The last applied Filtro that is still active (Requirement 11.11): the "nenhum item" state offers to remove it. */
    function ajustarDesfazer(estado: EstadoDoCatalogo): void {
      for (let i = aplicados.length - 1; i >= 0; i--) {
        const a = aplicados[i];
        const ativo = a.busca !== undefined ? !!estado.busca : (estado.facetas[a.campo ?? ''] ?? []).includes(a.valor ?? '');
        if (!ativo) {
          aplicados.splice(i, 1); // self-healing: Back/Forward can leave stale entries behind
          continue;
        }
        desfazer.dataset.undoBusca = a.busca !== undefined ? '1' : '';
        desfazer.dataset.undoCampo = a.campo ?? '';
        desfazer.dataset.undoValor = a.busca ?? a.valor ?? '';
        desfazer.hidden = false;
        return;
      }
      desfazer.hidden = true;
    }

    function desenhar(estado: EstadoDoCatalogo): void {
      const resultado = filtrar(engine.contexto, { facetas: estado.facetas, busca: estado.busca });
      facetas.desenhar(estado, resultado);
      seletorDePapel.desenhar(estado);
      raiz.dataset.catalogResultado = String(resultado.ids.length);
      // "N de M": the Filters change N, never M (Requirement 11.7).
      contagem.textContent = t('catalog.count', { n: resultado.ids.length, m: M });
      limpar.hidden = !estado.busca && Object.keys(estado.facetas).length === 0;
      const categoria = categorias.renderizar(estado);
      // Tela inicial (sem busca nem Filtro): só os essenciais. Quem busca ou filtra vê todo o resultado.
      const inicio = !estado.busca && Object.keys(estado.facetas).length === 0;
      const idsParaMostrar = inicio ? filtrarEssenciais(engine, resultado.ids) : resultado.ids;
      const papeis = estado.facetas[CAMPO_DO_PAPEL] ?? [];
      // Inside a category every tool is reached by the same steps, so the group would say nothing.
      const nosPassos = papeis.length && !categoria ? usadasNosPassos(engine, idsParaMostrar, papeis) : [];
      const agrupados = new Set(nosPassos);
      restantes = nosPassos.length ? idsParaMostrar.filter((id) => !agrupados.has(id)) : idsParaMostrar;
      lista.mostrar(restantes, categoria, nosPassos);
      if (idsParaMostrar.length === 0) ajustarDesfazer(estado);
      raiz.dispatchEvent(new CustomEvent('catalog:estado', { detail: { resultado: idsParaMostrar.length, total: M } }));
    }

    function retirarDaPilha(alvo: FiltroAplicado): void {
      const i = aplicados.map(chaveDo).lastIndexOf(chaveDo(alvo));
      if (i >= 0) aplicados.splice(i, 1);
    }

    /** Toggling a valor: OU inside the Faceta, a push to `history`, and the undo stack mirrors add/remove. */
    function alternarValor(campo: string, valor: string, marcado: boolean): void {
      if (!vivo) return;
      if (marcado && !facetas.ativo(campo)) {
        facetas.ativar(campo);
        facetas.sincronizar(lerDaUrl(modelo, win));
      }
      const atual = lerDaUrl(modelo, win);
      const atuais = new Set(atual.facetas[campo] ?? []);
      const mudou = marcado ? !atuais.has(valor) && atuais.add(valor) : atuais.delete(valor);
      if (!mudou) return;
      if (marcado) aplicados.push({ campo, valor });
      else retirarDaPilha({ campo, valor });
      const novas: Record<string, readonly string[]> = { ...atual.facetas };
      if (atuais.size) novas[campo] = [...atuais];
      else delete novas[campo];
      desenhar(atualizarEstado(modelo, { facetas: novas }, 'push', win));
    }

    // Busca (Decisão B1: substring over id, nome, descricao and exemplo, case- and accent-insensitive). The first
    // keystroke and the clearing push (Back steps over them); refining a busca replaces the current entry, so Back
    // returns to before the busca started instead of walking through every keystroke.
    let tempo = 0;
    const atraso = config.atrasoDaBusca ?? ATRASO_PADRAO;
    const aoBuscar = (): void => {
      clearTimeout(tempo);
      tempo = win.setTimeout(() => {
        if (!vivo) return;
        const q = buscaEl.value.trim();
        const atual = lerDaUrl(modelo, win);
        if ((atual.busca ?? '') === q) return;
        if (q && !atual.busca) aplicados.push({ busca: q });
        else if (!q && atual.busca) retirarDaPilha({ busca: atual.busca });
        const modo = q && atual.busca ? 'replace' : 'push';
        desenhar(atualizarEstado(modelo, { busca: q || undefined }, modo, win));
      }, atraso);
    };
    buscaEl.addEventListener('input', aoBuscar);

    const aoLimpar = (): void => {
      if (!vivo) return;
      buscaEl.value = '';
      aplicados.length = 0;
      desenhar(atualizarEstado(modelo, { busca: undefined, facetas: {} }, 'push', win));
    };
    limpar.addEventListener('click', aoLimpar);

    const aoDesfazer = (): void => {
      if (!vivo) return;
      if (desfazer.dataset.undoBusca === '1') {
        const busca = desfazer.dataset.undoValor;
        buscaEl.value = '';
        if (busca) retirarDaPilha({ busca });
        desenhar(atualizarEstado(modelo, { busca: undefined }, 'push', win));
        return;
      }
      const campo = desfazer.dataset.undoCampo;
      const valor = desfazer.dataset.undoValor;
      if (campo && valor) alternarValor(campo, valor, false);
    };
    desfazer.addEventListener('click', aoDesfazer);

    // Back/Forward: the URL state changed without a navigation; re-render from the fragment.
    const aoMudarEstado = (): void => {
      if (!vivo) return;
      const estado = lerDaUrl(modelo, win);
      buscaEl.value = estado.busca ?? '';
      desenhar(estado);
    };
    win.addEventListener('popstate', aoMudarEstado);

    montada = {
      destruir() {
        vivo = false;
        clearTimeout(tempo);
        facetas.destruir();
        categorias.destruir();
        lista.destruir();
        modal.destruir();
        seletorDePapel.destruir();
        buscaEl.removeEventListener('input', aoBuscar);
        limpar.removeEventListener('click', aoLimpar);
        desfazer.removeEventListener('click', aoDesfazer);
        win.removeEventListener('popstate', aoMudarEstado);
        // The page returns to what the server rendered: the island hides, the static groups come back.
        if (cabecalhoDaArea) raiz.before(cabecalhoDaArea);
        raiz.hidden = true;
        raiz.classList.remove('catalog-app');
        delete raiz.dataset.catalogTotal;
        delete raiz.dataset.catalogResultado;
        for (const g of escondidos) g.hidden = false;
      },
    };

    raiz.hidden = false;
    desenhar(inicial);
  }

  return {
    montar,
    destruir() {
      montada?.destruir();
      montada = undefined;
    },
  };
}

/** Entry point of the page script: mounts the island when the page has one. */
export function iniciarIlhaDoCatalogo(): ControladorDoCatalogo | undefined {
  const raiz = document.querySelector<HTMLElement>('[data-island="catalog"], [data-catalog-root]');
  if (!raiz) return undefined;
  // Page config rendered by CatalogIsland.astro (site base, locale, UI strings). Defaults keep the module usable
  // outside that page (tests, embeddings); on the real page the JSON always exists.
  let config: ConfigDaIlha = { base: '', locale: document.documentElement.lang || 'pt-BR' };
  try {
    const fonte = document.getElementById('catalog-i18n')?.textContent;
    if (fonte) config = { ...config, ...(JSON.parse(fonte) as ConfigDaIlha) };
  } catch {
    /* a broken config script falls back to the defaults */
  }
  const controlador = criarControlador();
  void controlador.montar(raiz, config);
  return controlador;
}
