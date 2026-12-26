// SPDX-License-Identifier: MIT
// Minimum path of a demand (spec experiencia-por-papel, Requirement 4): the steps without which it does not reach its main outcome.
// The guide declares the outcome (`desfecho_principal`) and, when the shortest route is not the usual one, the nodes the path has to
// go through (`caminho_passa_por`) or stay out of (`caminho_evita`). The rest is derived here from the Modelo_de_Grafo as the guide writes it (raw return values).
import type { ModeloDeGrafo, NoDoGrafo } from './schema/grafo';

export interface CaminhoMinimo {
  /** Every node of a best route, with the lanes it calls. Equivalent routes are all included. */
  nos: string[];
  /** Tasks of `nos` that an equivalent route does without: one of the options, not a mandatory step. */
  alternativas: string[];
  /** Tasks of one route, so equivalent options do not count twice. */
  tarefas: number;
}

/** A task weighs far more than a decision or a call: the best route has fewer tasks and, on a tie, fewer nodes. */
const PESO_TAREFA = 1000;

interface Rota {
  custo: number;
  nos: Set<string>;
  tarefas: Set<string>;
}

/** Best routes to `alvo`, joined; `sem` holds the nodes they may not use. */
function melhorRota(grafo: ModeloDeGrafo, alvo: NoDoGrafo, passaPor: readonly string[], sem: ReadonlySet<string>): Rota | undefined {
  const nos = new Map(grafo.nos.map((n) => [n.id, n]));
  const memoria = new Map<string, Rota | undefined>();

  /** Best routes of the called lane that end with the return written on the transition. */
  const daChamada = (no: NoDoGrafo, retorno: string): Rota[] => {
    const rotas = grafo.nos
      .filter((n) => n.raia === no.raiaChamada && n.tipo === 'fim' && n.retorno === retorno)
      .flatMap((n) => {
        const r = ate(n);
        return r ? [r] : [];
      });
    const menor = Math.min(...rotas.map((r) => r.custo));
    return rotas.filter((r) => r.custo === menor);
  };

  function ate(fim: NoDoGrafo): Rota | undefined {
    if (memoria.has(fim.id)) return memoria.get(fim.id);
    memoria.set(fim.id, undefined); // a lane that calls itself does not close a route
    const inicio = grafo.nos.find((n) => n.raia === fim.raia && n.tipo === 'inicio');
    if (!inicio) return undefined;
    // Dijkstra over (node, required nodes of this lane already visited).
    const exigidos = passaPor.filter((id) => nos.get(id)?.raia === fim.raia);
    const estado = (id: string, vistos: number): string => `${id}|${exigidos.includes(id) ? vistos | (1 << exigidos.indexOf(id)) : vistos}`;
    const partida = estado(inicio.id, 0);
    const chegada = `${fim.id}|${(1 << exigidos.length) - 1}`;
    const custo = new Map([[partida, 0]]);
    const antes = new Map<string, Array<{ de: string; chamadas: Rota[] }>>();
    const feitos = new Set<string>();
    for (;;) {
      let atual: string | undefined;
      for (const [k, c] of custo) if (!feitos.has(k) && (atual === undefined || c < custo.get(atual)!)) atual = k;
      if (atual === undefined || atual === chegada) break;
      feitos.add(atual);
      const [id, vistos] = atual.split('|') as [string, string];
      const no = nos.get(id)!;
      for (const t of grafo.transicoes ?? []) {
        if (t.origem !== id || sem.has(t.destino)) continue;
        const chamadas = no.tipo === 'chamada' ? daChamada(no, t.rotulo) : [];
        if (no.tipo === 'chamada' && chamadas.length === 0) continue;
        const total = custo.get(atual)! + (no.tipo === 'tarefa' ? PESO_TAREFA : 1) + (chamadas[0]?.custo ?? 0);
        const destino = estado(t.destino, Number(vistos));
        const melhor = custo.get(destino) ?? Number.POSITIVE_INFINITY;
        if (total > melhor) continue;
        custo.set(destino, total);
        antes.set(destino, [...(total === melhor ? antes.get(destino)! : []), { de: atual, chamadas }]);
      }
    }
    if (!custo.has(chegada)) return undefined;
    const rota: Rota = { custo: custo.get(chegada)!, nos: new Set(), tarefas: new Set() };
    const idDe = (k: string): string => k.split('|')[0]!;
    const fila = [chegada];
    const vistos = new Set(fila);
    for (let k = fila.pop(); k !== undefined; k = fila.pop()) {
      rota.nos.add(idDe(k));
      for (const p of antes.get(k) ?? []) {
        for (const r of p.chamadas) for (const id of r.nos) rota.nos.add(id);
        if (!vistos.has(p.de)) {
          vistos.add(p.de);
          fila.push(p.de);
        }
      }
    }
    // Going back to a step already done only to reach a required node is a detour, not a minimum path.
    if (new Set([...vistos].map(idDe)).size < vistos.size) return undefined;
    for (let k: string | undefined = chegada; k !== undefined; ) {
      if (nos.get(idDe(k))?.tipo === 'tarefa') rota.tarefas.add(idDe(k));
      const p: { de: string; chamadas: Rota[] } | undefined = antes.get(k)?.[0];
      for (const id of p?.chamadas[0]?.tarefas ?? []) rota.tarefas.add(id);
      k = p?.de;
    }
    memoria.set(fim.id, rota);
    return rota;
  }

  return ate(alvo);
}

/** Undefined when the outcome is not an end node, is out of reach, or a required node does not exist, is on no route or only fits by repeating a step. */
export function caminhoMinimo(
  grafo: ModeloDeGrafo,
  desfecho: string,
  passaPor: readonly string[] = [],
  evita: readonly string[] = [],
): CaminhoMinimo | undefined {
  const alvo = grafo.nos.find((n) => n.id === desfecho);
  if (alvo?.tipo !== 'fim') return undefined;
  const rota = melhorRota(grafo, alvo, passaPor, new Set(evita));
  // A required node of a lane the route does not call was never asked for: it has to show up in the result.
  if (!rota || passaPor.some((id) => !rota.nos.has(id))) return undefined;
  const nos = grafo.nos.filter((n) => rota.nos.has(n.id));
  return {
    nos: nos.map((n) => n.id),
    alternativas: nos.filter((n) => n.tipo === 'tarefa' && melhorRota(grafo, alvo, passaPor, new Set([...evita, n.id]))?.custo === rota.custo).map((n) => n.id),
    tarefas: rota.tarefas.size,
  };
}

/** Everything of the graph out of the path: other nodes, their Subtarefas, conditional Subtarefas and lanes with no node in it. */
export function foraDoCaminho(grafo: ModeloDeGrafo, caminho: Pick<CaminhoMinimo, 'nos'>): Set<string> {
  const dentro = new Set(caminho.nos);
  const fora = new Set<string>();
  for (const n of grafo.nos) {
    if (!dentro.has(n.id)) fora.add(n.id);
    for (const s of n.subtarefas) if (!dentro.has(n.id) || s.condicional) fora.add(s.id);
  }
  for (const r of grafo.raias) if (!grafo.nos.some((n) => n.raia === r.id && dentro.has(n.id))) fora.add(`cluster:${r.id}`);
  return fora;
}

type DemandaComDesfecho = { id: string; desfecho_principal?: unknown; caminho_passa_por?: unknown; caminho_evita?: unknown; caminho_observacao?: unknown };

/** What the guide declares for one demand, or undefined while its outcome was not reviewed. */
export function declaradoNaDemanda(
  d: DemandaComDesfecho | undefined,
): { desfecho: string; passaPor: string[]; evita: string[]; observacao?: string } | undefined {
  if (typeof d?.desfecho_principal !== 'string') return undefined;
  const ids = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
  return {
    desfecho: d.desfecho_principal,
    passaPor: ids(d.caminho_passa_por),
    evita: ids(d.caminho_evita),
    ...(typeof d.caminho_observacao === 'string' ? { observacao: d.caminho_observacao } : {}),
  };
}
