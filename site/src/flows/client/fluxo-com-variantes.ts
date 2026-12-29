// SPDX-License-Identifier: MIT
// The flow of the page with the chosen variants (spec variantes-e-fluxos-3d). The engine is lib/flows/variantes.ts; this module feeds it
// with the graph the page already loaded and turns the result into what the drawing, the role lens and the minimum path read. No DOM.
import { avaliar, type Condicao } from '@lib/flows/contexto';
import { caminhoMinimo } from '@lib/flows/caminho';
import type { LetrasRaci } from '@lib/flows/api';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import {
  aplicarVariantes,
  contarVariantes,
  type ContagemDaEtapa,
  type EixoDeVariante,
  type FluxoBase,
  type RegraDeConflito,
  type Resultado,
  type Selecao,
} from '@lib/flows/variantes';
import type { FluxoJson } from './loader';

/** What the server writes in the page: the axes the demand accepts, with the names in the language of the page. */
export interface DadosDeVariantes {
  eixos: EixoDeVariante[];
  regras: RegraDeConflito[];
  /** Steps no option may take out. */
  indispensaveis: string[];
  /** Name and page of each source the rules quote. */
  fontes: Record<string, { nome: string; url: string }>;
  /** Subtasks that only happen with a variable the options fill. */
  subtarefas: Record<string, Condicao>;
  caminho?: { desfecho: string; passaPor: string[]; evita: string[]; observacao?: string };
}

export interface FluxoComVariantes {
  resultado: Resultado;
  contagem: Map<string, ContagemDaEtapa>;
  /** Everything drawn that no longer applies: steps, their subtasks, ends nobody reaches and whole lanes (`cluster:<id>`). */
  fora: Set<string>;
  /** Lanes with no step left. */
  raiasFora: Set<string>;
}

export function fluxoDoGrafo(grafo: ModeloDeGrafo, indispensaveis: readonly string[]): FluxoBase {
  const proximo = new Map<string, Array<{ para: string; condicao: string }>>();
  for (const t of grafo.transicoes ?? []) proximo.set(t.origem, [...(proximo.get(t.origem) ?? []), { para: t.destino, condicao: t.rotulo }]);
  return {
    raias: grafo.raias.map((r) => ({ id: r.id, demanda: r.orquestradora ? grafo.demanda : '', orquestradora: r.orquestradora })),
    decisoes: grafo.nos.map((n) => ({
      id: n.id,
      raia: n.raia,
      tipo: n.tipo,
      proximo: proximo.get(n.id),
      raia_chamada: n.raiaChamada,
      retorno: n.retorno,
      ...(indispensaveis.includes(n.id) ? { indispensavel: 'sim' } : {}),
    })),
  };
}

const vazia = (selecao: Selecao): boolean => !Object.keys(selecao.demanda).length && !Object.keys(selecao.etapas ?? {}).length;

/** Undefined without a choice: the page is then the demand as the guide writes it. `grafo` keeps the raw returns of the guide. */
export function calcular(grafo: ModeloDeGrafo, fluxo: FluxoBase, dados: DadosDeVariantes, selecao: Selecao): FluxoComVariantes | undefined {
  if (vazia(selecao)) return undefined;
  const resultado = aplicarVariantes(fluxo, grafo.demanda, dados.eixos, dados.regras, selecao);
  const comPassos = new Set(grafo.nos.filter((n) => resultado.base.has(n.id)).map((n) => n.raia));
  const vivas = new Set(grafo.nos.filter((n) => resultado.ficam.has(n.id)).map((n) => n.raia));
  const raiasFora = new Set([...comPassos].filter((r) => !vivas.has(r)));
  const fora = new Set<string>([...raiasFora].map((r) => `cluster:${r}`));
  for (const n of grafo.nos) {
    const sai = resultado.saem.has(n.id) || raiasFora.has(n.raia) || (n.tipo === 'fim' && comPassos.has(n.raia) && !resultado.fins.has(n.id));
    if (sai) fora.add(n.id);
    for (const s of n.subtarefas) {
      const quando = dados.subtarefas[s.id];
      if (sai || (quando && avaliar(quando, resultado.preenchidas) === false)) fora.add(s.id);
    }
  }
  return { resultado, contagem: contarVariantes(fluxo, resultado), fora, raiasFora };
}

/** The graph the variants leave: steps that stay, the chosen exit of each answered gateway and the detours of the removed steps. */
export function grafoQueFica(grafo: ModeloDeGrafo, r: Resultado): ModeloDeGrafo {
  const nos = grafo.nos.filter((n) => n.tipo === 'inicio' || (n.tipo === 'fim' ? r.fins.has(n.id) : r.ficam.has(n.id)));
  const ids = new Set(nos.map((n) => n.id));
  const destino = (id: string): string => {
    const passados = new Set<string>();
    while (r.desvios.has(id) && !passados.has(id)) {
      passados.add(id);
      id = r.desvios.get(id) as string;
    }
    return id;
  };
  const transicoes = (grafo.transicoes ?? [])
    .filter((t) => ids.has(t.origem) && (r.respostas.get(t.origem)?.segue_por ?? t.destino) === t.destino)
    .map((t) => ({ ...t, destino: destino(t.destino) }))
    .filter((t) => ids.has(t.destino));
  return { ...grafo, nos, transicoes };
}

/** Roles after the changes: `papel` takes the place of who did the step (and of the same person in its subtasks), `aprova` of who approved. */
function comPapeis(no: FluxoJson['nos'][number], r: Resultado): FluxoJson['nos'][number] {
  const quem = (r.mudancas.get(no.id) ?? []).filter((m) => m.papel || m.aprova);
  if (!quem.length) return no;
  const faz = [...new Set(quem.flatMap((m) => m.papel ?? []))];
  const aprova = [...new Set(quem.flatMap((m) => m.aprova ?? []))];
  const antes = new Set(no.raci.R);
  const trocar = (raci: LetrasRaci, doPasso: boolean): LetrasRaci => ({
    ...raci,
    R: !faz.length ? raci.R : doPasso ? faz : [...new Set(raci.R.flatMap((p) => (antes.has(p) ? faz : [p])))],
    A: aprova.length && doPasso ? aprova : raci.A,
  });
  return { ...no, raci: trocar(no.raci, true), subtarefas: no.subtarefas.map((s) => ({ ...s, raci: trocar(s.raci, false) })) };
}

/** The flow data with the changed roles. `soQueFica` also drops what left and derives the minimum path again, as the lens needs. */
export function fluxoAjustado(
  fluxo: FluxoJson,
  grafo: ModeloDeGrafo,
  dados: DadosDeVariantes,
  com: FluxoComVariantes | undefined,
  soQueFica: boolean,
): FluxoJson {
  if (!com) return fluxo;
  const { resultado: r, fora } = com;
  const nos = fluxo.nos.map((n) => comPapeis(n, r));
  if (!soQueFica) return { ...fluxo, nos };
  const declarado = dados.caminho;
  const caminho =
    declarado &&
    caminhoMinimo(
      grafoQueFica(grafo, r),
      declarado.desfecho,
      declarado.passaPor.filter((id) => r.ficam.has(id)),
      declarado.evita,
    );
  return {
    ...fluxo,
    nos: nos.filter((n) => !fora.has(n.id)).map((n) => ({ ...n, subtarefas: n.subtarefas.filter((s) => !fora.has(s.id)) })),
    caminhoMinimo: caminho && { desfecho: declarado.desfecho, ...caminho, ...(declarado.observacao ? { observacao: declarado.observacao } : {}) },
  };
}
