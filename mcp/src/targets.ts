// SPDX-License-Identifier: MIT
// What a feedback note or a suggestion can point to (spec simulador-de-demandas, R10): a step or a lane of a flow, or any
// item of the manifest (note, tool, demand). Starts, ends and calls of a flow have no page of their own, so the flows are read too.
import type { Flows } from './format.js';
import { type Lookup, siteUrl } from './index-search.js';

type Part = { id?: string; nome?: string; rotulo?: string };
type RawFlow = { id?: string; nome?: string; biblioteca?: boolean; raias?: Part[]; decisoes?: Part[] };

export type Target = {
  id: string;
  /** `step`, `lane`, `demand` or the type of the item in the kit. */
  type: string;
  name: string;
  url?: string;
  /** Demand the step or lane belongs to; absent in the common lanes, which serve every demand. */
  demand?: string;
};

const parts = (v: unknown): Part[] => (Array.isArray(v) ? (v as Part[]) : []);

/** True for an id of a demand flow; the library of common lanes is not a demand. */
export function isDemand(flows: Flows, id: string): boolean {
  const flow = Object.hasOwn(flows.flows, id) ? (flows.flows[id] as RawFlow) : undefined;
  return !!flow?.id && !flow.biblioteca;
}

/** Steps, lanes and demands first: they are what a demand in progress talks about. */
export function findTarget(id: string, l: Lookup, flows: Flows): Target | undefined {
  for (const [key, raw] of Object.entries(flows.flows)) {
    const flow = raw as RawFlow;
    const demand = isDemand(flows, key) ? key : undefined;
    const item = l.byId.get(key);
    const url = item ? siteUrl(l.manifest, item.url) : undefined;
    if (demand === id) return { id, type: 'demand', name: flow.nome ?? id, url, demand };
    const step = parts(flow.decisoes).find((s) => s.id === id);
    if (step) return { id, type: 'step', name: step.rotulo ?? id, url, demand };
    const lane = parts(flow.raias).find((r) => r.id === id);
    if (lane) return { id, type: 'lane', name: lane.nome ?? id, url, demand };
  }
  const item = l.byId.get(id);
  return item && { id, type: item.type, name: item.name, url: siteUrl(l.manifest, item.url) };
}

/** Targets that live in a flow go to the kit as `step` suggestions; the others are notes. */
export const inFlow = (type: string): boolean => type === 'step' || type === 'lane' || type === 'demand';
