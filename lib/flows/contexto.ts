// SPDX-License-Identifier: MIT
// Work context of a demand (spec passos-por-contexto): which rules of `dispensavel_quando` apply to a set of answers. An answer
// that is missing never counts as a match, so a step is only skipped when every condition is known.
export type Termo = { var: string; igual?: unknown; diferente?: unknown; em?: unknown[] };
export type Condicao = { todos?: Termo[]; algum?: Termo[] };
export type Respostas = Readonly<Record<string, string | undefined>>;

/** Context questions, in the order they are asked: who does the work first, then the demand itself. */
export const PERGUNTAS_DE_CONTEXTO = ['porte', 'estrutura_do_time', 'relacao_com_cliente', 'complexidade_do_fluxo', 'impacto'] as const;
/** Answers about who does the work: they stay true in the next demand. The others belong to the demand they were given in. */
export const CONTEXTO_DE_QUEM_FAZ: readonly string[] = ['porte', 'estrutura_do_time', 'relacao_com_cliente'];

function termo(t: Termo, respostas: Respostas): boolean | undefined {
  const valor = respostas[t.var];
  if (!valor) return undefined;
  if (t.em) return t.em.map(String).includes(valor);
  if (t.igual !== undefined) return String(t.igual) === valor;
  if (t.diferente !== undefined) return String(t.diferente) !== valor;
  return undefined;
}

/** true or false when the answers decide the condition; undefined while one that matters is missing. */
export function avaliar(quando: Condicao, respostas: Respostas): boolean | undefined {
  const todos = quando.todos !== undefined;
  const partes = (quando.todos ?? quando.algum ?? []).map((t) => termo(t, respostas));
  if (partes.includes(!todos)) return !todos;
  return partes.includes(undefined) || !partes.length ? undefined : todos;
}
