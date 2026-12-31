// SPDX-License-Identifier: MIT
// Island `data-island="flow"` of the Pagina_de_Demanda (Requirements 2.1, 2.2, 2.3, 2.5, 2.7, 2.8, 2.9, 18.1).
// The server renders the selector, the Abas_de_View, the legend, the textual alternative and the playbooks (render/flow.ts). This
// module makes them work: tab and selector events, the Fragmento_de_Estado in the URL (no reload, no second graph fetch), and the
// Diagrama drawn by the Perspectiva through the redraw queue. Changing the Demanda swaps the page content in place (the new page
// HTML comes from the static site) and pushes the Demanda route to `history`.
// The View opens on the orchestration lane (`viewInicial`); an explicit `geral` (the Visão geral) only comes from the URL, from a
// tab or from Back. `visao` (old name of the Visão geral) is an alias.
import { mostrarVista } from './vistas';
import { comRotulosLegiveis } from '@lib/flows/graph';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { foraDoCaminho } from '@lib/flows/caminho';
import { lerSelecao, passosDosPapeis } from '@lib/flows/papel';
import { EVENTO_PAPEIS, guardarPapel, lerPapel } from '../../common/scripts/preferencias';
import { contextoQueSegue, linkDaConfiguracao, variantesQueSeguem } from './configuracao';
import { montarContexto } from './contexto';
import { criarCopiarLink } from './copiar-link';
import { CORES, montarLente, soDoCaminho } from './lente';
import { htmlDosPassos } from './passos';
import { detalhesDoFluxo, type Detalhes } from './perspectives/detalhes-3d';
import { PERSPECTIVA_3D } from './perspectives/3d';
import { carregarFatos, carregarFluxo, carregarGrafo, type FatosDaPagina, type FluxoJson } from './loader';
import { planejarDestaque } from './destaque';
import { EVENTO_ABRIR_RAIA, EVENTO_EXPANDIR_RAIA, montarInteracao, PERSPECTIVA_TEXTO } from './interaction';
import { montarInfo } from './info';
import { montarMenu } from './menu';
import { montarModal } from './modal';
import { criarRenderizadorDeConteudo } from './modal-conteudo';
import { carregarTermos, type TermosDoPainel } from './termos';
import { criarBarraDeRaias } from './raias';
import { criarSeletorDePerspectiva, OPCAO_PASSOS, fragmentoTemPersp, guardarPerspectiva, perspectivaEfetiva } from './perspectiva';
import { criarBarraDeSubtarefas } from './subtarefas';
import { HistoricoDeViews, criarBotaoVoltar, type Rolagem } from './voltar';
import { perspectivaDe, type EstadoDiagrama, type InstanciaRenderizador } from './renderer';
import {
  VIEW_COMPLETO,
  VIEW_GERAL,
  atualizarEstado,
  escreverEstado,
  lerDaUrl,
  lerEstado,
  serializarEstado,
  viewInicial,
  type EstadoDoFragmento,
} from './state';

const VIEWS_BARE = /^(visao|geral|completo|raia:[^&=]+)$/;
/** Values of an old `?visao=` that mean "the Visão geral". */
const VALORES_GERAL = new Set(['', '1', 'true', 'visao', 'geral']);

export type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

export interface DependenciasDaIlha {
  carregarGrafo(id: string, base: string): Promise<ModeloDeGrafo>;
  /** Content of the Modal_de_Playbook (`api/flows/<id>.json`), fetched on the first opening. Defaults to the loader. */
  carregarFluxo?(id: string, base: string): Promise<FluxoJson>;
  /** Facts of a Pagina_Canonica (description, example) shown in the detail of an artefact or variable. Defaults to the loader. */
  carregarFatos?(url: string): Promise<FatosDaPagina>;
  /** HTML of another page of the site (the Demanda chosen in the selector). */
  buscarPagina(url: string): Promise<string>;
  /** Hard navigation, the fallback when the in-place swap is not possible. */
  navegar(url: string): void;
}

const dependenciasPadrao: DependenciasDaIlha = {
  carregarGrafo: (id, base) => carregarGrafo(id, base),
  async buscarPagina(url) {
    const r = await fetch(url, { credentials: 'same-origin' });
    if (!r.ok) throw new Error(`HTTP ${r.status} em ${url}`);
    return r.text();
  },
  navegar: (url) => {
    // Recuperação quando o swap in-place falhou: empurra a rota escolhida e recarrega a página.
    // pushState só aceita same-origin (o navegador rejeita esquemas e origens cruzadas),
    // então o texto do DOM nunca vira um URL interpretável: sem location.assign.
    try {
      window.history.pushState(null, '', url);
      window.location.reload();
    } catch {
      /* rota inválida: mantém a página atual em vez de quebrar a recuperação */
    }
  },
};

/**
 * Turns the old URL forms into the Fragmento_de_Estado before it is read: `?visao=...` / `?view=...` and a bare `#visao`,
 * `#completo` or `#raia:<id>` become `#view=...`. `visao` itself is the alias of `geral` (state.ts). Returns true when it rewrote the URL.
 */
export function aliasDaUrl(win: Pick<Window, 'location' | 'history'> = window): boolean {
  const url = new URL(win.location.href);
  let hash = url.hash.startsWith('#') ? url.hash.slice(1) : url.hash;
  const antes = `${url.search}#${hash}`;
  let view: string | undefined;
  for (const chave of ['visao', 'view']) {
    if (!url.searchParams.has(chave)) continue;
    const bruto = url.searchParams.get(chave) ?? '';
    view ??= VALORES_GERAL.has(bruto) ? VIEW_GERAL : bruto;
    url.searchParams.delete(chave);
  }
  if (VIEWS_BARE.test(hash)) hash = `view=${hash}`;
  if (view !== undefined && !/(^|&)view=/.test(hash)) hash = `${hash ? `${hash}&` : ''}view=${encodeURIComponent(view)}`;
  if (`${url.search}#${hash}` === antes) return false;
  win.history.replaceState(win.history.state, '', `${url.pathname}${url.search}${hash ? `#${hash}` : ''}`);
  return true;
}

/** EstadoDiagrama of a Fragmento_de_Estado. An absent View draws `viewInicial` (the orchestration lane), `completo` every lane. */
export function paraDiagrama(estado: EstadoDoFragmento, grafo: ModeloDeGrafo): EstadoDiagrama {
  return {
    view: estado.view ?? viewInicial(grafo),
    expandidas: estado.exp,
    subtarefas: estado.exp.todasSubtarefas,
    semRaias: estado.semRaias === true,
    noSelecionado: estado.no,
  };
}

/** View in force: the one the fragment names, or the orchestration lane when it names none. */
const viewDe = (grafo: ModeloDeGrafo, estado: EstadoDoFragmento): string => estado.view ?? viewInicial(grafo);

/** Moves the selection (and the roving tabindex) to the tab of `view`. */
export function marcarAba(raiz: ParentNode, view: string): void {
  const abas = [...raiz.querySelectorAll<HTMLElement>('[role="tab"][data-view]')];
  const alvo = abas.find((a) => a.dataset.view === view) ?? abas.find((a) => a.dataset.view === VIEW_GERAL);
  for (const a of abas) {
    const ativa = a === alvo;
    a.setAttribute('aria-selected', String(ativa));
    a.tabIndex = ativa ? 0 : -1;
  }
  const painel = raiz.querySelector<HTMLElement>('[role="tabpanel"]');
  if (painel && alvo?.id) painel.setAttribute('aria-labelledby', alvo.id);
  // The summary of the selected lane (spec fluxo-de-demanda, 2.2); none on the overview and the full flow.
  const raia = alvo?.dataset.view?.startsWith('raia:') ? alvo.dataset.view.slice('raia:'.length) : '';
  for (const r of raiz.querySelectorAll<HTMLElement>('[data-raia-resumo]')) r.hidden = r.dataset.raiaResumo !== raia;
}

/** True when two fragments differ only in the choices of the menu: the marks change and the drawing stays. */
export function soMudouOContexto(antes: string, depois: string, grafo: ModeloDeGrafo): boolean {
  const semCtx = (hash: string): string => serializarEstado({ ...lerEstado(hash, grafo), ctx: undefined, var: undefined });
  return antes !== depois && semCtx(antes) === semCtx(depois);
}

function traduzirDe(raiz: HTMLElement): Traduzir {
  let tabela: Record<string, string> = {};
  try {
    tabela = JSON.parse(raiz.dataset.flowI18n ?? '{}') as Record<string, string>;
  } catch {
    /* keys fall back to themselves */
  }
  return (chave, vars = {}) => (tabela[chave] ?? chave).replace(/\{(\w+)\}/g, (_m, n: string) => String(vars[n] ?? `{${n}}`));
}

interface Montada {
  raiz: HTMLElement;
  destruir(): void;
}

export interface ControladorDaIlha {
  montar(raiz: HTMLElement): Promise<void>;
  /** Selects a Demanda by its page route (what the selector does). Resolves when the new page is mounted. */
  trocarDemanda(rota: string, empilhar: boolean): Promise<void>;
  destruir(): void;
}

export function criarControlador(deps: DependenciasDaIlha = dependenciasPadrao, win: Window = window): ControladorDaIlha {
  const doc = win.document;
  let atual: Montada | undefined;
  let rota = win.location.pathname;
  let troca = 0;

  const aoVoltar = (): void => {
    if (win.location.pathname !== rota) void trocarDemanda(win.location.pathname, false);
    else atual?.raiz.dispatchEvent(new CustomEvent('flow:estado'));
  };
  win.addEventListener('popstate', aoVoltar);

  function mostrarErro(raiz: HTMLElement, t: Traduzir, chave: string): void {
    const palco = raiz.querySelector<HTMLElement>('[data-flow-stage]');
    if (!palco) return;
    palco.removeAttribute('aria-busy');
    const painel = doc.createElement('div');
    painel.className = 'flow-erro';
    painel.setAttribute('role', 'alert');
    const p = doc.createElement('p');
    p.textContent = t(chave);
    painel.appendChild(p);
    palco.replaceChildren(painel);
    palco.dataset.rendered = 'error';
  }

  async function montar(raiz: HTMLElement): Promise<void> {
    atual?.destruir();
    atual = undefined;
    const t = traduzirDe(raiz);
    const controles = raiz.querySelector<HTMLElement>('[data-flow-controls]');
    const palco = raiz.querySelector<HTMLElement>('[data-flow-stage]');
    const abas = raiz.querySelector<HTMLElement>('[data-flow-tabs]');
    // The selector sits in the breadcrumb, above the island; it takes the place of the name written by the server.
    const seletor = (raiz.closest('article') ?? raiz).querySelector<HTMLSelectElement>('[data-flow-select]');
    if (!controles || !palco || !abas) return;
    controles.hidden = false;
    if (seletor) {
      seletor.hidden = false;
      const nome = seletor.parentElement?.querySelector<HTMLElement>('[data-flow-atual]');
      if (nome) nome.hidden = true;
    }
    const corpo = raiz.querySelector<HTMLElement>('[data-flow-corpo]');
    if (corpo) corpo.hidden = false;
    palco.dataset.rendered = 'false';
    rota = win.location.pathname;

    const base = `${raiz.dataset.flowBase ?? ''}/${raiz.dataset.flowLocale ?? ''}`;
    /** Terms of the glossary, read once when the first panel opens. */
    let termos: Promise<TermosDoPainel> | undefined;
    let grafo: ModeloDeGrafo;
    /** As the guide writes it: the variants and the minimum path compare the raw returns. */
    let doGuia: ModeloDeGrafo;
    try {
      // D03: edge labels from the guide, not ids (the graph JSON keeps the ids for the contract and the parity).
      doGuia = await deps.carregarGrafo(raiz.dataset.flowId ?? '', base);
      grafo = comRotulosLegiveis(doGuia);
    } catch {
      mostrarErro(raiz, t, 'flow.error.graph');
      return;
    }

    let vivo = true;
    let instancia: InstanciaRenderizador | undefined;
    let perspectiva = '';
    let desenho = 0;
    /** Nó to highlight in the next draw: set when closing the modal goes through `history.back()` (the draw then comes from popstate). */
    let destaqueAgendado: string | undefined;
    /** The URL opened with a `persp` this site does not know: the default applies and the stored choice is ignored until the user chooses. */
    let perspDesconhecida = false;

    // The text alternative is the "Texto" Perspectiva of the same View (the page no longer repeats the flow as text below).
    const mostrarAlternativaTextual = (): void => {
      guardarPerspectiva(PERSPECTIVA_TEXTO, win);
      void desenhar(empurrar({ persp: PERSPECTIVA_TEXTO })).then(() => palco.focus());
    };

    // "Voltar": mirrors the entries this island pushes to `history` (see voltar.ts for the relation with the browser Back button).
    const historico = new HistoricoDeViews(win.location.hash);
    const rolagemDoPalco = (): Rolagem => ({ esq: palco.scrollLeft, topo: palco.scrollTop });
    const voltar = criarBotaoVoltar(doc, t, () => win.history.back());
    abas.before(voltar.elemento);

    const barra = criarBarraDeRaias(doc, grafo, t, {
      alternar: (id) => alternarRaia(id),
      abrir: (id) => ativarView(`raia:${id}`),
      expandirTudo: () => mudarExpansao({ view: VIEW_COMPLETO, raias: new Set(grafo.raias.map((r) => r.id)) }),
      recolherTudo: () => mudarExpansao({ view: VIEW_GERAL, raias: new Set() }),
      alternarAgrupamento: () => {
        const corrente = lerDaUrl(grafo, win);
        if (viewDe(grafo, corrente) !== VIEW_COMPLETO) return;
        // Same View, only how it is drawn: it rewrites the entry (no new Back step) and keeps the scroll.
        const proximo = atualizarEstado(grafo, { semRaias: !corrente.semRaias }, 'replace', win);
        historico.substituir(win.location.hash);
        void desenhar(proximo);
      },
    });
    abas.after(barra.elemento);

    // Barra "Subtarefas" (Requirement 5): same mechanism as the lane expansion (a push, the same redraw queue, the same View, zoom
    // and scroll). Nothing here draws by itself: `completo` with Subtarefas (about 10 s) only starts on the click.
    const barraSub = criarBarraDeSubtarefas(doc, grafo, t, {
      alternar: () => {
        const corrente = lerDaUrl(grafo, win);
        // On and off both clear the per-task set: "on" already covers every task, "off" returns to the drawing without Subtarefas (5.3).
        const exp = { ...corrente.exp, subtarefas: new Set<string>(), todasSubtarefas: !corrente.exp.todasSubtarefas };
        void desenhar(empurrar({ exp }));
      },
      alternarTarefa: (tarefa) => {
        const corrente = lerDaUrl(grafo, win);
        if (corrente.exp.todasSubtarefas || viewDe(grafo, corrente).startsWith('raia:')) return;
        const subtarefas = new Set(corrente.exp.subtarefas);
        if (!subtarefas.delete(tarefa)) subtarefas.add(tarefa);
        void desenhar(empurrar({ exp: { ...corrente.exp, subtarefas } }));
      },
    });
    barra.elemento.after(barraSub.elemento);

    // Seletor de Perspectiva: the choice goes to the Fragmento_de_Estado (a push, so Back undoes it) and to `localStorage`.
    // The state is merged, so View, Conjunto_Expandido, Subtarefas and Nó stay; only the drawing engine changes.
    const seletorPersp = criarSeletorDePerspectiva(doc, t, (id) => {
      // The list is not a drawing engine: it is not stored as the preferred Perspectiva.
      if (id === OPCAO_PASSOS) {
        void desenhar(empurrar({ vista: 'passos' })).then(() => passos.querySelector<HTMLElement>('h3')?.focus());
        voltar.atualizar(historico.podeVoltar);
        return;
      }
      const naLista = Boolean(lerDaUrl(grafo, win).vista);
      guardarPerspectiva(id, win);
      if (id === perspectiva && !naLista) return;
      // The entry we leave names its Perspectiva, so Back returns to it even though the stored choice changed.
      if (!fragmentoTemPersp(win.location.hash)) {
        atualizarEstado(grafo, { persp: perspectiva }, 'replace', win);
        historico.substituir(win.location.hash);
      }
      perspDesconhecida = false;
      void desenhar(empurrar({ persp: id, vista: undefined }));
    });
    const copiar = criarCopiarLink(doc, t, () => linkDaConfiguracao(win.location.href, lerDaUrl(grafo, win), { view: viewInicial(grafo), persp: perspectiva }));
    const lugarDaPersp = raiz.closest('article')?.querySelector<HTMLElement>('[data-flow-persp-lugar]');
    if (lugarDaPersp) lugarDaPersp.append(seletorPersp.elemento);
    else abas.before(seletorPersp.elemento);
    const acoes = raiz.querySelector<HTMLElement>('[data-flow-acoes]');
    acoes?.append(copiar.elemento);
    const info = montarInfo(raiz, t);

    // "Meus passos": a list in place of the stage, chosen in the Perspectiva selector; its state lives in the URL (`vista=passos`).
    const passos = doc.createElement('section');
    passos.hidden = true;
    passos.setAttribute('aria-label', t('flow.passos.titulo'));
    palco.before(passos);
    const detalhes = async (): Promise<Detalhes> => {
      const fluxo = await (deps.carregarFluxo ?? carregarFluxo)(raiz.dataset.flowId ?? '', base);
      return detalhesDoFluxo(grafo, contexto.ajustar(fluxo, false), contexto.ajustar(fluxo, true));
    };
    const desenharPassos = async (papel: string, min: boolean, meu: number): Promise<void> => {
      palco.hidden = true;
      passos.hidden = false;
      voltar.atualizar(historico.podeVoltar);
      const ids = lerSelecao(papel);
      let fluxo: Awaited<ReturnType<typeof carregarFluxo>>;
      try {
        fluxo = contexto.ajustar(await (deps.carregarFluxo ?? carregarFluxo)(raiz.dataset.flowId ?? '', base), true);
      } catch {
        passos.textContent = t('flow.error.graph');
        return;
      }
      await lente.aplicar(ids, min);
      if (!vivo || meu !== desenho) return;
      const papeis = ids.map((id, i) => ({ id, nome: fluxo.papeis.find((p) => p.id === id)?.nome ?? id, cor: CORES[i % CORES.length]! }));
      const caminho = min ? fluxo.caminhoMinimo : undefined;
      const visivel = caminho ? soDoCaminho(fluxo, foraDoCaminho(grafo, caminho)) : fluxo;
      const lista = passosDosPapeis(visivel, grafo, new Set(ids));
      // Closing the panel redraws the list right after it returned the focus: the same button of the same step gets it back.
      const focado = passos.contains(doc.activeElement) ? doc.activeElement?.getAttribute('aria-label') : null;
      const passoFocado = doc.activeElement?.closest<HTMLElement>('[data-passo]')?.dataset.passo;
      passos.replaceChildren(
        htmlDosPassos(doc, t, grafo, fluxo, lista, papeis, {
          alternativas: caminho?.alternativas,
          abrir: (id, origem) => void modal.abrir(id, origem),
          verNoDiagrama: (id) => {
            void desenhar(empurrar({ vista: undefined })).then(() => destacar(id));
          },
        }),
      );
      if (focado && passoFocado) {
        const item = [...passos.querySelectorAll<HTMLElement>('[data-passo]')].find((li) => li.dataset.passo === passoFocado);
        [...(item?.querySelectorAll('button') ?? [])].find((b) => b.getAttribute('aria-label') === focado)?.focus();
      }
      palco.dataset.rendered = 'true';
    };

    const desenhar = async (estado: EstadoDoFragmento, focar?: string, rolagem?: Rolagem, destacado?: string): Promise<void> => {
      // A highlight belongs to the draw that asked for it; the "Voltar" of the browser lands here with the one scheduled by `destacar`.
      if (destacado === undefined && destaqueAgendado !== undefined) {
        destacado = destaqueAgendado;
        focar ??= destacado;
      }
      destaqueAgendado = undefined;
      const meu = ++desenho;
      const view = viewDe(grafo, estado);
      contexto.verEtapa(view.startsWith('raia:') ? view.slice('raia:'.length) : undefined);
      seletorPersp.permitirPassos(Boolean(estado.papel));
      if (estado.vista && estado.papel) seletorPersp.atualizar(OPCAO_PASSOS);
      raiz.toggleAttribute('data-lista', Boolean(estado.vista && estado.papel));
      if (estado.vista && estado.papel) return desenharPassos(estado.papel, estado.min === true, meu);
      const saiuDosPassos = palco.hidden;
      passos.hidden = true;
      passos.replaceChildren();
      palco.hidden = false;
      // Same View (expanding, collapsing, Back inside the View): the user keeps the scroll of the stage, and the zoom lives in `interacao`.
      const esq = palco.scrollLeft;
      const topo = palco.scrollTop;
      const mesmaView = palco.dataset.view === view;
      // A redraw replaces the svg and drops the focus (Requirement 6.10: closing the modal returns it to a Nó, and Back redraws right after).
      const focoAntes =
        doc.activeElement instanceof Element && palco.contains(doc.activeElement) ? doc.activeElement.closest<HTMLElement>('[data-id]')?.dataset.id : undefined;
      marcarAba(raiz, view);
      void mostrarVista(raiz, view, raiz.dataset.flowBase ?? '');
      barra.atualizar(estado.exp.raias, !view.startsWith('raia:'), view === VIEW_COMPLETO ? estado.semRaias !== true : undefined);
      barraSub.atualizar(estado);
      voltar.atualizar(historico.podeVoltar);
      palco.dataset.view = view;
      palco.dataset.rendered = 'false';
      const diagrama = { ...paraDiagrama(estado, grafo), noDestacado: destacado };
      const escolhida = perspectivaEfetiva(estado.persp, perspDesconhecida || fragmentoTemPersp(win.location.hash), win);
      seletorPersp.atualizar(escolhida);
      // The stage says which Perspectiva draws it (CSS and the gesture help follow), and the zoom buttons hide in `texto`.
      palco.dataset.perspectiva = escolhida;
      interacao.aplicarPerspectiva(escolhida);
      if (!instancia || perspectiva !== escolhida) {
        instancia?.destruir();
        perspectiva = escolhida;
        const nova = await perspectivaDe(escolhida).montar(palco, grafo, diagrama, { t, mostrarAlternativaTextual, detalhes });
        if (!vivo) return nova.destruir();
        instancia = nova;
      } else {
        await instancia.atualizar(diagrama);
      }
      if (!vivo || meu !== desenho) return;
      if (rolagem) {
        palco.scrollLeft = rolagem.esq;
        palco.scrollTop = rolagem.topo;
      } else if (mesmaView) {
        palco.scrollLeft = esq;
        palco.scrollTop = topo;
      } else if (!destacado && escolhida !== PERSPECTIVA_TEXTO) {
        // A new View opens readable, fitted to the width with a floor (D08); zoom and scroll are the user's from then on.
        interacao.abrirLegivel();
      }
      if (focar) instancia?.focarNo(focar);
      else if (focoAntes && (doc.activeElement === doc.body || !doc.activeElement?.isConnected)) instancia?.focarNo(focoAntes);
      if (destacado) {
        // Requirement 8.4: bring the highlighted Nó into view (the stage scrolls, and so may the page).
        const alvo = [...palco.querySelectorAll('[data-destacado]')][0];
        (alvo as Element | undefined)?.scrollIntoView?.({ block: 'center', inline: 'center' });
      }
      await lente.aplicar(lerSelecao(estado.papel), estado.min);
      if (!vivo || meu !== desenho) return;
      palco.dataset.rendered = palco.querySelector('.flow-erro') ? 'error' : 'true';
    };

    /** Writes a state with `pushState` and, when the URL really changed, records the entry (and the scroll left behind) for "Voltar". */
    const empurrar = (mudanca: Partial<EstadoDoFragmento>): EstadoDoFragmento => {
      const antes = win.location.hash;
      const rolagem = rolagemDoPalco();
      const proximo = atualizarEstado(grafo, mudanca, 'push', win);
      if (win.location.hash !== antes) historico.empilhar(win.location.hash, rolagem);
      return proximo;
    };

    // Modal_de_Playbook: opening pushes `no=<id>` (Back closes it), closing undoes that push or, when the URL opened it, rewrites the entry.
    const modal = montarModal({
      raiz,
      grafo,
      t,
      gravar: (no, modo) => {
        if (modo === 'push') {
          empurrar({ no });
          voltar.atualizar(historico.podeVoltar);
        } else {
          atualizarEstado(grafo, { no }, 'replace', win);
          historico.substituir(win.location.hash);
        }
      },
      recuar: () => win.history.back(),
      focoReserva: () => palco,
      renderizar: criarRenderizadorDeConteudo({
        carregar: async () => contexto.ajustar(await (deps.carregarFluxo ?? carregarFluxo)(raiz.dataset.flowId ?? '', base), false),
        mudancasDoPasso: (id) => contexto.mudancasDoPasso(id),
        carregarTermos: () => {
          termos ??= carregarTermos(`${base}/api/glossario.json`);
          return termos;
        },
        carregarFatos: (url) => (deps.carregarFatos ?? carregarFatos)(url),
        papeisDaLente: () => lerSelecao(lerDaUrl(grafo, win).papel),
      }),
      abrirRaia: (id) => irParaRaia(id),
      destacarNo: (id) => destacar(id),
    });

    /**
     * "Destacar no Diagrama" (Requirements 8.3, 8.4): closes the modal (the page is inert while it is open), activates the View that
     * draws the Nó (expanding its lane or switching to its lane View, see destaque.ts), highlights it, scrolls to it and focuses it.
     * The highlight is not part of the URL: it lasts until the next redraw. History follows `irParaRaia`: the `no=` entry of this
     * opening becomes the entry of the new state, or is undone with Back when nothing changes, so there is no duplicate step.
     */
    const destacar = (id: string): void => {
      const corrente = lerDaUrl(grafo, win);
      const plano = planejarDestaque(grafo, corrente, id);
      if (!plano) return;
      const nosso = modal.fecharParaNavegar();
      const alteracao = { ...plano.mudanca, no: undefined };
      if (plano.mudanca) {
        const proximo = nosso ? atualizarEstado(grafo, alteracao, 'replace', win) : empurrar(alteracao);
        if (nosso) historico.substituir(win.location.hash);
        voltar.atualizar(historico.podeVoltar);
        void desenhar(proximo, plano.alvo, undefined, plano.alvo);
      } else if (nosso) {
        destaqueAgendado = plano.alvo; // undo the `no=` entry: the draw comes from the popstate
        win.history.back();
      } else {
        const proximo = atualizarEstado(grafo, { no: undefined }, 'replace', win);
        historico.substituir(win.location.hash);
        void desenhar(proximo, plano.alvo, undefined, plano.alvo);
      }
    };

    /** The button of a chamada de Raia (Requirement 4.2): closes the modal and activates the View of the called Raia. */
    const irParaRaia = (id: string): void => {
      const view = `raia:${id}`;
      const corrente = lerDaUrl(grafo, win);
      if (view === viewDe(grafo, corrente)) {
        modal.fechar(); // already there: the normal close undoes the `no=` push
        return;
      }
      const nosso = modal.fecharParaNavegar();
      const exp = { raias: new Set<string>(), subtarefas: new Set<string>(), todasSubtarefas: corrente.exp.todasSubtarefas };
      let proximo: EstadoDoFragmento;
      if (nosso) {
        // The entry of `no=` becomes the entry of the View: Back returns to where the modal was opened from, with no duplicate step.
        proximo = atualizarEstado(grafo, { view, exp, no: undefined }, 'replace', win);
        historico.substituir(win.location.hash);
      } else {
        proximo = empurrar({ view, exp, no: undefined });
      }
      voltar.atualizar(historico.podeVoltar);
      void desenhar(proximo).then(() => {
        if (vivo && (doc.activeElement === doc.body || !doc.activeElement?.isConnected))
          abas.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus();
      });
    };

    const ativarView = (view: string): void => {
      const corrente = lerDaUrl(grafo, win);
      if (view === viewDe(grafo, corrente) && !corrente.vista) return;
      // Leaving a View clears the expansion: `completo` and `exp` are the same thing, so a stale `exp` would reopen `completo`.
      const exp = { raias: new Set<string>(), subtarefas: new Set<string>(), todasSubtarefas: corrente.exp.todasSubtarefas };
      const proximo = empurrar({ view, exp, vista: undefined });
      void desenhar(proximo);
    };

    /** Writes a new Conjunto_Expandido to the URL (push: Back undoes it) and draws only that set. */
    const mudarExpansao = (m: { view: string; raias: Set<string> }, focar?: string): void => {
      const corrente = lerDaUrl(grafo, win);
      if (viewDe(grafo, corrente).startsWith('raia:')) return; // a lane View has no clusters to expand
      const exp = { ...corrente.exp, raias: m.raias, subtarefas: m.raias.size ? corrente.exp.subtarefas : new Set<string>() };
      const proximo = empurrar({ view: m.view, exp });
      void desenhar(proximo, focar);
    };
    const alternarRaia = (id: string, soExpandir = false, focar?: string): void => {
      const raias = new Set(lerDaUrl(grafo, win).exp.raias);
      if (raias.has(id)) {
        if (soExpandir) return;
        raias.delete(id);
      } else raias.add(id);
      mudarExpansao({ view: VIEW_GERAL, raias }, focar);
    };
    const aoExpandirRaia = (ev: Event): void =>
      alternarRaia((ev as CustomEvent<{ raia: string }>).detail.raia, true, (ev as CustomEvent<{ raia: string }>).detail.raia);
    const aoAbrirRaia = (ev: Event): void => ativarView(`raia:${(ev as CustomEvent<{ raia: string }>).detail.raia}`);

    const aoClicar = (ev: Event): void => {
      const aba = (ev.target as Element).closest<HTMLElement>('[role="tab"][data-view]');
      if (aba?.dataset.view) ativarView(aba.dataset.view);
    };
    // Manual activation: arrows move focus only, Enter/Space (native click) opens the View, so crossing `completo` never draws it.
    const aoTeclar = (ev: KeyboardEvent): void => {
      const lista = [...abas.querySelectorAll<HTMLElement>('[role="tab"]')];
      const i = lista.indexOf(ev.target as HTMLElement);
      if (i < 0) return;
      const destino =
        ev.key === 'ArrowRight'
          ? (i + 1) % lista.length
          : ev.key === 'ArrowLeft'
            ? (i - 1 + lista.length) % lista.length
            : ev.key === 'Home'
              ? 0
              : ev.key === 'End'
                ? lista.length - 1
                : -1;
      if (destino < 0) return;
      ev.preventDefault();
      for (const a of lista) a.tabIndex = a === lista[destino] ? 0 : -1;
      lista[destino]?.focus();
    };
    const aoMudarDemanda = (): void => {
      if (seletor?.value) void trocarDemanda(seletor.value, true);
    };
    // Back/forward inside the same Demanda: the URL state changed without a navigation.
    // The stack follows the browser: the scroll saved for the entry we came back to is restored after the redraw.
    const aoMudarEstado = (): void => {
      const soContexto = soMudouOContexto(historico.hashAtual, win.location.hash, grafo);
      const rolagem = historico.sincronizar(win.location.hash, rolagemDoPalco());
      contexto.aplicar();
      if (soContexto) {
        voltar.atualizar(historico.podeVoltar);
        return;
      }
      const estado = lerDaUrl(grafo, win);
      modal.sincronizar(estado.no); // Back/Forward over `no=` closes, opens or switches the Modal_de_Playbook
      void desenhar(estado, undefined, rolagem);
    };

    // Role lens: the URL wins over the stored preference; a change in the preferences updates the URL and only the marks.
    const lente = montarLente({
      raiz,
      palco,
      grafo,
      t,
      carregar: async () => contexto.ajustar(await (deps.carregarFluxo ?? carregarFluxo)(raiz.dataset.flowId ?? '', base), true),
      verTudo: () => {
        guardarPapel('', win);
        atualizarEstado(grafo, { min: undefined }, 'replace', win);
        trocarPapel('');
      },
      // Only the marks and the list change; the drawing stays, and Back undoes it.
      alternarMin: () => {
        const estado = empurrar({ min: lerDaUrl(grafo, win).min ? undefined : true });
        voltar.atualizar(historico.podeVoltar);
        // The 3D view writes the roles and the artifacts of each step, so it is drawn again; the camera stays where it is.
        if ((estado.vista && estado.papel) || perspectiva === PERSPECTIVA_3D) void desenhar(estado);
        else void lente.aplicar(lerSelecao(estado.papel), estado.min);
      },
    });
    const secaoDoMenu = raiz.querySelector<HTMLElement>('[data-contexto]');
    const menu = secaoDoMenu ? montarMenu(secaoDoMenu, t, win) : undefined;
    if (menu) acoes?.append(menu.botoes.barra);
    const contexto = montarContexto(secaoDoMenu, raiz, palco, grafo, {
      t,
      doGuia,
      ler: () => lerDaUrl(grafo, win),
      gravar: (escolhas, modo) => {
        if (modo === 'push') empurrar(escolhas);
        else {
          atualizarEstado(grafo, escolhas, 'replace', win);
          historico.substituir(win.location.hash);
        }
        voltar.atualizar(historico.podeVoltar);
      },
      verNoFluxo: (id) => {
        menu?.fecharPainel();
        // The role list has no drawing to point at: the stage comes back first.
        if (lerDaUrl(grafo, win).vista) void desenhar(empurrar({ vista: undefined })).then(() => destacar(id));
        else destacar(id);
      },
      aoMudar: (n) => menu?.contar(n),
      // The steps of a role and the minimum path depend on what is left of the flow.
      aoMudarFluxo: () => {
        const estado = lerDaUrl(grafo, win);
        if (estado.vista && estado.papel) void desenhar(estado);
        else void lente.aplicar(lerSelecao(estado.papel), estado.min);
      },
    });
    const trocarPapel = (papel: string): void => {
      const antes = lerDaUrl(grafo, win);
      const estado = atualizarEstado(grafo, { papel: papel || undefined, vista: papel ? antes.vista : undefined }, 'replace', win);
      historico.substituir(win.location.hash);
      seletorPersp.permitirPassos(Boolean(estado.papel));
      if (antes.vista) void desenhar(estado);
      else void lente.aplicar(lerSelecao(estado.papel), estado.min);
    };
    const aoMudarPreferencia = (): void => trocarPapel(lerPapel(win) ?? '');
    doc.addEventListener(EVENTO_PAPEIS, aoMudarPreferencia);

    abas.addEventListener('click', aoClicar);
    abas.addEventListener('keydown', aoTeclar);
    seletor?.addEventListener('change', aoMudarDemanda);
    raiz.addEventListener('flow:estado', aoMudarEstado);
    palco.addEventListener(EVENTO_EXPANDIR_RAIA, aoExpandirRaia);
    palco.addEventListener(EVENTO_ABRIR_RAIA, aoAbrirRaia);
    atual = {
      raiz,
      destruir() {
        vivo = false;
        doc.removeEventListener(EVENTO_PAPEIS, aoMudarPreferencia);
        lente.destruir();
        contexto.destruir();
        menu?.destruir();
        copiar.destruir();
        passos.remove();
        abas.removeEventListener('click', aoClicar);
        abas.removeEventListener('keydown', aoTeclar);
        seletor?.removeEventListener('change', aoMudarDemanda);
        raiz.removeEventListener('flow:estado', aoMudarEstado);
        palco.removeEventListener(EVENTO_EXPANDIR_RAIA, aoExpandirRaia);
        palco.removeEventListener(EVENTO_ABRIR_RAIA, aoAbrirRaia);
        barra.destruir();
        barraSub.destruir();
        seletorPersp.destruir();
        info?.destruir();
        voltar.destruir();
        modal.destruir();
        interacao.destruir();
        instancia?.destruir();
      },
    };

    const interacao = montarInteracao(palco, { t, aoExpandir: (valor) => menu?.aoExpandir(valor) });
    // The subtasks toggle sits beside "Tela expandida" (spec fluxo-de-demanda), in the bar that floats over the expanded stage.
    raiz.querySelector<HTMLElement>('.flow-zoom')?.append(barraSub.elemento);
    if (menu) raiz.querySelector<HTMLElement>('.flow-zoom')?.append(menu.botoes.flutuante);
    aliasDaUrl(win);
    perspDesconhecida = fragmentoTemPersp(win.location.hash) && !lerDaUrl(grafo, win).persp;
    const daUrl = lerDaUrl(grafo, win);
    const inicial = { ...daUrl, papel: daUrl.papel ?? lerPapel(win) };
    // Requirement 9: on a narrow screen the diagram opens too small, so the list of the role comes first. A URL that already chose
    // a view, a Perspectiva or a Nó wins, and so does a role with no step here (the diagram and the other demands help more).
    const escolheu = /[#&](?:view|persp|no|vista)=/.test(win.location.hash);
    const semPassos = Object.keys(JSON.parse(raiz.dataset.flowOutras ?? '{}') as Record<string, unknown>);
    const comPassos = lerSelecao(inicial.papel).some((p) => !semPassos.includes(p));
    if (!escolheu && comPassos && win.matchMedia?.('(max-width: 48rem)').matches) inicial.vista = 'passos';
    escreverEstado(inicial, 'replace', win); // canonical fragment: `view=visao` and old forms collapse to the current one
    historico.substituir(win.location.hash);
    contexto.aplicar();
    modal.sincronizar(inicial.no); // a URL with `no=` reopens the Modal_de_Playbook (an unknown `no` was already dropped by lerDaUrl)
    await desenhar(inicial);
  }

  async function trocarDemanda(destino: string, empilhar: boolean): Promise<void> {
    const meu = ++troca;
    try {
      const html = await deps.buscarPagina(destino);
      if (meu !== troca) return; // a newer choice owns the page
      const novo = new (win as Window & typeof globalThis).DOMParser().parseFromString(html, 'text/html');
      const artigoNovo = novo.querySelector('main article');
      const artigo = doc.querySelector('main article');
      if (!artigo || !artigoNovo?.querySelector('[data-island="flow"]')) throw new Error('página sem a ilha do fluxo');
      atual?.destruir();
      atual = undefined;
      artigo.replaceChildren(...[...artigoNovo.childNodes].map((n) => doc.importNode(n, true)));
      doc.title = novo.title;
      for (const sel of ['.lang-switch', 'link[rel="alternate"]']) {
        const antigos = [...doc.querySelectorAll(sel)];
        const novos = [...novo.querySelectorAll(sel)];
        antigos.forEach((a, i) => novos[i] && a.replaceWith(doc.importNode(novos[i] as Node, true)));
      }
      const papel = /[#&]papel=([^&]+)/.exec(win.location.hash)?.[1];
      const ctx = contextoQueSegue(/[#&]ctx=([^&]+)/.exec(win.location.hash)?.[1]);
      const eixos = [...artigo.querySelectorAll<HTMLElement>('[data-eixos-form] [data-eixo]')].map((e) => e.dataset.eixo ?? '');
      const variantes = variantesQueSeguem(/[#&]var=([^&]+)/.exec(win.location.hash)?.[1], eixos);
      const fragmento = [papel && `papel=${papel}`, variantes && `var=${variantes}`, ctx && `ctx=${ctx}`].filter(Boolean).join('&');
      if (empilhar) win.history.pushState(null, '', fragmento ? `${destino}#${fragmento}` : destino);
      const raiz = artigo.querySelector<HTMLElement>('[data-island="flow"]');
      if (raiz) await montar(raiz);
      artigo.querySelector<HTMLElement>('[data-flow-select]')?.focus();
    } catch {
      if (meu === troca) deps.navegar(destino); // never leave a half-swapped page: a real navigation shows the chosen Demanda
    }
  }

  return {
    montar,
    trocarDemanda,
    destruir() {
      win.removeEventListener('popstate', aoVoltar);
      atual?.destruir();
      atual = undefined;
    },
  };
}

/** Entry point of the page script: mounts the island when the page has one. */
export function iniciarIlhaDaPagina(): ControladorDaIlha | undefined {
  const raiz = document.querySelector<HTMLElement>('[data-island="flow"]');
  if (!raiz) return undefined;
  const controlador = criarControlador();
  void controlador.montar(raiz);
  return controlador;
}
