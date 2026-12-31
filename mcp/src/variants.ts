// SPDX-License-Identifier: MIT
// Variants of a demand in guide_demand (spec variantes-e-fluxos-3d, task 23): how the team works, the layer that changes, AI in the
// product. The engine is the copy in variantes.ts, the same the site runs; this module reads the choices and writes the result down.
import {
  aplicarVariantes,
  type Conflito,
  type EixoDeVariante,
  type FluxoBase,
  type NoDoFluxo,
  type RegraDeConflito,
  type Resultado,
  type Selecao,
} from './variantes.js';

type Step = NoDoFluxo & { rotulo?: string };
type Raw = { id?: string; raias?: { id: string; nome?: string; demanda?: string; orquestradora?: boolean }[]; decisoes?: Step[] };
/** Part of the flow of a demand that accepts variants. Absent in older releases and in demands without axes. */
export type DemandVariants = { eixos: EixoDeVariante[]; conflitos: RegraDeConflito[] };

/** `axis:option`, or `lane@axis:option` for one lane only. */
export const VARIANT = /^(?:[a-z0-9_]{1,60}@)?[a-z0-9_]{1,60}:[a-z0-9_]{1,60}$/;
/** Lines of the section: enough for any choice of the three axes of the feature, and a limit for what comes next. */
const MAX_LINES = 160;

export interface AppliedVariants {
  result: Resultado;
  /** Accepted choices, as given. */
  chosen: string[];
  /** Choices this demand does not have, or a second option of an axis that takes one. */
  ignored: string[];
  lines: string[];
}

const variantsOf = (flow: Record<string, unknown>): DemandVariants | undefined => {
  const v = flow.variantes as Partial<DemandVariants> | undefined;
  return Array.isArray(v?.eixos) && v.eixos.length ? { eixos: v.eixos, conflitos: v.conflitos ?? [] } : undefined;
};

/** The axes of the demand with their options, for the model to ask the user. Empty when the demand has none. */
export function listVariants(flow: Record<string, unknown>): string[] {
  return (variantsOf(flow)?.eixos ?? []).map(
    (e) =>
      `- ${e.nome}: ${e.pergunta} (${e.selecao === 'uma' ? 'one' : 'one or more'}) ${e.opcoes.map((o) => `${e.id}:${o.id} = ${o.nome}. ${o.descricao}`).join(' | ')}`,
  );
}

function read(choices: readonly string[], axes: readonly EixoDeVariante[], lanes: ReadonlySet<string>) {
  const demanda: Record<string, string[]> = {};
  const etapas: Record<string, Record<string, string[]>> = {};
  const chosen: string[] = [];
  const ignored: string[] = [];
  for (const choice of new Set(choices)) {
    const [, lane, axisId, optionId] = /^(?:([^@]+)@)?([^:]+):(.+)$/.exec(choice) ?? [];
    const axis = axes.find((e) => e.id === axisId);
    const known = axis?.opcoes.some((o) => o.id === optionId) && (lane === undefined || lanes.has(lane));
    if (!axis || !optionId || !known) {
      ignored.push(choice);
      continue;
    }
    const target = lane === undefined ? demanda : (etapas[lane] ??= {});
    const before = target[axis.id] ?? [];
    if (axis.selecao === 'uma' && before.length) {
      ignored.push(choice);
      continue;
    }
    target[axis.id] = [...before, optionId];
    chosen.push(choice);
  }
  return { selection: { demanda, etapas } satisfies Selecao, chosen, ignored };
}

/**
 * Applies the choices to the demand and the common lanes it calls. `source` turns a source id into a link. Undefined when the demand
 * has no axes or none of the choices exists.
 */
export function applyVariants(
  flow: Record<string, unknown>,
  common: Record<string, unknown> | undefined,
  choices: readonly string[],
  source: (id: string) => string,
): AppliedVariants | undefined {
  const variants = variantsOf(flow);
  if (!variants || !choices.length) return undefined;
  const parts = [flow as Raw, (common ?? {}) as Raw];
  const lanes = parts.flatMap((p) => p.raias ?? []);
  const steps = parts.flatMap((p) => p.decisoes ?? []);
  const base: FluxoBase = { raias: lanes.map((r) => ({ id: r.id, demanda: r.demanda ?? '', orquestradora: r.orquestradora })), decisoes: steps };
  const { selection, chosen, ignored } = read(choices, variants.eixos, new Set(lanes.map((r) => r.id)));
  if (!chosen.length) return undefined;
  const result = aplicarVariantes(base, String(flow.id), variants.eixos, variants.conflitos, selection);

  const byId = new Map(steps.map((s) => [s.id, s]));
  const lane = new Map(lanes.map((r) => [r.id, r.nome ?? r.id]));
  const name = (id: string): string => byId.get(id)?.rotulo ?? id;
  const where = (id: string): string => `${name(id)} [${lane.get(byId.get(id)?.raia ?? '') ?? '?'}]`;
  const option = (origin: string): string => {
    const [axis, id] = origin.split(':');
    return variants.eixos.find((e) => e.id === axis)?.opcoes.find((o) => o.id === id)?.nome ?? origin;
  };
  const from = (origins: readonly string[]): string => [...new Set(origins.map(option))].join(' + ');
  const sources = (ids: readonly string[]): string => (ids.length ? ` Source: ${ids.map(source).join(', ')}.` : '');

  const lines = [`${result.ficam.size} of ${result.base.size} steps stay, counting the common lanes.`];
  const groups = new Map<string, { origins: string[]; reason?: string; ids: string[] }>();
  for (const [id, origins] of result.saem) {
    const why = result.razoes.get(id)?.[0];
    const key = `${(why?.origens ?? origins).join()}|${why?.motivo ?? ''}`;
    const group = groups.get(key) ?? { origins: why?.origens ?? origins, reason: why?.motivo, ids: [] };
    group.ids.push(id);
    groups.set(key, group);
  }
  for (const g of groups.values()) lines.push(`- Out (${from(g.origins)}): ${g.ids.map(where).join('; ')}.${g.reason ? ` Why: ${g.reason}` : ''}`);
  for (const [artifact, text] of result.noLugar) lines.push(`- In place of ${artifact}: ${text}`);
  // In the order of the flow, one line per change.
  for (const { id } of steps) {
    const answer = result.respostas.get(id);
    if (answer) {
      const exit = byId.get(id)?.proximo?.find((p) => p.para === answer.segue_por)?.condicao;
      lines.push(`- Answered (${from(answer.origens)}): ${where(id)} → ${exit ? `${exit}: ` : ''}${name(answer.segue_por)}. Why: ${answer.motivo}`);
    }
    for (const i of result.complementos.get(id) ?? []) lines.push(`- Add (${from(i.origens)}): ${where(id)}: ${i.texto}. Why: ${i.motivo}${sources(i.fontes)}`);
    for (const i of result.mudancas.get(id) ?? []) lines.push(`- Change (${from(i.origens)}): ${where(id)}: ${i.texto}. Why: ${i.motivo}${sources(i.fontes)}`);
  }
  for (const c of result.conflitos) lines.push(`- Choices meet (${from(c.opcoes)}): ${where(c.passo)}. ${meeting(c, variants.conflitos)}`);
  if (lines.length > MAX_LINES) lines.splice(MAX_LINES, lines.length, `- (${lines.length - MAX_LINES} more changes; the page of the demand shows them all.)`);
  return { result, chosen, ignored, lines };
}

function meeting(c: Conflito, rules: readonly RegraDeConflito[]): string {
  if (c.regra === undefined) return 'They do not fit together here: ask the user to decide.';
  if (c.tipo === 'papel') return 'Both change who does the step; the combined rule above holds.';
  if (c.tipo === 'corte') return `The step leaves. ${rules.find((r) => r.id === c.regra)?.texto ?? ''}.`;
  return 'One of them needs this step or this exit, so it stays.';
}
