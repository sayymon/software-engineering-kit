// SPDX-License-Identifier: MIT
// Perspectiva `3d` (spec variantes-e-fluxos-3d, design-3d.md): each lane is a floor and each step a card standing on it. The card is a
// HTML element with `data-id` and the role of a button, like the nodes of the svg, so the click, the keyboard, the role lens, the context and the variants act on it as they do on the 2D
// drawing. three.js (cena-3d.ts) draws only the scenery and is downloaded only when this view is drawn. Without WebGL the 2D is drawn.
import type { ArestaVisivel } from '@lib/flows/graph/expansao';
import { CARTAO, percurso, type Folga, type Percurso } from '@lib/flows/graph/percurso';
import type { ModeloDeGrafo, NoDoGrafo } from '@lib/flows/schema/grafo';
import { menosMovimento } from '../../../common/scripts/movimento';
import type { EstadoDiagrama, InstanciaRenderizador, OpcoesDeMontagem, Renderizador } from '../contrato';
import { EVENTO_ABRIR_ITEM, EVENTO_ABRIR_NO, EVENTO_ABRIR_RAIA, EVENTO_ZOOM, type DetalheDoZoom } from '../interaction';
import { el } from '../modal-dom';
import type { Camera, Cena } from './cena-3d';
import type { ArtefatoDoPasso, DetalheDoPasso, Detalhes } from './detalhes-3d';
import { renderizadorMermaid } from './mermaid';

export const PERSPECTIVA_3D = '3d';
const PREFIXO_RAIA = 'raia:';
const PREFIXO_CLUSTER = 'cluster:';
const LIMITE_DE_CLIQUE_PX = 3;
/** How close to a link the pointer has to be: a finger is less precise. */
const ALCANCE_PX = 9;
const ALCANCE_DO_DEDO_PX = 20;
/** How much of the way to the target the camera covers in a frame of 60 per second. */
const SUAVIDADE = 0.16;
/** Seen well from above (owner request, 2026-12-30): most of the flow fits, and the floors still have depth. */
const INCLINACAO = 1.2;
/** Half of a card of one or two lines: the step stays on its place whatever hangs under it. */
const MEIO_DO_PASSO_PX = 30;
const MEIO_DO_PASSO = `-${MEIO_DO_PASSO_PX}px`;
/** An open list never gets shorter than this, even at the bottom of the stage. */
const MENOR_LISTA_PX = 96;
/** From far away, the active step grows to at least this scale, so that its text can be read. */
const ESCALA_DO_ATIVO = 0.75;
/** How far a step that left goes down, in units. */
const DESCIDA = 0.5;
/** Names above a card and per column of artifacts, when the list is long: the rest is counted, and appears on the active step. */
const MAX_NOMES = 2;
/** Fewer than this is not worth a count: the names are shown. */
const MINIMO_DO_RESTO = 3;
/** Units of width to open a lane together with who calls it. */
const LARGURA_COM_QUEM_CHAMA = 9;
const aVista = (total: number): number => (total - MAX_NOMES < MINIMO_DO_RESTO ? total : MAX_NOMES);
/** Room for the names of the roles, above the card: the first line, and each of the others. */
const FOLGA_DOS_PAPEIS = 0.15;
const LINHA_DE_PAPEIS = 0.22;
const LETRAS_DE_PAPEIS = 34;
/** Size of an artifact in the column, for the room kept in front of the card. */
const LETRAS_POR_LINHA = 15;
const LINHA_PX = 15;

/** Room the card needs besides itself, from what it writes. */
export function folgaDe(d: DetalheDoPasso | undefined): Folga {
  if (!d) return { atras: 0, frente: 0 };
  const coluna = (artefatos: readonly ArtefatoDoPasso[]): number => {
    const n = aVista(artefatos.length);
    const altura = artefatos.slice(0, n).reduce((s, a) => s + 11 + Math.ceil(a.nome.length / LETRAS_POR_LINHA) * LINHA_PX, 0);
    return artefatos.length ? 20 + altura + (artefatos.length > n ? 18 : 0) : 0;
  };
  const letras = d.papeis.slice(0, aVista(d.papeis.length)).join(' · ').length;
  const px = Math.max(coluna(d.entradas), coluna(d.saidas));
  return {
    atras: letras ? FOLGA_DOS_PAPEIS + (Math.ceil(letras / LETRAS_DE_PAPEIS) - 1) * LINHA_DE_PAPEIS : 0,
    frente: px ? px / 100 / Math.sin(INCLINACAO) : 0,
  };
}

interface Cartao {
  id: string;
  caixa: HTMLElement;
  botao: HTMLElement;
  x: number;
  z: number;
  desce: number;
}

export interface Dependencias3d {
  cena(doc: Document): Promise<Cena>;
  reserva: Renderizador;
}

const dependenciasPadrao: Dependencias3d = {
  cena: async (doc) => (await import('./cena-3d')).criarCena(doc),
  reserva: renderizadorMermaid,
};

export function criarRenderizador3d(deps: Dependencias3d = dependenciasPadrao): Renderizador {
  return {
    perspectiva: PERSPECTIVA_3D,
    async montar(container, grafo, estado, opcoes): Promise<InstanciaRenderizador> {
      const doc = container.ownerDocument;
      const t = opcoes?.t ?? ((chave: string) => chave);
      let cena: Cena;
      try {
        cena = await deps.cena(doc);
      } catch {
        const aviso = el(doc, 'p', 'flow-3d__aviso', t('flow.persp.3d.sem'));
        aviso.setAttribute('role', 'status');
        container.appendChild(aviso);
        const plana = await deps.reserva.montar(container, grafo, estado, opcoes);
        return {
          ...plana,
          destruir() {
            aviso.remove();
            plana.destruir();
          },
        };
      }
      const instancia = montarCena(container, grafo, cena, t, opcoes?.detalhes);
      await instancia.atualizar(estado);
      return instancia;
    },
  };
}

function montarCena(
  container: HTMLElement,
  grafo: ModeloDeGrafo,
  cena: Cena,
  t: (chave: string, vars?: Record<string, string | number>) => string,
  lerDetalhes: OpcoesDeMontagem['detalhes'],
): InstanciaRenderizador {
  const doc = container.ownerDocument;
  const win = doc.defaultView as Window & typeof globalThis;
  const raiz = el(doc, 'div', 'flow-3d');
  raiz.setAttribute('data-perspectiva', PERSPECTIVA_3D);
  const camada = el(doc, 'div', 'flow-3d__passos');
  const dica = el(doc, 'div', 'flow-3d__dica');
  dica.setAttribute('aria-hidden', 'true');
  dica.hidden = true;
  raiz.append(cena.canvas, camada, dica);
  container.appendChild(raiz);

  const cores = new Map(grafo.raias.map((r) => [r.id, r.cor]));
  const nomes = new Map(grafo.raias.map((r) => [r.id, r.nome]));
  const nos = new Map(grafo.nos.map((n) => [n.id, n]));
  const tarefasDa = (raia: string): number => grafo.nos.filter((n) => n.raia === raia && n.tipo === 'tarefa').length;
  let detalhes: Detalhes | undefined;
  let atual: Percurso = { lugares: [], plataformas: [], ligacoes: [], limites: { x0: 0, x1: 0, z0: 0, z1: 0 } };
  let cartoes: Cartao[] = [];
  let placas: Array<{ caixa: HTMLElement; x: number; z: number }> = [];
  let condicoes: Array<{ caixa: HTMLElement; origem: string; x: number; z: number }> = [];
  let ativo: string | undefined;
  let apontada: ArestaVisivel | undefined;
  let estadoAtual: EstadoDiagrama | undefined;
  let pedido = 0;
  let vivo = true;
  const camera: Camera = { x: 0, z: 0, zoom: 1, giro: 0, inclinacao: INCLINACAO };
  const alvo: Camera = { ...camera };
  let quadro = 0;
  let antes = 0;

  const escalaDe = (escala: number, estaAtivo: boolean): number => (estaAtivo ? Math.max(ESCALA_DO_ATIVO, escala) : escala);
  const posicionar = (caixa: HTMLElement, x: number, z: number, desce: number, topo = '-50%'): void => {
    const p = cena.projetar(x, z, desce);
    caixa.style.transform = p.visivel
      ? `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) scale(${escalaDe(p.escala, caixa.hasAttribute('data-ativo')).toFixed(3)}) translate(-50%, ${topo})`
      : 'translate(-9999px, 0)';
    caixa.style.zIndex = String(Math.max(1, 10000 - Math.round(p.profundidade * 20)) + (caixa.hasAttribute('data-ativo') ? 10000 : 0));
  };
  /** The open lists of the active step end at the edge of the stage and scroll inside: past it nobody could reach the last names. */
  const caberNoPalco = (c: Cartao): void => {
    const dados = c.caixa.querySelector<HTMLElement>('.flow-3d__dados');
    if (!dados) return;
    const p = cena.projetar(c.x, c.z, c.desce);
    const livre = (raiz.clientHeight - p.y) / escalaDe(p.escala, c.id === ativo) + MEIO_DO_PASSO_PX - dados.offsetTop - 8;
    dados.style.maxHeight = c.id === ativo ? `${Math.max(MENOR_LISTA_PX, Math.floor(livre))}px` : '';
  };
  const saiu = (c: Cartao): boolean => c.botao.hasAttribute('data-fora') || c.botao.hasAttribute('data-papel-fora');
  const desenharQuadro = (agora: number): void => {
    quadro = 0;
    const passo = menosMovimento(doc) ? 1 : 1 - (1 - SUAVIDADE) ** Math.min(6, Math.max(1, (agora - antes) / 16.7));
    antes = agora;
    let falta = false;
    const chegar = (de: number, para: number): number => {
      if (Math.abs(para - de) < 0.002 || passo === 1) return para;
      falta = true;
      return de + (para - de) * passo;
    };
    for (const k of ['x', 'z', 'zoom', 'giro', 'inclinacao'] as const) camera[k] = chegar(camera[k], alvo[k]);
    cena.mover(camera);
    for (const c of cartoes) {
      c.desce = chegar(c.desce, saiu(c) ? DESCIDA : 0);
      posicionar(c.caixa, c.x, c.z, c.desce, MEIO_DO_PASSO); // the subtasks hang under the step
      caberNoPalco(c);
    }
    for (const p of placas) posicionar(p.caixa, p.x, p.z, 0.45);
    for (const c of condicoes) {
      c.caixa.hidden = c.origem !== ativo;
      if (!c.caixa.hidden) {
        posicionar(c.caixa, c.x, c.z, 0.2);
        c.caixa.style.zIndex = '20001'; // over the open lists of the active step
      }
    }
    cena.renderizar();
    if (falta) pedir();
  };
  function pedir(): void {
    if (!quadro) quadro = win.requestAnimationFrame(desenharQuadro);
  }

  const ativar = (id: string | undefined): void => {
    if (id === ativo) return;
    ativo = id;
    for (const c of cartoes) c.caixa.toggleAttribute('data-ativo', c.id === id);
    cena.realcar(id, apontada);
    pedir();
  };
  const nomeDe = (id: string): string => nos.get(id)?.rotulo ?? (id.startsWith(PREFIXO_CLUSTER) ? (nomes.get(id.slice(PREFIXO_CLUSTER.length)) ?? id) : id);
  /** The text of a link shows up on it, next to the pointer: the condition, and the steps it joins. */
  const apontar = (ligacao: ArestaVisivel | undefined, x = 0, y = 0): void => {
    if (ligacao !== apontada) {
      apontada = ligacao;
      dica.hidden = !ligacao;
      raiz.toggleAttribute('data-na-ligacao', !!ligacao);
      if (ligacao) {
        const condicao = ligacao.quantidade > 1 ? t('flow.persp.3d.ligacoes', { n: ligacao.quantidade }) : ligacao.rotulo;
        const caminho = el(doc, 'span', undefined, `${nomeDe(ligacao.origem)} \u2192 ${nomeDe(ligacao.destino)}`);
        dica.replaceChildren(...(condicao ? [el(doc, 'strong', undefined, condicao)] : []), caminho);
      }
      cena.realcar(ativo, ligacao);
      pedir();
    }
    if (!ligacao) return;
    const meia = dica.offsetWidth / 2 + 4;
    const acima = y - dica.offsetHeight - 14;
    dica.style.left = `${Math.max(meia, Math.min(raiz.clientWidth - meia, x))}px`;
    dica.style.top = `${acima > 4 ? acima : y + 20}px`;
  };
  const apontarEm = (ev: PointerEvent, alcance: number): void => {
    const r = raiz.getBoundingClientRect();
    const x = ev.clientX - r.left;
    const y = ev.clientY - r.top;
    const livre = raiz.contains(ev.target as Node) && !(ev.target as Element).closest('.flow-3d__cartao, .flow-3d__placa');
    apontar(livre ? cena.ligacaoEm(x, y, alcance) : undefined, x, y);
  };
  const pintarCenario = (): void => {
    const fora = new Set(cartoes.filter(saiu).map((c) => c.id));
    cena.desenhar(atual, cores, fora, CARTAO.largura);
    cena.realcar(ativo, apontada);
    pedir();
  };

  /** The step whose lists are open for what is under the pointer: over the step or its count, and while the pointer is on its lists. */
  const cartaoSob = (alvo: EventTarget | null): string | undefined => {
    const caixa = (alvo as Element | null)?.closest?.<HTMLElement>('.flow-3d__cartao');
    const id = cartoes.find((c) => c.caixa === caixa)?.id;
    return id && (id === ativo || (alvo as Element).closest('.flow-3d__passo, .flow-3d__mais')) ? id : undefined;
  };

  /** The names past the ones in sight stay in the page for screen readers, and show up on the active step. */
  const listar = (lista: HTMLElement, nomes: readonly HTMLElement[]): void => {
    const maximo = aVista(nomes.length);
    nomes.forEach((n, i) => {
      if (i >= maximo) n.classList.add('flow-3d__resto');
    });
    lista.append(...nomes);
    if (nomes.length <= maximo) return;
    const mais = el(doc, 'li', 'flow-3d__mais', `+${nomes.length - maximo}`);
    mais.setAttribute('aria-hidden', 'true');
    lista.append(mais);
  };
  const quemFaz = (d: DetalheDoPasso): HTMLElement => {
    const ul = el(doc, 'ul', 'flow-3d__papeis');
    ul.setAttribute('aria-label', t('flow.persp.3d.papeis'));
    const nomes = d.papeis.map((nome) => el(doc, 'li', undefined, nome));
    listar(ul, nomes);
    return ul;
  };
  const artefatos = (d: DetalheDoPasso): HTMLElement => {
    const dados = el(doc, 'div', 'flow-3d__dados');
    for (const [lado, nomes] of [
      ['entra', d.entradas],
      ['sai', d.saidas],
    ] as const) {
      if (!nomes.length) continue;
      const coluna = el(doc, 'div', `flow-3d__${lado}`);
      const ul = el(doc, 'ul');
      listar(
        ul,
        nomes.map((a) => {
          const li = el(doc, 'li');
          const b = el(doc, 'button', undefined, a.nome);
          b.type = 'button';
          b.dataset.artefato = a.id;
          li.append(b);
          return li;
        }),
      );
      coluna.append(el(doc, 'span', undefined, t(`flow.persp.3d.${lado}`)), ul);
      dados.append(coluna);
    }
    return dados;
  };

  const conteudoDoPasso = (no: NoDoGrafo, comSubtarefas: boolean): HTMLElement[] => {
    const b = el(doc, 'div', 'flow-3d__passo', no.rotulo);
    b.dataset.tipo = no.tipo;
    b.dataset.id = no.id;
    const partes: HTMLElement[] = [b];
    if (comSubtarefas && no.subtarefas.length) {
      const ul = el(doc, 'ul', 'flow-3d__subtarefas');
      for (const s of no.subtarefas) {
        const li = el(doc, 'li');
        const bs = el(doc, 'div', 'flow-3d__subtarefa', s.rotulo);
        bs.dataset.id = s.id;
        li.append(bs);
        ul.append(li);
      }
      partes.push(ul);
    }
    return partes;
  };

  const desenhar = (e: EstadoDiagrama): void => {
    const soRaia = e.view.startsWith(PREFIXO_RAIA) ? e.view.slice(PREFIXO_RAIA.length) : undefined;
    const chama = (raia: string): boolean => soRaia !== undefined && raia !== soRaia;
    const folgas = detalhes && new Map([...detalhes].map(([id, d]) => [id, folgaDe(d)]));
    atual = percurso(grafo, { ...e.expandidas, todasSubtarefas: e.subtarefas || e.expandidas.todasSubtarefas }, soRaia, folgas);
    ativo = undefined;
    apontar(undefined);
    cartoes = atual.lugares.map((l) => {
      const caixa = el(doc, 'div', 'flow-3d__cartao');
      caixa.style.setProperty('--raia-cor', cores.get(l.raia) ?? '#888888');
      const no = nos.get(l.id);
      if (no) caixa.append(...conteudoDoPasso(no, e.subtarefas || e.expandidas.todasSubtarefas || e.expandidas.subtarefas.has(no.id)));
      else {
        const b = el(doc, 'div', 'flow-3d__passo', nomes.get(l.raia) ?? l.raia);
        b.dataset.tipo = 'raia';
        // Who calls the lane goes to its own view; a collapsed lane of the overview opens in place, which the interaction does by the id.
        if (chama(l.raia)) b.dataset.vaiPara = l.raia;
        else b.dataset.id = l.id;
        const n = tarefasDa(l.raia);
        if (n) b.append(el(doc, 'small', undefined, t(n === 1 ? 'flow.persp.3d.tarefa' : 'flow.persp.3d.tarefas', { n })));
        if (!chama(l.raia)) b.setAttribute('aria-expanded', 'false');
        caixa.append(b);
      }
      const d = detalhes?.get(l.id);
      const passoDaCaixa = caixa.firstElementChild as HTMLElement;
      if (d && (d.entradas.length || d.saidas.length)) passoDaCaixa.after(artefatos(d));
      if (d?.papeis.length) passoDaCaixa.after(quemFaz(d));
      for (const b of caixa.querySelectorAll<HTMLElement>('[data-id], [data-vai-para]')) {
        b.setAttribute('role', 'button');
        b.tabIndex = 0;
      }
      return { id: l.id, caixa, botao: caixa.firstElementChild as HTMLElement, x: l.x, z: l.z, desce: 0 };
    });
    placas = atual.plataformas
      .filter((p) => chama(p.raia) || atual.lugares.some((l) => l.raia === p.raia && !l.id.startsWith(PREFIXO_CLUSTER)))
      .map((p) => {
        // The name of the lane opens the panel of the step that calls it. The lane that starts the flow is called by nobody.
        const passoQueChama = chama(p.raia) ? undefined : grafo.nos.find((n) => n.raiaChamada === p.raia && n.raia !== p.raia);
        const nome = chama(p.raia) ? t('flow.persp.3d.quem_chama') : (nomes.get(p.raia) ?? p.raia);
        const caixa = passoQueChama ? el(doc, 'button', 'flow-3d__placa', nome) : el(doc, 'div', 'flow-3d__placa', nome);
        if (passoQueChama) {
          (caixa as HTMLButtonElement).type = 'button';
          caixa.dataset.abreNo = passoQueChama.id;
        }
        caixa.style.setProperty('--raia-cor', cores.get(p.raia) ?? '#888888');
        return { caixa, x: p.x - p.largura / 2 + 1, z: p.z - p.profundidade / 2 };
      });
    const lugar = new Map(atual.lugares.map((l) => [l.id, l]));
    condicoes = atual.ligacoes.flatMap((a) => {
      const de = lugar.get(a.origem);
      const para = lugar.get(a.destino);
      if (!a.rotulo || !de || !para) return [];
      const caixa = el(doc, 'div', 'flow-3d__condicao', a.rotulo);
      caixa.setAttribute('aria-hidden', 'true');
      return [{ caixa, origem: a.origem, x: de.x + (para.x - de.x) * 0.5, z: de.z + (para.z - de.z) * 0.5 }];
    });
    camada.replaceChildren(...placas.map((p) => p.caixa), ...cartoes.map((c) => c.caixa), ...condicoes.map((c) => c.caixa));
    for (const [atributo, id] of [
      ['data-selecionado', e.noSelecionado],
      ['data-destacado', e.noDestacado],
    ] as const)
      if (id) [...camada.querySelectorAll<HTMLElement>('[data-id]')].find((b) => b.dataset.id === id)?.setAttribute(atributo, 'true');
    // The interaction measures the drawing with these, as it does with the size of the svg.
    raiz.dataset.cenaLargura = String(Math.round((atual.limites.x1 - atual.limites.x0) * 100));
    raiz.dataset.cenaAltura = String(Math.round((atual.limites.z1 - atual.limites.z0) * 100 * Math.sin(INCLINACAO)));
    estadoAtual = e;
    pintarCenario();
    if (e.noDestacado) mirar(e.noDestacado);
  };

  function mirar(id: string): void {
    const dono = grafo.nos.find((n) => n.id === id || n.subtarefas.some((s) => s.id === id));
    const l = atual.lugares.find((p) => p.id === id || p.id === dono?.id);
    if (!l) return;
    alvo.x = l.x;
    alvo.z = l.z;
    pedir();
  }
  /** Start of the flow in the top left corner, or the whole drawing in the middle when it fits. */
  const irAoComeco = (): void => {
    const { x1, z0, z1 } = atual.limites;
    const largura = raiz.clientWidth / 100 / alvo.zoom;
    const fundo = raiz.clientHeight / 100 / alvo.zoom / Math.sin(INCLINACAO);
    // Without room for who calls the lane and its first steps, the view starts at the lane; who calls it is a drag away.
    const x0 = largura < LARGURA_COM_QUEM_CHAMA ? Math.min(...atual.plataformas.slice(0, 1).map((p) => p.x - p.largura / 2)) : atual.limites.x0;
    alvo.x = x1 - x0 <= largura ? (x0 + x1) / 2 : x0 + largura * 0.42;
    alvo.z = z1 - z0 <= fundo ? (z0 + z1) / 2 : z0 + fundo * 0.38;
    alvo.giro = 0;
    alvo.inclinacao = INCLINACAO;
  };

  // --- gestures: a drag walks, Shift or the right button turns ---
  let gesto: { id: number; x: number; y: number; gira: boolean; andou: boolean } | undefined;
  const aoApertar = (ev: PointerEvent): void => {
    if (gesto || (ev.button !== 0 && ev.button !== 2)) return;
    gesto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, gira: ev.button === 2 || ev.shiftKey, andou: false };
  };
  const aoMover = (ev: PointerEvent): void => {
    if (!gesto && ev.pointerType === 'mouse') {
      ativar(cartaoSob(ev.target));
      apontarEm(ev, ALCANCE_PX);
    }
    if (!gesto || gesto.id !== ev.pointerId) return;
    const dx = ev.clientX - gesto.x;
    const dy = ev.clientY - gesto.y;
    if (!gesto.andou && Math.hypot(dx, dy) <= LIMITE_DE_CLIQUE_PX) return;
    Object.assign(gesto, { x: ev.clientX, y: ev.clientY, andou: true });
    apontar(undefined);
    if (gesto.gira) {
      alvo.giro = Math.max(-1.2, Math.min(1.2, alvo.giro - dx * 0.005));
      alvo.inclinacao = Math.max(0.5, Math.min(1.4, alvo.inclinacao + dy * 0.004));
    } else andar(-dx, -dy);
    pedir();
  };
  function andar(dx: number, dy: number): void {
    const u = 1 / 100 / alvo.zoom;
    const px = dx * u;
    const pz = (dy * u) / Math.sin(alvo.inclinacao);
    const { x0, x1, z0, z1 } = atual.limites;
    alvo.x = Math.max(x0, Math.min(x1, alvo.x + px * Math.cos(alvo.giro) + pz * Math.sin(alvo.giro)));
    alvo.z = Math.max(z0, Math.min(z1, alvo.z + pz * Math.cos(alvo.giro) - px * Math.sin(alvo.giro)));
    pedir();
  }
  const aoSoltar = (ev: PointerEvent): void => {
    if (gesto?.id !== ev.pointerId) return;
    // Without a mouse there is no hover: a tap on the link shows its text.
    if (ev.type === 'pointerup' && ev.pointerType !== 'mouse' && !gesto.andou) {
      ativar(cartaoSob(ev.target));
      apontarEm(ev, ALCANCE_DO_DEDO_PX);
    }
    gesto = undefined;
  };
  const aoSair = (ev: PointerEvent): void => {
    if (ev.pointerType === 'mouse') apontar(undefined);
  };
  const semMenu = (ev: Event): void => ev.preventDefault();
  const aoZoom = (ev: Event): void => {
    apontar(undefined);
    const { zoom, abrir } = (ev as CustomEvent<DetalheDoZoom>).detail;
    alvo.zoom = zoom;
    if (abrir) {
      irAoComeco();
      Object.assign(camera, alvo); // a new view opens in place: there is nothing to travel from
      if (estadoAtual?.noDestacado) mirar(estadoAtual.noDestacado);
    }
    pedir();
  };
  const aoFocar = (ev: FocusEvent): void => {
    const alvoDoFoco = ev.target as HTMLElement;
    // An artifact opens the lists of its step, so that the focus never lands on something hidden.
    const c = cartoes.find((x) => x.caixa.contains(alvoDoFoco));
    if (!c) return;
    ativar(c.id);
    if (alvoDoFoco.matches(':focus-visible')) mirar(c.id);
    pedir();
  };
  const aoClicar = (ev: MouseEvent): void => {
    const { artefato, abreNo, vaiPara } =
      (ev.target as Element).closest<HTMLElement>('[data-artefato], [data-abre-no], [data-vai-para]')?.dataset ?? ({} as DOMStringMap);
    const pedirA = (evento: string, detail: Record<string, string>): boolean => raiz.dispatchEvent(new win.CustomEvent(evento, { detail, bubbles: true }));
    if (artefato) pedirA(EVENTO_ABRIR_ITEM, { tipo: 'artefato', id: artefato });
    else if (abreNo) pedirA(EVENTO_ABRIR_NO, { id: abreNo });
    else if (vaiPara) pedirA(EVENTO_ABRIR_RAIA, { raia: vaiPara });
  };
  const aoTeclar = (ev: KeyboardEvent): void => {
    const alvoDaTecla = ev.target as HTMLElement;
    if (alvoDaTecla.dataset?.vaiPara && (ev.key === 'Enter' || ev.key === ' ')) {
      ev.preventDefault();
      alvoDaTecla.click();
      return;
    }
    if (ev.target !== container || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const d = ({ ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] } as Record<string, [number, number]>)[ev.key];
    if (d) andar(...d);
  };
  const ouvintes: Array<[string, (ev: never) => void]> = [
    ['pointerdown', aoApertar],
    ['pointermove', aoMover],
    ['pointerup', aoSoltar],
    ['pointercancel', aoSoltar],
    ['pointerleave', aoSair],
    ['contextmenu', semMenu],
    [EVENTO_ZOOM, aoZoom],
    ['focusin', aoFocar],
    ['click', aoClicar],
    ['keydown', aoTeclar],
  ];
  for (const [tipo, f] of ouvintes) container.addEventListener(tipo, f as unknown as EventListener);

  const medir = (): void => {
    cena.redimensionar(raiz.clientWidth, raiz.clientHeight);
    pedir();
  };
  const tamanho = new win.ResizeObserver(medir);
  tamanho.observe(raiz);
  // The context, the variants and the lens mark the cards after the draw: the scenery follows what left.
  const marcas = new win.MutationObserver(pintarCenario);
  marcas.observe(camada, { subtree: true, attributes: true, attributeFilter: ['data-fora', 'data-papel-fora'] });

  medir();

  return {
    async atualizar(e) {
      const meu = ++pedido;
      const lidos = await lerDetalhes?.().catch(() => undefined);
      if (!vivo || meu !== pedido) return;
      detalhes = lidos;
      desenhar(e);
    },
    focarNo(idNo) {
      const b = [...camada.querySelectorAll<HTMLElement>('[data-id]')].find((x) => x.dataset.id === idNo);
      b?.focus({ preventScroll: true });
      if (b) mirar(idNo);
    },
    destruir() {
      vivo = false;
      if (quadro) win.cancelAnimationFrame(quadro);
      tamanho.disconnect();
      marcas.disconnect();
      for (const [tipo, f] of ouvintes) container.removeEventListener(tipo, f as unknown as EventListener);
      cena.destruir();
      raiz.remove();
    },
  };
}

export const renderizador3d: Renderizador = criarRenderizador3d();
