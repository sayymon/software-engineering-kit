// SPDX-License-Identifier: MIT
// Configuration of a demand in the address (spec variantes-e-fluxos-3d): the answers of the context menu as `ctx=porte:startup,
// impacto:baixo`, the count of skippable steps per lane, and the link that shows the same screen to someone else. Pure functions.
import { CONTEXTO_DE_QUEM_FAZ, PERGUNTAS_DE_CONTEXTO } from '@lib/flows/contexto';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { serializarEstado, type EstadoDoFragmento } from './state';

export interface Pergunta {
  id: string;
  valores: readonly string[];
}

export interface Configuracao {
  /** Answers this demand asks for and knows. */
  respostas: Record<string, string>;
  /** Answers to a question of the kit that this demand does not ask: kept in the address for the next demand. */
  guardadas: Record<string, string>;
  /** How many entries were dropped because the question or the option no longer exists. */
  ignoradas: number;
}

const RE_VALOR = /^[a-z0-9_]+$/;
const CONHECIDAS: readonly string[] = PERGUNTAS_DE_CONTEXTO;

const pares = (texto: string | undefined): Array<[string, string]> =>
  (texto ?? '')
    .split(',')
    .filter(Boolean)
    .map((p) => {
      const i = p.indexOf(':');
      return i > 0 ? [p.slice(0, i), p.slice(i + 1)] : [p, ''];
    });

export function lerConfiguracao(texto: string | undefined, perguntas: readonly Pergunta[]): Configuracao {
  const porId = new Map(perguntas.map((p) => [p.id, p.valores]));
  const respostas = new Map<string, string>();
  const guardadas = new Map<string, string>();
  let ignoradas = 0;
  for (const [id, valor] of pares(texto)) {
    const valores = porId.get(id);
    if (valores?.includes(valor)) respostas.set(id, valor);
    else if (!valores && CONHECIDAS.includes(id) && RE_VALOR.test(valor)) guardadas.set(id, valor);
    else ignoradas++;
  }
  return { respostas: Object.fromEntries(respostas), guardadas: Object.fromEntries(guardadas), ignoradas };
}

/** The same answers always give the same text, whatever the order they were chosen in. Without answers it is undefined. */
export function escreverConfiguracao(respostas: Readonly<Record<string, string | undefined>>): string | undefined {
  const texto = CONHECIDAS.filter((id) => respostas[id])
    .map((id) => `${id}:${respostas[id]}`)
    .join(',');
  return texto || undefined;
}

/** What goes along to another demand: who does the work. Complexity and impact belong to the demand they were answered in. */
export function contextoQueSegue(texto: string | undefined): string | undefined {
  return escreverConfiguracao(Object.fromEntries(pares(texto).filter(([id, valor]) => CONTEXTO_DE_QUEM_FAZ.includes(id) && RE_VALOR.test(valor))));
}

/** Skippable steps of each lane. Lanes without any are left out. */
export function contarPorRaia(dispensados: ReadonlySet<string>, grafo: Pick<ModeloDeGrafo, 'nos'>): Map<string, number> {
  const total = new Map<string, number>();
  for (const no of grafo.nos) if (dispensados.has(no.id)) total.set(no.raia, (total.get(no.raia) ?? 0) + 1);
  return total;
}

/** Address to share. View and Perspectiva are always explicit: without them the page would use what the other browser has stored. */
export function linkDaConfiguracao(endereco: string, estado: EstadoDoFragmento, emVigor: { view: string; persp: string }): string {
  const url = new URL(endereco);
  url.hash = serializarEstado({ ...estado, view: estado.view ?? emVigor.view, persp: emVigor.persp });
  return url.href;
}
