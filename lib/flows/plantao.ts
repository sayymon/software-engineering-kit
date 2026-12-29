// SPDX-License-Identifier: MIT
// On-call list of a demand (spec lacunas-por-papel, area of SRE, R1): the short checklist for whoever holds the incident.
// The guide only lists ids (`modo_plantao`); every word comes from the nodes, so nothing is copied.
import { caminhoMinimo, declaradoNaDemanda } from './caminho';
import type { ModeloDeGrafo, NoDoGrafo } from './schema/grafo';

/** Above this the list stops being something one person follows in the middle of an incident. */
export const MAXIMO_DE_ITENS = 35;

export interface FaseDeclarada {
  fase: string;
  itens?: string[];
  um_de?: string[];
}
type DemandaComPlantao = Parameters<typeof declaradoNaDemanda>[0] & { modo_plantao?: unknown };

export interface FaseDoPlantao {
  no: NoDoGrafo;
  /** Tasks of which only one applies, by severity or by on-call model. */
  umDe: NoDoGrafo[];
  /** `saidas`: what each answer of a decision leads to. Empty for a task. */
  itens: Array<{ no: NoDoGrafo; saidas: Array<{ resposta: string; leva?: string }> }>;
}

export const plantaoDeclarado = (d: DemandaComPlantao | undefined): FaseDeclarada[] =>
  Array.isArray(d?.modo_plantao) ? (d.modo_plantao as FaseDeclarada[]) : [];

export function fasesDoPlantao(grafo: ModeloDeGrafo, declarado: FaseDeclarada[]): FaseDoPlantao[] {
  const nos = new Map(grafo.nos.map((n) => [n.id, n]));
  const achar = (ids: string[] = []): NoDoGrafo[] => ids.flatMap((id) => nos.get(id) ?? []);
  const saidas = (no: NoDoGrafo) =>
    no.tipo !== 'bifurcacao'
      ? []
      : (grafo.transicoes ?? [])
          .filter((t) => t.origem === no.id)
          .map((t) => {
            const destino = nos.get(t.destino);
            // Many answers already say the step they lead to.
            const repete = destino && t.rotulo.toLowerCase().includes(destino.rotulo.toLowerCase());
            return { resposta: t.rotulo, ...(destino?.tipo === 'tarefa' && !repete ? { leva: destino.rotulo } : {}) };
          });
  return declarado.flatMap((f) => {
    const no = nos.get(f.fase);
    return no ? [{ no, umDe: achar(f.um_de), itens: achar(f.itens).map((n) => ({ no: n, saidas: saidas(n) })) }] : [];
  });
}

/** Problems of the list: missing ids, phases out of order, too long, or a step of the minimum path left out. */
export function problemasDoPlantao(grafo: ModeloDeGrafo, demanda: DemandaComPlantao): string[] {
  const declarado = plantaoDeclarado(demanda);
  if (!declarado.length) return [];
  const nos = new Map(grafo.nos.map((n) => [n.id, n]));
  const problemas: string[] = [];
  const orquestradora = grafo.raias.find((r) => r.orquestradora)?.id;
  const listados = declarado.flatMap((f) => [...(f.itens ?? []), ...(f.um_de ?? [])]);
  for (const f of declarado) {
    const no = nos.get(f.fase);
    if (no?.tipo !== 'chamada' || no.raia !== orquestradora) problemas.push(`${f.fase} is not a call of the orchestrating lane`);
    for (const id of [...(f.itens ?? []), ...(f.um_de ?? [])]) {
      const item = nos.get(id);
      if (!item) problemas.push(`${id} does not exist`);
      else if (no && item.raia !== no.raiaChamada) problemas.push(`${id} is not in the lane that ${f.fase} calls`);
    }
  }
  const chamadas = grafo.nos.filter((n) => n.raia === orquestradora && n.tipo === 'chamada').map((n) => n.id);
  const semFase = chamadas.filter((id) => !declarado.some((f) => f.fase === id));
  if (semFase.length) problemas.push(`phases missing: ${semFase.join(', ')}`);
  if (listados.length > MAXIMO_DE_ITENS) problemas.push(`${listados.length} items, the limit is ${MAXIMO_DE_ITENS}`);
  // A decision that only chooses among the `um_de` tasks is already said by them.
  const dito = new Set(listados);
  for (let mudou = true; mudou; ) {
    mudou = false;
    for (const n of grafo.nos) {
      if (n.tipo !== 'bifurcacao' || dito.has(n.id)) continue;
      const destinos = (grafo.transicoes ?? []).filter((t) => t.origem === n.id).map((t) => t.destino);
      if (destinos.length && destinos.every((d) => dito.has(d))) {
        dito.add(n.id);
        mudou = true;
      }
    }
  }
  const declaradoNoCaminho = declaradoNaDemanda(demanda);
  const caminho = declaradoNoCaminho && caminhoMinimo(grafo, declaradoNoCaminho.desfecho, declaradoNoCaminho.passaPor, declaradoNoCaminho.evita);
  const faltam = (caminho?.nos ?? []).filter((id) => ['tarefa', 'bifurcacao'].includes(nos.get(id)?.tipo ?? '') && !dito.has(id));
  if (faltam.length) problemas.push(`steps of the minimum path left out: ${faltam.join(', ')}`);
  return problemas;
}
