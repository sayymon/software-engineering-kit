// SPDX-License-Identifier: MIT
// Island `data-island="jornadas"` of the Area Jornadas_e_Competencias (Requirements 12.5 and 12.6). The page
// server-renders the three groups with their totals (render/layers.ts) as the no-JavaScript fallback; this module
// takes over when it runs and filters that content in place: the text busca spans the three groups, `emissor`
// filters the certifications and `area` the competências, "N de M" and the group counters update without reload,
// and "Limpar filtros" resets everything. Every node comes from `createElement`/`textContent` (never `innerHTML`
// with data). The state lives in the Fragmento_de_Estado (state.ts): each applied Filtro pushes to `history`
// (Back undoes it), the fragment is canonicalized on mount and `popstate` re-renders, so copying the URL
// reproduces the same result.
import { normalizarTexto } from '@lib/common/texto';
import { lerSelecao } from '@lib/common/papel';
import { lerPapel } from '../../common/scripts/preferencias';
import { el } from './dom';
import { atualizarEstado, escreverEstado, FILTROS_DE_FORMACAO, lerDaUrl, type EstadoDasJornadas, type FiltroDeFormacao, type ModeloDoEstado } from './state';

export type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

export interface ConfigDaIlha {
  /** Site base path without trailing slash, as the layout renders it. */
  base?: string;
  locale?: string;
  /** UI strings read from the `#jornadas-i18n` JSON (JourneysIsland.astro); the real keys take precedence over the defaults. */
  textos?: Record<string, string>;
  /** Debounce of the busca input, in ms. Default 200. */
  atrasoDaBusca?: number;
}

/**
 * UI strings of the island. The `jornadas.*` keys are not in site/src/common/i18n yet (they arrive with the i18n task,
 * reported by this spec); these per-locale defaults keep the page readable in both languages until then, and the
 * strings of the `#jornadas-i18n` JSON override them the moment the keys land.
 */
const PADROES: Record<string, Record<string, string>> = {
  'pt-BR': {
    'jornadas.count': '{n} de {m}',
    'jornadas.search.label': 'Buscar em jornadas, competências e certificações',
    'jornadas.search.placeholder': 'Buscar por nome ou descrição',
    'jornadas.clear': 'Limpar filtros',
    'jornadas.emissor.label': 'Emissor da certificação',
    'jornadas.emissor.todos': 'Todos os emissores',
    'jornadas.area.label': 'Área da competência',
    'jornadas.area.todas': 'Todas as áreas',
    'jornadas.vazia': 'Nenhum item atende aos filtros.',
  },
  en: {
    'jornadas.count': '{n} of {m}',
    'jornadas.search.label': 'Search journeys, competencies and certifications',
    'jornadas.search.placeholder': 'Search by name or description',
    'jornadas.clear': 'Clear filters',
    'jornadas.emissor.label': 'Certification issuer',
    'jornadas.emissor.todos': 'All issuers',
    'jornadas.area.label': 'Competency area',
    'jornadas.area.todas': 'All areas',
    'jornadas.vazia': 'No item matches the filters.',
  },
};

/** `tr('jornadas.count')` etc. with `{n}` interpolation; unknown keys fall back to the key itself. */
export function tradutor(locale: string, textos: Record<string, string> = {}): Traduzir {
  const padroes = PADROES[locale] ?? {};
  const t = (chave: string, vars: Record<string, string | number> = {}): string =>
    (textos[chave] ?? padroes[chave] ?? chave).replace(/\{(\w+)\}/g, (_m, nome: string) => String(vars[nome] ?? `{${nome}}`));
  return t;
}

/** One filterable item of the static content, read from its `data-*` attributes at mount. */
export interface ItemDaPagina {
  elemento: HTMLElement;
  tipo: string;
  /** Searchable text, normalized at build time (render/layers.ts `textoDeBusca`). */
  q: string;
  emissor?: string;
  area?: string;
  /** Values of a degree or course for its three filters; `undefined` for the other groups. */
  formacao?: Record<FiltroDeFormacao, string[]>;
  /** Roles of the item (jornada, certificação, cargo); `undefined` for groups the role does not filter. */
  papeis?: string[];
}

type Opcao = { id: string; nome: string };

export interface ControladorDasJornadas {
  montar(raiz: HTMLElement, config?: ConfigDaIlha): Promise<void>;
  destruir(): void;
}

const ATRASO_PADRAO = 200;

/** Reads the island modelo (known emissores and áreas) and the items from the static content of the page. */
function lerPagina(doc: Document, raiz: HTMLElement): { itens: ItemDaPagina[]; emissores: string[]; areas: string[]; total: number } {
  const artigo = raiz.parentElement ?? doc;
  const itens: ItemDaPagina[] = [...artigo.querySelectorAll<HTMLElement>('[data-jornadas-item]')].map((elemento) => ({
    elemento,
    tipo: elemento.dataset.tipo ?? '',
    q: normalizarTexto(elemento.dataset.q ?? ''),
    emissor: elemento.dataset.emissor,
    area: elemento.dataset.area,
    formacao:
      elemento.dataset.tipo === 'formacao'
        ? (Object.fromEntries(FILTROS_DE_FORMACAO.map((f) => [f, (elemento.dataset[f] ?? '').split(' ')])) as Record<FiltroDeFormacao, string[]>)
        : undefined,
    papeis: elemento.dataset.papeis === undefined ? undefined : elemento.dataset.papeis.split(' ').filter(Boolean),
  }));
  const emissores = [...new Set(itens.filter((i) => i.emissor).map((i) => i.emissor!))].sort((a, b) => a.localeCompare(b));
  const areas = [...new Set(itens.filter((i) => i.area).map((i) => i.area!))].sort((a, b) => a.localeCompare(b));
  return { itens, emissores, areas, total: itens.length };
}

export function criarControlador(win: Window = window): ControladorDasJornadas {
  const doc = win.document;
  let montada: { destruir(): void } | undefined;

  async function montar(raiz: HTMLElement, config: ConfigDaIlha = {}): Promise<void> {
    montada?.destruir();
    montada = undefined;
    const tr = tradutor((config.locale ?? doc.documentElement.lang) || 'pt-BR', config.textos);
    const pagina = lerPagina(doc, raiz);
    if (pagina.total === 0) return;
    let papeis: Array<{ id: string; nome: string }> = [];
    try {
      papeis = JSON.parse(raiz.dataset.papeisOpcoes ?? '[]') as typeof papeis;
    } catch {
      // Without the list there is no role selector.
    }
    let opcoesDeFormacao: Partial<Record<FiltroDeFormacao, Opcao[]>> = {};
    try {
      opcoesDeFormacao = JSON.parse(raiz.dataset.formacaoOpcoes ?? '{}') as typeof opcoesDeFormacao;
    } catch {
      // Without the options these filters stay hidden.
    }
    const modelo: ModeloDoEstado = {
      emissores: pagina.emissores,
      areas: pagina.areas,
      papeis: papeis.map((p) => p.id),
      grupos: [],
      formacao: Object.fromEntries(FILTROS_DE_FORMACAO.map((f) => [f, (opcoesDeFormacao[f] ?? []).map((o) => o.id)])),
    };
    // The groups of the page are the categories of the left panel.
    const gruposDaPagina = [...(raiz.parentElement ?? doc).querySelectorAll<HTMLElement>('[data-jornadas-secao]')].map((s) => ({
      id: s.dataset.jornadasSecao!,
      nome: s.querySelector('h2')?.firstChild?.textContent?.trim() ?? s.dataset.jornadasSecao!,
      total: s.querySelectorAll('[data-jornadas-item]').length,
    }));
    modelo.grupos = gruposDaPagina.map((g) => g.id);
    // The first role of the stored preference applies when the address says nothing.
    const preferido = lerSelecao(lerPapel(win)).find((p) => modelo.papeis!.includes(p));
    const papelDe = (estado: EstadoDasJornadas): string | undefined => (estado.papel === 'todos' ? undefined : (estado.papel ?? preferido));
    const M = pagina.total;

    // Fragmento_de_Estado: canonicalize what the URL opened with (unknown values fall out, the form normalizes).
    const inicial = lerDaUrl(modelo, win);
    escreverEstado(modelo, inicial, 'replace', win);

    // Controls: busca, emissor, área, "Limpar filtros" and the "N de M" counter (role=status announces changes).
    const buscaEl = doc.createElement('input');
    buscaEl.type = 'search';
    buscaEl.className = 'jornadas-busca';
    buscaEl.id = 'jornadas-busca';
    buscaEl.autocomplete = 'off';
    buscaEl.placeholder = tr('jornadas.search.placeholder');
    buscaEl.setAttribute('aria-label', tr('jornadas.search.label'));
    buscaEl.dataset.jornadasSearch = '';
    buscaEl.value = inicial.busca ?? '';

    const seletores: HTMLSelectElement[] = [];
    const selecao = (chave: string, rotulo: string, vazio: string, valores: Array<string | Opcao>, corrente?: string): HTMLSelectElement => {
      const s = doc.createElement('select');
      s.dataset.jornadasSelect = chave;
      s.setAttribute('aria-label', rotulo);
      const vazia = doc.createElement('option');
      vazia.value = '';
      vazia.textContent = vazio;
      s.append(vazia);
      for (const v of valores) {
        const o = doc.createElement('option');
        o.value = typeof v === 'string' ? v : v.id;
        o.textContent = typeof v === 'string' ? v : v.nome;
        s.append(o);
      }
      s.value = corrente ?? '';
      seletores.push(s);
      return s;
    };
    const emissorEl = selecao('emissor', tr('jornadas.emissor.label'), tr('jornadas.emissor.todos'), pagina.emissores, inicial.emissor);
    const areaEl = selecao('area', tr('jornadas.area.label'), tr('jornadas.area.todas'), pagina.areas, inicial.area);

    const papelEl = selecao('papel', tr('jornadas.papel.label'), tr('jornadas.papel.todos'), papeis);
    const formacaoEls = FILTROS_DE_FORMACAO.map((f) => {
      const s = selecao(f, tr(`jornadas.${f}.label`), tr(`jornadas.${f}.todos`), opcoesDeFormacao[f] ?? [], inicial[f]);
      s.hidden = !opcoesDeFormacao[f]?.length;
      return s;
    });
    papelEl.value = papelDe(inicial) ?? '';
    papelEl.hidden = papeis.length === 0;
    /** The order the server rendered, to give it back when the role is cleared. */
    const ordem = pagina.itens.map((i) => ({ item: i, pai: i.elemento.parentElement! }));

    const limpar = el(doc, 'button', undefined, tr('jornadas.clear'));
    limpar.type = 'button';
    limpar.dataset.jornadasClear = '';

    const contagem = el(doc, 'p', 'count', tr('jornadas.count', { n: M, m: M }));
    contagem.dataset.jornadasCount = '';
    contagem.setAttribute('role', 'status');

    const controles = el(doc, 'div', 'jornadas-controls');
    controles.dataset.jornadasControls = '';
    controles.append(buscaEl, contagem);

    // Same pattern of the Catalogo: "Categorias" floating on the left and "Filtros" on the right.
    const atalho = el(doc, 'div', 'atalho atalho--jornadas');
    const paineis: HTMLElement[] = [];
    const botoes: HTMLButtonElement[] = [];
    const abrir = (qual?: string): void => {
      for (const p of paineis) p.hidden = p.dataset.painel !== qual;
      for (const b of botoes) b.setAttribute('aria-expanded', String(b.dataset.botao === qual));
    };
    const flutuante = (id: string, nome: string): HTMLElement => {
      const botao = el(doc, 'button', `atalho__botao atalho__botao--${id}`, nome);
      botao.type = 'button';
      botao.dataset.botao = id;
      botao.setAttribute('aria-expanded', 'false');
      const painel = el(doc, 'aside', `atalho__painel atalho__painel--${id}`);
      painel.dataset.painel = id;
      painel.setAttribute('aria-label', nome);
      painel.hidden = true;
      botao.addEventListener('click', () => abrir(painel.hidden ? id : undefined));
      botoes.push(botao);
      paineis.push(painel);
      atalho.append(botao, painel);
      return painel;
    };
    const painelDeGrupos = flutuante('categorias', tr('jornadas.categorias'));
    const lista = el(doc, 'ul');
    const botoesDeGrupo = [{ id: '', nome: tr('jornadas.categorias.todas'), total: M }, ...gruposDaPagina].map((g) => {
      const b = el(doc, 'button', 'atalho__opcao', g.nome);
      b.type = 'button';
      b.dataset.grupo = g.id;
      b.append(el(doc, 'span', 'count', String(g.total)));
      const li = el(doc, 'li');
      li.append(b);
      lista.append(li);
      return b;
    });
    painelDeGrupos.append(lista);
    const painelDeFiltros = flutuante('filtros', tr('jornadas.filtros'));
    for (const s of [papelEl, emissorEl, areaEl, ...formacaoEls]) {
      const rotulo = el(doc, 'label', 'atalho__campo', s.getAttribute('aria-label') ?? '');
      rotulo.hidden = s.hidden;
      rotulo.append(s);
      painelDeFiltros.append(rotulo);
    }
    painelDeFiltros.append(limpar);
    atalho.addEventListener('keydown', (e) => {
      const aberto = paineis.find((p) => !p.hidden)?.dataset.painel;
      if (e.key !== 'Escape' || !aberto) return;
      abrir(undefined);
      botoes.find((b) => b.dataset.botao === aberto)?.focus();
    });
    raiz.replaceChildren(controles);
    // On the body: the glass card of the page is a containing block, and would pin the fixed buttons to its own end.
    doc.body.append(atalho);
    raiz.hidden = false;

    // Group counters and the "nenhum item" line of each section, all created here and removed on destroy.
    const artigo = raiz.parentElement ?? doc;
    const secoes = [...artigo.querySelectorAll<HTMLElement>('[data-jornadas-secao]')].map((secao) => {
      const contador = secao.querySelector<HTMLElement>('[data-jornadas-count]');
      const original = contador?.textContent ?? '';
      const vazio = el(doc, 'p', 'jornadas-vazia', tr('jornadas.vazia'));
      vazio.dataset.jornadasVazio = '';
      vazio.hidden = true;
      secao.append(vazio);
      return { secao, contador, original, vazio, itens: pagina.itens.filter((i) => secao.contains(i.elemento)) };
    });

    function aplicar(estado: EstadoDasJornadas): void {
      const busca = normalizarTexto(estado.busca ?? '');
      const papel = papelDe(estado);
      // With a role, its items come first and the ones for everyone follow, each marked.
      for (const { item, pai } of ordem) pai.append(item.elemento);
      for (const { item } of ordem) {
        item.elemento.querySelector(':scope > [data-jornadas-papel]')?.remove();
        if (!papel || !item.papeis || (item.papeis.length > 0 && !item.papeis.includes(papel))) continue;
        const doPapel = item.papeis.includes(papel);
        const selo = el(doc, 'span', doPapel ? 'badge badge-strong' : 'badge', tr(doPapel ? 'jornadas.papel.seu' : 'jornadas.papel.geral'));
        selo.dataset.jornadasPapel = doPapel ? 'seu' : 'geral';
        item.elemento.append(selo);
      }
      if (papel) for (const { item, pai } of ordem) if (item.papeis && !item.papeis.includes(papel)) pai.append(item.elemento);
      let visiveis = 0;
      for (const item of pagina.itens) {
        // The text busca spans the three groups; `emissor` only filters certifications and `area` only competências
        // (Requirement 12.5), so a Filtro never hides a group it does not apply to.
        const ok =
          (!busca || item.q.includes(busca)) &&
          (!estado.grupo || item.elemento.closest<HTMLElement>('[data-jornadas-secao]')?.dataset.jornadasSecao === estado.grupo) &&
          (!estado.emissor || item.tipo !== 'certificacao' || item.emissor === estado.emissor) &&
          (!estado.area || item.tipo !== 'competencia' || item.area === estado.area) &&
          FILTROS_DE_FORMACAO.every((f) => !estado[f] || !item.formacao || item.formacao[f].includes(estado[f])) &&
          (!papel || !item.papeis || item.papeis.length === 0 || item.papeis.includes(papel));
        item.elemento.hidden = !ok;
        if (ok) visiveis++;
      }
      for (const s of secoes) {
        const n = s.itens.filter((i) => !i.elemento.hidden).length;
        if (s.contador) s.contador.textContent = tr('jornadas.count', { n, m: s.itens.length });
        s.vazio.hidden = n > 0;
        s.secao.hidden = !!estado.grupo && s.secao.dataset.jornadasSecao !== estado.grupo;
      }
      contagem.textContent = tr('jornadas.count', { n: visiveis, m: M });
      for (const b of botoesDeGrupo) b.setAttribute('aria-pressed', String(b.dataset.grupo === (estado.grupo ?? '')));
      limpar.hidden = !estado.busca && !estado.emissor && !estado.area && !papel && !estado.grupo && FILTROS_DE_FORMACAO.every((f) => !estado[f]);
      raiz.dispatchEvent(new CustomEvent('jornadas:estado', { detail: { visiveis, total: M } }));
    }

    let vivo = true;
    // Busca (Decisão B1 of the design: substring, case- and accent-insensitive, over nome/descrição). The first
    // keystroke and the clearing push (Back steps over them); refining the busca replaces the current entry, so Back
    // returns to before the busca started instead of walking through every keystroke.
    let tempo: ReturnType<typeof win.setTimeout> = 0;
    const atraso = config.atrasoDaBusca ?? ATRASO_PADRAO;
    const aoBuscar = (): void => {
      clearTimeout(tempo);
      tempo = win.setTimeout(() => {
        if (!vivo) return;
        const q = buscaEl.value.trim();
        const atual = lerDaUrl(modelo, win);
        if ((atual.busca ?? '') === q) return;
        const modo = q && atual.busca ? 'replace' : 'push';
        aplicar(atualizarEstado(modelo, { busca: q || undefined }, modo, win));
      }, atraso);
    };
    buscaEl.addEventListener('input', aoBuscar);

    const aoSelecionar =
      (s: HTMLSelectElement): (() => void) =>
      () => {
        if (!vivo) return;
        const chave = s.dataset.jornadasSelect;
        const mudanca: Partial<EstadoDasJornadas> =
          chave === 'papel'
            ? { papel: s.value || (preferido ? 'todos' : undefined) }
            : { [chave as 'emissor' | 'area' | FiltroDeFormacao]: s.value || undefined };
        aplicar(atualizarEstado(modelo, mudanca, 'push', win));
      };
    const ouvintesSelecao = seletores.map((s) => {
      const ouvinte = aoSelecionar(s);
      s.addEventListener('change', ouvinte);
      return { s, ouvinte };
    });

    const aoLimpar = (): void => {
      if (!vivo) return;
      buscaEl.value = '';
      for (const s of seletores) s.value = '';
      aplicar(
        atualizarEstado(
          modelo,
          {
            busca: undefined,
            emissor: undefined,
            area: undefined,
            nivel: undefined,
            pais: undefined,
            modalidade: undefined,
            grupo: undefined,
            papel: preferido ? 'todos' : undefined,
          },
          'push',
          win,
        ),
      );
    };
    limpar.addEventListener('click', aoLimpar);
    for (const b of botoesDeGrupo)
      b.addEventListener('click', () => {
        aplicar(atualizarEstado(modelo, { grupo: b.dataset.grupo || undefined }, 'push', win));
        abrir(undefined);
      });

    // Back/Forward: the URL state changed without a navigation; re-render from the fragment.
    const aoMudarEstado = (): void => {
      if (!vivo) return;
      const estado = lerDaUrl(modelo, win);
      buscaEl.value = estado.busca ?? '';
      emissorEl.value = estado.emissor ?? '';
      areaEl.value = estado.area ?? '';
      FILTROS_DE_FORMACAO.forEach((f, i) => {
        formacaoEls[i]!.value = estado[f] ?? '';
      });
      papelEl.value = papelDe(estado) ?? '';
      aplicar(estado);
    };
    win.addEventListener('popstate', aoMudarEstado);

    montada = {
      destruir() {
        vivo = false;
        clearTimeout(tempo);
        buscaEl.removeEventListener('input', aoBuscar);
        for (const { s, ouvinte } of ouvintesSelecao) s.removeEventListener('change', ouvinte);
        limpar.removeEventListener('click', aoLimpar);
        win.removeEventListener('popstate', aoMudarEstado);
        // The page returns to what the server rendered: every item visible, the original counters, no controls.
        for (const { item, pai } of ordem) {
          item.elemento.hidden = false;
          item.elemento.querySelector(':scope > [data-jornadas-papel]')?.remove();
          pai.append(item.elemento);
        }
        for (const s of secoes) {
          s.secao.hidden = false;
          if (s.contador) s.contador.textContent = s.original;
          s.vazio.remove();
        }
        raiz.hidden = true;
        raiz.replaceChildren();
        atalho.remove();
      },
    };

    aplicar(inicial);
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
export function iniciarIlhaDeJornadas(): ControladorDasJornadas | undefined {
  const raiz = document.querySelector<HTMLElement>('[data-island="jornadas"], [data-jornadas-root]');
  if (!raiz) return undefined;
  // Page config rendered by JourneysIsland.astro (site base, locale, UI strings). Defaults keep the module usable
  // outside that page (tests, embeddings); on the real page the JSON always exists.
  let config: ConfigDaIlha = { base: '', locale: document.documentElement.lang || 'pt-BR' };
  try {
    const fonte = document.getElementById('jornadas-i18n')?.textContent;
    if (fonte) config = { ...config, ...(JSON.parse(fonte) as ConfigDaIlha) };
  } catch {
    /* a broken config script falls back to the defaults */
  }
  const controlador = criarControlador();
  void controlador.montar(raiz, config);
  return controlador;
}
