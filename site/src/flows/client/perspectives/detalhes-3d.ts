// SPDX-License-Identifier: MIT
// Who works on each step of the 3D view and what goes in and out of it (spec variantes-e-fluxos-3d, design-3d.md). Read from the flow
// the page already publishes; no text is copied to the graph. No DOM and no three.js.
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { FluxoJson } from '../loader';
import { resumoDaRaia } from '../resumo-da-raia';

export interface ArtefatoDoPasso {
  id: string;
  nome: string;
}
export interface DetalheDoPasso {
  /** Names of who does and who approves. */
  papeis: string[];
  entradas: ArtefatoDoPasso[];
  saidas: ArtefatoDoPasso[];
}
export type Detalhes = ReadonlyMap<string, DetalheDoPasso>;

type No = FluxoJson['nos'][number];
const unicos = (ids: readonly string[]): string[] => [...new Set(ids)];

/**
 * Details per step and per lane (`cluster:<raia>`). A lane shows who works in it, what comes from outside and what it delivers. A step
 * that calls a lane shows the ones of that lane. `queFica` is the flow without the steps the variants took out: only it counts for lanes.
 */
export function detalhesDoFluxo(grafo: ModeloDeGrafo, fluxo: FluxoJson, queFica: FluxoJson = fluxo): Detalhes {
  const papeis = new Map(fluxo.papeis.map((p) => [p.id, p.nome]));
  const artefatos = (refs: No['entradas']): string[] => refs.filter((r) => r.tipo === 'artefato').map((r) => r.id);
  const comNome = (ids: readonly string[]): ArtefatoDoPasso[] => unicos(ids).map((id) => ({ id, nome: fluxo.dados[id]?.nome ?? id }));
  const montar = (quem: readonly string[], entradas: readonly string[], saidas: readonly string[]): DetalheDoPasso => ({
    papeis: unicos(quem).flatMap((id) => papeis.get(id) ?? []),
    entradas: comNome(entradas),
    saidas: comNome(saidas),
  });
  const daRaia = new Map(grafo.raias.map((r) => [r.id, resumoDaRaia(grafo, queFica, r.id)]));
  const chamada = new Map(grafo.nos.map((n) => [n.id, n.raiaChamada]));
  const saida = new Map<string, DetalheDoPasso>();
  for (const [raia, d] of daRaia) saida.set(`cluster:${raia}`, montar(d.quemFaz, artefatos(d.entradas), artefatos(d.saidas)));
  for (const n of fluxo.nos) {
    const r = daRaia.get(chamada.get(n.id) ?? '');
    saida.set(
      n.id,
      montar(
        [...n.raci.R, ...n.raci.A, ...(r?.quemFaz ?? [])],
        artefatos([...n.entradas, ...(r?.entradas ?? [])]),
        artefatos([...n.saidas, ...(r?.saidas ?? [])]),
      ),
    );
  }
  return saida;
}
