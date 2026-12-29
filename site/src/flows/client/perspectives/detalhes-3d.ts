// SPDX-License-Identifier: MIT
// Who works on each step of the 3D view and what goes in and out of it (spec variantes-e-fluxos-3d, design-3d.md). Read from the flow
// the page already publishes; no text is copied to the graph. No DOM and no three.js.
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { FluxoJson } from '../loader';

export interface PapelDoPasso {
  id: string;
  nome: string;
  cor: string;
}
export interface DetalheDoPasso {
  papeis: PapelDoPasso[];
  entradas: string[];
  saidas: string[];
}
export type Detalhes = ReadonlyMap<string, DetalheDoPasso>;

/** Neighbours in the list of the guide get distant hues. The tone alternates too, because there are more roles than clear hues. The name is always written, so the color never says anything alone. */
const corDoPapel = (posicao: number): string => {
  const matiz = (posicao * 137.5) % 360;
  const tom = [0.62, 0.42, 0.76][posicao % 3] as number;
  const canal = (n: number): string => {
    const k = (n + matiz / 30) % 12;
    return Math.round(255 * (tom - 0.75 * Math.min(tom, 1 - tom) * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
      .toString(16)
      .padStart(2, '0');
  };
  return `#${canal(0)}${canal(8)}${canal(4)}`;
};

type No = FluxoJson['nos'][number];
const unicos = (ids: readonly string[]): string[] => [...new Set(ids)];

/**
 * Details per step and per lane (`cluster:<raia>`). A lane shows who works in it, what comes from outside and what it delivers. A step
 * that calls a lane shows the ones of that lane. `queFica` is the flow without the steps the variants took out: only it counts for lanes.
 */
export function detalhesDoFluxo(grafo: ModeloDeGrafo, fluxo: FluxoJson, queFica: FluxoJson = fluxo): Detalhes {
  const papeis = new Map(fluxo.papeis.map((p, i) => [p.id, { id: p.id, nome: p.nome, cor: corDoPapel(i) }]));
  const quemFaz = (n: No): string[] => [...n.raci.R, ...n.raci.A];
  const artefatos = (refs: No['entradas']): string[] => refs.filter((r) => r.tipo === 'artefato').map((r) => r.id);
  const montar = (quem: readonly string[], entradas: readonly string[], saidas: readonly string[]): DetalheDoPasso => ({
    papeis: unicos(quem).flatMap((id) => papeis.get(id) ?? []),
    entradas: unicos(entradas).map((id) => fluxo.dados[id]?.nome ?? id),
    saidas: unicos(saidas).map((id) => fluxo.dados[id]?.nome ?? id),
  });
  const ficam = new Map(queFica.nos.map((n) => [n.id, n]));
  const daRaia = new Map<string, { quem: string[]; entradas: string[]; saidas: string[] }>();
  for (const raia of grafo.raias) {
    const nos = grafo.nos.filter((n) => n.raia === raia.id).flatMap((n) => ficam.get(n.id) ?? []);
    const vezes = new Map<string, number>();
    for (const id of nos.flatMap(quemFaz)) vezes.set(id, (vezes.get(id) ?? 0) + 1);
    const saidas = nos.flatMap((n) => artefatos(n.saidas));
    daRaia.set(raia.id, {
      quem: [...vezes.keys()].sort((a, b) => (vezes.get(b) ?? 0) - (vezes.get(a) ?? 0)),
      entradas: nos.flatMap((n) => artefatos(n.entradas)).filter((id) => !saidas.includes(id)),
      saidas,
    });
  }
  const chamada = new Map(grafo.nos.map((n) => [n.id, n.raiaChamada]));
  const saida = new Map<string, DetalheDoPasso>();
  for (const [raia, d] of daRaia) saida.set(`cluster:${raia}`, montar(d.quem, d.entradas, d.saidas));
  for (const n of fluxo.nos) {
    const r = daRaia.get(chamada.get(n.id) ?? '');
    saida.set(
      n.id,
      montar([...quemFaz(n), ...(r?.quem ?? [])], [...artefatos(n.entradas), ...(r?.entradas ?? [])], [...artefatos(n.saidas), ...(r?.saidas ?? [])]),
    );
  }
  return saida;
}
