// SPDX-License-Identifier: MIT
// Cross-checks of the notes "AI at work of a role" (spec ia-e-carreira-por-papel, R5, R9): the schema covers the shape of
// each claim, this covers what only the guide knows (the role and its steps) and how old a verification is.

export const MESES_DE_REVISAO = 6;

export interface NotaIaNoPapel {
  id: string;
  papel: string;
  verificado_em: string;
  tarefas?: Array<{ subtarefa: string; verificado_em: string }>;
  [campo: string]: unknown;
}

/** Steps of the guide by id, with the roles that own or support them. */
export type SubtarefasDoGuia = ReadonlyMap<string, ReadonlySet<string>>;

const ocorrencias = (n: NotaIaNoPapel): Array<{ onde: string; data: string }> => {
  const afirmacoes = ['muda_o_trabalho', 'ganha_relevancia', 'riscos', 'caminhos'].flatMap((campo) =>
    (Array.isArray(n[campo]) ? (n[campo] as Array<{ verificado_em: string }>) : []).map((a, i) => ({ onde: `${campo}[${i}]`, data: a.verificado_em })),
  );
  return [
    { onde: 'verificado_em', data: n.verificado_em },
    ...(n.tarefas ?? []).map((t, i) => ({ onde: `tarefas[${i}]`, data: t.verificado_em })),
    ...afirmacoes,
  ];
};

/** Problems that fail the build: unknown role, unknown step, a step the role does not take part in, or a repeated mark. */
export function problemasDeReferencia(notas: readonly NotaIaNoPapel[], papeis: ReadonlySet<string>, subtarefas: SubtarefasDoGuia): string[] {
  const problemas: string[] = [];
  const porPapel = new Map<string, string>();
  for (const n of notas) {
    if (!papeis.has(n.papel)) problemas.push(`${n.id}: role "${n.papel}" is not in the guide`);
    const outra = porPapel.get(n.papel);
    if (outra) problemas.push(`${n.id}: role "${n.papel}" already has the note ${outra}`);
    porPapel.set(n.papel, n.id);
    const vistas = new Set<string>();
    for (const t of n.tarefas ?? []) {
      const donos = subtarefas.get(t.subtarefa);
      if (!donos) problemas.push(`${n.id}: step "${t.subtarefa}" does not exist in the flows`);
      else if (!donos.has(n.papel)) problemas.push(`${n.id}: role "${n.papel}" takes no part in step "${t.subtarefa}"`);
      if (vistas.has(t.subtarefa)) problemas.push(`${n.id}: step "${t.subtarefa}" is marked twice`);
      vistas.add(t.subtarefa);
    }
  }
  return problemas;
}

const meses = (de: string, ate: Date): number => (ate.getTime() - new Date(`${de}T00:00:00Z`).getTime()) / (30.44 * 86_400_000);

/** What passed the review window (R9): reported, never a failure, so the build does not break by the calendar alone. */
export function vencidas(notas: readonly NotaIaNoPapel[], hoje: Date, limite = MESES_DE_REVISAO): string[] {
  return notas.flatMap((n) =>
    ocorrencias(n)
      .filter((o) => meses(o.data, hoje) > limite)
      .map((o) => `${n.id} ${o.onde}: verified on ${o.data}, more than ${limite} months ago`),
  );
}
