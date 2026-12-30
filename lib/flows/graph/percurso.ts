// SPDX-License-Identifier: MIT
// Where each step stands in the 3D view of a flow (spec variantes-e-fluxos-3d, design-3d.md). Computed, never simulated: the same graph
// always gives the same places. Pure TypeScript, no DOM and no three.js.
// One unit is 100 px of a card seen at 100% zoom. `x` follows the flow, `z` grows towards who is looking.
import type { ModeloDeGrafo } from '../schema/grafo';
import { projetar, type ArestaVisivel, type ConjuntoExpandido } from './expansao';

/** Size of a card, in units. The height is the tallest a card may get before it touches the one behind. */
export const CARTAO = { largura: 2.4, altura: 1.1 } as const;
/** Leaves room between two columns for the text of a link. */
const PASSO_X = 4.2;
const PASSO_Z = 2.1;
/** Extra depth per subtask listed under a card. */
const SUBTAREFA_Z = 0.72;
const MARGEM = 0.7;
const ENTRE_RAIAS = 1.1;
/** Collapsed lanes stand side by side, this many per row. */
const RAIAS_POR_FILA = 5;

export interface Lugar {
  /** Node id or `cluster:<raia>`. */
  id: string;
  raia: string;
  x: number;
  z: number;
}

/** Floor of a lane: center and size. */
export interface Folga {
  /** Extra depth behind the card (who works on it) and in front of it (its artifacts), in units. */
  atras: number;
  frente: number;
}

export interface Plataforma {
  raia: string;
  x: number;
  z: number;
  largura: number;
  profundidade: number;
}

export interface Percurso {
  lugares: Lugar[];
  plataformas: Plataforma[];
  ligacoes: ArestaVisivel[];
  /** Box of everything, from the left back corner. */
  limites: { x0: number; x1: number; z0: number; z1: number };
}

/** Column of each step: one after the farthest step that leads to it. A link that goes back in the flow does not push anything. */
function colunas(ids: readonly string[], ligacoes: ReadonlyArray<{ origem: string; destino: string }>): Map<string, number> {
  const posicao = new Map(ids.map((id, i) => [id, i]));
  const coluna = new Map(ids.map((id) => [id, 0]));
  const chegam = new Map<string, string[]>();
  for (const a of ligacoes) {
    const de = posicao.get(a.origem);
    const para = posicao.get(a.destino);
    if (de !== undefined && para !== undefined && de < para) chegam.set(a.destino, [...(chegam.get(a.destino) ?? []), a.origem]);
  }
  for (const id of ids) for (const antes of chegam.get(id) ?? []) coluna.set(id, Math.max(coluna.get(id) ?? 0, (coluna.get(antes) ?? 0) + 1));
  return coluna;
}

/** Lanes with a step that calls this one, in the order of the guide. */
export function raiasQueChamam(grafo: ModeloDeGrafo, raia: string | undefined): string[] {
  const quem = new Set(grafo.nos.filter((n) => raia && n.raiaChamada === raia && n.raia !== raia).map((n) => n.raia));
  return [...grafo.raias]
    .sort((a, b) => a.ordem - b.ordem)
    .map((r) => r.id)
    .filter((id) => quem.has(id));
}

const SEM_FOLGA: Folga = { atras: 0, frente: 0 };

/** Places of what the view draws. With `soRaia`, only that lane. `folgas` opens room around the cards that carry more than the label. */
export function percurso(grafo: ModeloDeGrafo, conjunto: ConjuntoExpandido, soRaia?: string, folgas?: ReadonlyMap<string, Folga>): Percurso {
  const folga = (id: string): Folga => folgas?.get(id) ?? SEM_FOLGA;
  const visivel = projetar(grafo, soRaia ? { ...conjunto, raias: new Set([soRaia]) } : conjunto);
  const raias = [...grafo.raias].sort((a, b) => a.ordem - b.ordem).filter((r) => !soRaia || r.id === soRaia);
  const lugares: Lugar[] = [];
  const plataformas: Plataforma[] = [];
  let z = 0;
  let naFila = 0;
  // Collapsed lanes of a row share the depth of the one that needs more.
  const recolhidas = raias.map((r) => folga(`cluster:${r.id}`));
  const atrasDaFila = Math.max(0, ...recolhidas.map((f) => f.atras));
  const frenteDaFila = Math.max(0, ...recolhidas.map((f) => f.frente));
  const fundoDaFila = CARTAO.altura + MARGEM * 2 + atrasDaFila + frenteDaFila;
  const fecharFila = (): void => {
    if (naFila) z += fundoDaFila + ENTRE_RAIAS;
    naFila = 0;
  };
  for (const raia of raias) {
    const nos = visivel.nos.filter((n) => n.raia === raia.id).sort((a, b) => a.ordem - b.ordem);
    if (!nos.length) {
      if (!visivel.clusters.some((c) => c.raia === raia.id && c.totais.nos > 0)) continue;
      const x = naFila * (CARTAO.largura + MARGEM * 2 + 0.5);
      const profundidade = fundoDaFila;
      lugares.push({ id: `cluster:${raia.id}`, raia: raia.id, x, z: z + MARGEM + atrasDaFila + CARTAO.altura / 2 });
      plataformas.push({ raia: raia.id, x, z: z + profundidade / 2, largura: CARTAO.largura + MARGEM * 2, profundidade });
      if (++naFila === RAIAS_POR_FILA) fecharFila();
      continue;
    }
    fecharFila();
    const coluna = colunas(
      nos.map((n) => n.id),
      // `arestas` goes through the called lanes; the raw transitions keep the order of the steps inside this one.
      grafo.transicoes ?? visivel.arestas,
    );
    const porColuna = new Map<number, typeof nos>();
    for (const n of nos) porColuna.set(coluna.get(n.id) ?? 0, [...(porColuna.get(coluna.get(n.id) ?? 0) ?? []), n]);
    const altura = (n: (typeof nos)[number]): number => PASSO_Z + folga(n.id).atras + folga(n.id).frente + n.subtarefas.length * SUBTAREFA_Z;
    const fundo = Math.max(...[...porColuna.values()].map((c) => c.reduce((s, n) => s + altura(n), 0)));
    for (const [c, daColuna] of porColuna) {
      let topo = z + MARGEM + (fundo - daColuna.reduce((s, n) => s + altura(n), 0)) / 2;
      for (const n of daColuna) {
        lugares.push({ id: n.id, raia: raia.id, x: c * PASSO_X, z: topo + folga(n.id).atras + PASSO_Z / 2 });
        topo += altura(n);
      }
    }
    const fim = Math.max(...porColuna.keys()) * PASSO_X;
    const profundidade = fundo + MARGEM * 2;
    plataformas.push({ raia: raia.id, x: fim / 2, z: z + profundidade / 2, largura: fim + CARTAO.largura + MARGEM * 2, profundidade });
    z += profundidade + ENTRE_RAIAS;
  }
  // A lane by itself also shows who calls it, outside its floor and on the left, as the lanes stand in the overview.
  const comeco = lugares.find((l) => l.raia === soRaia);
  const chamadoras = raiasQueChamam(grafo, soRaia);
  if (comeco) {
    const passo = (id: string): number => CARTAO.altura + MARGEM * 2 + folga(id).atras + folga(id).frente;
    const largura = CARTAO.largura + MARGEM * 2;
    const x = Math.min(...plataformas.map((p) => p.x - p.largura / 2)) - ENTRE_RAIAS - largura / 2;
    const total = chamadoras.reduce((s, r) => s + passo(`cluster:${r}`) + ENTRE_RAIAS, -ENTRE_RAIAS);
    // The middle of the group is level with the first step; a single one has its card on the same line.
    let topo = chamadoras.length === 1 ? comeco.z - MARGEM - folga(`cluster:${chamadoras[0]}`).atras - CARTAO.altura / 2 : comeco.z - total / 2;
    for (const raia of chamadoras) {
      const id = `cluster:${raia}`;
      const profundidade = passo(id);
      lugares.push({ id, raia, x, z: topo + MARGEM + folga(id).atras + CARTAO.altura / 2 });
      plataformas.push({ raia, x, z: topo + profundidade / 2, largura, profundidade });
      topo += profundidade + ENTRE_RAIAS;
    }
  }
  const chamadas: ArestaVisivel[] = comeco
    ? chamadoras.map((r) => ({ origem: `cluster:${r}`, destino: comeco.id, rotulo: 'chama', tracejada: false, quantidade: 1 }))
    : [];
  const desenhados = new Set(lugares.map((l) => l.id));
  // In a lane by itself the links are the raw transitions, as in the 2D: `arestas` goes through the called lanes, which are not here.
  const ligacoes: ArestaVisivel[] = soRaia && grafo.transicoes ? grafo.transicoes.map((a) => ({ ...a, quantidade: 1 })) : visivel.arestas;
  const borda = (f: (p: Plataforma) => number, m: (...n: number[]) => number): number => (plataformas.length ? m(...plataformas.map(f)) : 0);
  return {
    lugares,
    plataformas,
    ligacoes: [...chamadas, ...ligacoes].filter((a) => a.origem !== a.destino && desenhados.has(a.origem) && desenhados.has(a.destino)),
    limites: {
      x0: borda((p) => p.x - p.largura / 2, Math.min),
      x1: borda((p) => p.x + p.largura / 2, Math.max),
      z0: borda((p) => p.z - p.profundidade / 2, Math.min),
      z1: borda((p) => p.z + p.profundidade / 2, Math.max),
    },
  };
}
