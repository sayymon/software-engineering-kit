// SPDX-License-Identifier: MIT
// What a lane adds up to: who takes part, what comes from outside and what it delivers. A step that calls a lane has nothing of its own,
// so the 3D view and the panel show this for it. Read from the flow the page already loaded. No DOM.
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { LetrasRaci, RefDado } from '../render/api';
import type { FluxoJson } from './loader';

export interface ResumoDaRaia {
  raci: LetrasRaci;
  /** Artifacts no step of the lane makes. */
  entradas: RefDado[];
  saidas: RefDado[];
  /** Who does or approves, from the role in more steps to the one in fewer. */
  quemFaz: string[];
}

const unicos = (refs: readonly RefDado[]): RefDado[] => [...new Map(refs.map((r) => [r.id, r])).values()];
const LETRAS = ['R', 'A', 'C', 'I'] as const;

export function juntarRaci(...partes: readonly LetrasRaci[]): LetrasRaci {
  const saida: LetrasRaci = { R: [], A: [], C: [], I: [] };
  for (const l of LETRAS) saida[l] = [...new Set(partes.flatMap((p) => p[l]))];
  return saida;
}
export const juntarDados = (...partes: ReadonlyArray<readonly RefDado[]>): RefDado[] => unicos(partes.flat());

/** `fica` tells the steps that count: the ones the variants took out do not. */
export function resumoDaRaia(grafo: ModeloDeGrafo, fluxo: FluxoJson, raia: string, fica: (id: string) => boolean = () => true): ResumoDaRaia {
  const porId = new Map(fluxo.nos.map((n) => [n.id, n]));
  const nos = grafo.nos.filter((n) => n.raia === raia && fica(n.id)).flatMap((n) => porId.get(n.id) ?? []);
  const vezes = new Map<string, number>();
  for (const id of nos.flatMap((n) => [...n.raci.R, ...n.raci.A])) vezes.set(id, (vezes.get(id) ?? 0) + 1);
  const artefatos = (refs: readonly RefDado[]): RefDado[] => refs.filter((r) => r.tipo === 'artefato');
  const saidas = unicos(nos.flatMap((n) => artefatos(n.saidas)));
  const feitos = new Set(saidas.map((r) => r.id));
  return {
    raci: juntarRaci(...nos.map((n) => n.raci)),
    entradas: unicos(nos.flatMap((n) => artefatos(n.entradas))).filter((r) => !feitos.has(r.id)),
    saidas,
    quemFaz: [...vezes.keys()].sort((a, b) => (vezes.get(b) ?? 0) - (vezes.get(a) ?? 0)),
  };
}
