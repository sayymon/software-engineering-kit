// SPDX-License-Identifier: MIT
// Guide of a demand by profile (spec servidor-mcp, task 10): the flow of the kit with the contextual decisions resolved by
// the profile, the steps of the role first, what a person can delegate or an agent can run, and economy and optimization
// tips. Every tip carries a source and a date; without data the guide says so and never estimates.
import type { Guide, Manifest } from './format.js';
import { type Lookup, normalize, siteUrl } from './index-search.js';
import { CONTEXT_FIELDS, type Profile } from './profile.js';
import { type AppliedVariants, applyVariants, listVariants } from './variants.js';

type Ref = { id?: string; nome?: string; url?: string; uso?: string; tipo?: string };
type Condition = { var: string; igual?: string | number; diferente?: string | number; em?: (string | number)[]; maior_ou_igual?: number };
type When = { todos?: Condition[] };
type ContextRule = { quando?: When; exemplo?: string; aprova?: string | null };
type SkipRule = { quando?: When; motivo?: string; risco?: string; recomendacao?: string; fontes?: string[]; segue_por?: string };
type Step = {
  id: string;
  raia?: string;
  tipo?: string;
  rotulo?: string;
  por_contexto?: ContextRule[];
  dispensavel_quando?: SkipRule[];
  indispensavel?: string;
  subtarefas?: { id: string; quando?: When }[];
};
type Category = { nome?: string; catalogo?: { id: string; nome?: string; url?: string } };
type Sub = { id: string; rotulo?: string; raci?: Raci; categorias?: Category[] };
type Raci = Partial<Record<'R' | 'A' | 'C' | 'I', string[]>>;
type Node = { id: string; raci?: Raci; tecnicas?: Ref[]; saidas?: Ref[]; subtarefas?: Sub[]; categorias?: Category[]; guias?: Ref[] };
type Lane = { id: string; nome?: string; responsabilidade?: string; orquestradora?: boolean };
type Flow = {
  id: string;
  nome?: string;
  sigla?: string;
  biblioteca?: boolean;
  raias?: Lane[];
  decisoes?: Step[];
  nos?: Node[];
  papeis?: Ref[];
  dados?: Record<string, { nome?: string }>;
};

const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

/** Company size of the profile → sizes a tool declares (`porte` of the tool note). `pessoa-fisica` is how releases up to 2.13 call a freelancer. */
export const TOOL_SIZE: Record<string, string[]> = {
  freelance: ['freelance', 'pessoa-fisica'],
  startup: ['pequena'],
  pequena: ['pequena'],
  media: ['media'],
  grande: ['grande'],
};

/** Step types that are gates: `bifurcacao` in the flows of the kit (`decisao` kept for older assets). */
const GATES = new Set(['bifurcacao', 'decisao']);
const MAX_STEPS = 40;
const MAX_CATEGORIES = 8;
const PER_CATEGORY = 3;
const BUILD_BUY = /constru|compr|assin|contrat|fornecedor|build|buy|subscri|vendor/i;

/** What a demand is for: the responsibility of its orchestrating lane (demands carry no description of their own). */
const purpose = (f: Flow) => arr<Lane>(f.raias).find((x) => x.orquestradora)?.responsabilidade ?? '';

/** Every demand with what it is for, for the model to pick one with the person when the words match none. */
export function listDemands(flows: Record<string, Record<string, unknown>>): string[] {
  return (Object.values(flows) as unknown as Flow[]).filter((f) => f.id && !f.biblioteca).map((f) => `- ${f.id}: ${f.nome ?? f.id}. ${purpose(f)}`);
}

/** The demand for an id or free text: the best match and the alternatives for the model to confirm with the person. */
export function matchDemand(flows: Record<string, Record<string, unknown>>, text: string): { id?: string; alternatives: string[] } {
  const all = Object.values(flows) as unknown as Flow[];
  const demands = all.filter((f) => f.id && !f.biblioteca);
  const q = normalize(text).trim();
  const exact = demands.find((f) => f.id === q.replace(/\s+/g, '_') || normalize(f.nome ?? '') === q || normalize(f.sigla ?? '') === q);
  if (exact) return { id: exact.id, alternatives: [] };
  // Only a whole word of the demand name or id counts ("bug no checkout" → bug, "migração do banco" → migracao). Looser
  // matching on the purpose sent "nova funcionalidade" to the presentation demand; the list lets the model ask instead.
  const words = new Set(q.split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  const scored = demands
    .map((f) => {
      const name = normalize(`${f.nome ?? ''} ${f.id.replace(/_/g, ' ')}`)
        .split(/[^\p{L}\p{N}]+/u)
        .filter((w) => w.length >= 3 && !STOP.has(w));
      return { id: f.id, score: new Set(name.filter((w) => words.has(w))).size };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return { id: scored[0]?.id, alternatives: scored.slice(1, 4).map((x) => x.id) };
}

const STOP = new Set(['projeto', 'produto', 'tecnologia', 'servico', 'unidade', 'time', 'tarefa', 'project', 'product', 'service']);

/** The profile plus what belongs to the demand and is never saved: how complex it is and how much harm it can do. */
export type Context = Profile & {
  complexity?: string;
  impact?: string /** Variables the variants fill, by the name the flows use. */;
  filled?: Record<string, string>;
};

/** Value of a context variable in the profile, by the name the flows use. */
function profileValue(profile: Context, variable: string): string | undefined {
  if (variable === 'complexidade_do_fluxo') return profile.complexity;
  if (variable === 'impacto') return profile.impact;
  if (profile.filled?.[variable]) return profile.filled[variable];
  const field = (Object.entries(CONTEXT_FIELDS).find(([, v]) => v === variable) ?? [])[0] as keyof Profile | undefined;
  const value = field ? profile[field] : undefined;
  return typeof value === 'string' ? value : undefined;
}

/** true or false when the profile decides the condition, undefined when it depends on the demand itself. */
function evaluate(when: When | undefined, profile: Context): boolean | undefined {
  const conditions = when?.todos ?? [];
  if (!conditions.length) return true;
  let unknown = false;
  for (const c of conditions) {
    const v = profileValue(profile, c.var);
    if (v === undefined) {
      unknown = true;
      continue;
    }
    const ok =
      (c.igual === undefined || String(c.igual) === v) &&
      (c.diferente === undefined || String(c.diferente) !== v) &&
      (c.em === undefined || c.em.map(String).includes(v)) &&
      (c.maior_ou_igual === undefined || Number(v) >= c.maior_ou_igual);
    if (!ok) return false;
  }
  return unknown ? undefined : true;
}

const describe = (when: When | undefined) =>
  (when?.todos ?? [])
    .map(
      (c) =>
        `${c.var} ${c.igual !== undefined ? `= ${c.igual}` : c.diferente !== undefined ? `≠ ${c.diferente}` : c.em ? `in ${c.em.join('/')}` : `≥ ${c.maior_ou_igual}`}`,
    )
    .join(' and ');

export type DemandGuide = {
  text: string;
  demand: string;
  steps: number;
  tips: number;
  missing: string[];
  skipped: string[];
  variants: string[];
  removed: string[];
};

/** Roles after the variants: who does the step is replaced, in it and in its subtasks, and so is who approves it. */
function withRoles(n: Node, applied: AppliedVariants | undefined): Node {
  const changes = applied?.result.mudancas.get(n.id) ?? [];
  const does = changes.flatMap((c) => c.papel ?? []);
  const approves = changes.flatMap((c) => c.aprova ?? []);
  if (!does.length && !approves.length) return n;
  const before = new Set(n.raci?.R);
  const swap = (r: Raci | undefined): Raci | undefined =>
    r?.R && does.length ? { ...r, R: [...new Set(r.R.flatMap((p) => (before.has(p) ? does : [p])))] } : r;
  return {
    ...n,
    raci: { ...n.raci, ...(does.length ? { R: does } : {}), ...(approves.length ? { A: approves } : {}) },
    subtarefas: n.subtarefas?.map((s) => ({ ...s, raci: swap(s.raci) })),
  };
}

export function guideDemand(
  raw: Record<string, unknown>,
  l: Lookup,
  guide: Guide,
  context: Context,
  choices: readonly string[] = [],
  common?: Record<string, unknown>,
): DemandGuide {
  const flow = raw as unknown as Flow;
  const manifest: Manifest = l.manifest;
  const roleName = new Map(arr<Ref>(flow.papeis).map((p) => [p.id, p.nome ?? p.id]));
  const roleAgent = new Map(guide.roles.map((r) => [r.id, r.agent]));
  const sourceLink = (id: string): string => {
    const item = l.byId.get(id);
    return item ? `[${item.name}](${siteUrl(manifest, item.url)})` : id;
  };
  const applied = applyVariants(raw, common, choices, sourceLink);
  const profile: Context = applied ? { ...context, filled: applied.result.preenchidas } : context;
  const removed = new Set(applied?.result.saem.keys());
  const nodes = new Map(arr<Node>(flow.nos).map((n) => [n.id, withRoles(n, applied)]));
  // What the variants took out is not a step to do nor one to skip: its own section lists it.
  const steps = arr<Step>(flow.decisoes).filter((s) => s.tipo !== 'inicio' && s.tipo !== 'fim' && !removed.has(s.id));
  const lanes = arr<Lane>(flow.raias);
  const link = (ref: Ref) => {
    const name = ref.nome ?? (ref.id ? flow.dados?.[ref.id]?.nome : undefined) ?? ref.id ?? '';
    return ref.url ? `[${name}](${siteUrl(manifest, ref.url)})` : name;
  };
  const flowItem = l.byId.get(flow.id);
  const flowUrl = flowItem ? siteUrl(manifest, flowItem.url) : manifest.site;
  const kitSource = `${flowUrl} (kit ${manifest.version}, ${manifest.generatedAt})`;
  const role = profile.role;
  const actor = profile.actor ?? 'person';
  const size = profile.size;
  const missing = (['role', 'size', 'team', 'actor'] as const).filter((k) => !profile[k]);

  const involved = (n: Node | undefined) => !!role && (['R', 'A'] as const).some((k) => n?.raci?.[k]?.includes(role));
  const delegable = (n: Node | undefined) => {
    const r = n?.raci?.R ?? [];
    return r.length > 0 && r.every((id) => roleAgent.get(id) === 'execucao');
  };

  const out: string[] = [`# Demand: ${flow.nome ?? flow.id} (id: ${flow.id})`, flowUrl, ''];
  out.push(
    `Profile used: role ${role ?? '?'}, size ${size ?? '?'}, team ${profile.team ?? '?'}, actor ${actor}.` +
      (missing.length ? ` Missing: ${missing.join(', ')}; ask the user or save them with the profile tool for a sharper guide.` : ''),
    '',
  );

  if (applied) out.push(`Variants applied: ${applied.chosen.join(', ')}.`, '');
  const available = listVariants(raw);
  const unknown = applied?.ignored ?? choices;
  if (unknown.length)
    out.push(
      `Variants ignored (not in this demand, or a second option where only one fits): ${unknown.join(', ')}.${available.length ? '' : ' This demand has no variants.'}`,
      '',
    );

  // Steps of the role first, with the contextual decisions resolved by the profile.
  const skipRule = (s: Step) => arr<SkipRule>(s.dispensavel_quando).find((rule) => evaluate(rule.quando, profile) === true);
  const skipped = steps.flatMap((s) => {
    const rule = skipRule(s);
    return rule ? [{ s, rule }] : [];
  });
  const open = steps.filter((s) => !skipRule(s) && arr<SkipRule>(s.dispensavel_quando).some((rule) => evaluate(rule.quando, profile) === undefined));
  const isSkipped = new Set(skipped.map(({ s }) => s.id));
  const mine = steps.filter((s) => involved(nodes.get(s.id)) && !isSkipped.has(s.id));
  const listed = (role ? mine : steps.filter((s) => lanes.find((x) => x.id === s.raia)?.orquestradora && !isSkipped.has(s.id))).slice(0, MAX_STEPS);
  const tips: string[] = [];
  out.push(role ? `## Steps of ${roleName.get(role) ?? role} (${mine.length})` : '## Main path (orchestrating lane; give a role for the steps of that role)');
  for (const s of listed) {
    const n = nodes.get(s.id);
    const raci = (['R', 'A'] as const)
      .map((k) => [k, n?.raci?.[k] ?? []] as const)
      .filter(([, who]) => who.length)
      .map(([k, who]) => `${k}: ${who.map((w) => roleName.get(w) ?? w).join(', ')}`)
      .join('; ');
    const lane = lanes.find((x) => x.id === s.raia);
    out.push(`- ${s.rotulo ?? s.id} [${s.tipo ?? 'step'}, ${lane?.nome ?? s.raia}, id: ${s.id}]${raci ? ` (${raci})` : ''}`);
    for (const rule of arr<ContextRule>(s.por_contexto)) {
      const applies = evaluate(rule.quando, profile);
      if (applies === true && rule.exemplo) {
        out.push(`  - In your context (${describe(rule.quando)}): ${rule.exemplo}`);
        tips.push(`- ${s.rotulo}: ${rule.exemplo} Source: ${kitSource}.`);
      } else if (applies === undefined && rule.exemplo) out.push(`  - When ${describe(rule.quando)}: ${rule.exemplo}`);
    }
    const subs = arr<Sub>(n?.subtarefas);
    const conditional = new Map(arr<{ id: string; quando?: When }>(s.subtarefas).map((x) => [x.id, x.quando]));
    const kept = subs.filter((x) => evaluate(conditional.get(x.id), profile) !== false);
    if (kept.length)
      out.push(
        `  - Subtasks: ${kept
          .map((x) => {
            const when = conditional.get(x.id);
            return `${x.rotulo ?? x.id}${when && evaluate(when, profile) === undefined ? ` (only when ${describe(when)})` : ''}`;
          })
          .join('; ')}`,
      );
    const techniques = arr<Ref>(n?.tecnicas);
    if (techniques.length) out.push(`  - Techniques: ${techniques.map((t) => `${link(t)}${t.uso ? ` (${t.uso})` : ''}`).join(', ')}`);
    const outputs = arr<Ref>(n?.saidas).filter((o) => o.tipo === 'artefato');
    if (outputs.length) out.push(`  - Produces: ${outputs.map(link).join(', ')}`);
    if (actor === 'agent' && GATES.has(s.tipo ?? '')) out.push('  - Gate: a person decides; prepare the evidence and stop for approval.');
    else if (delegable(n)) out.push(`  - ${actor === 'agent' ? 'You can run this step' : 'An agent can do this step'}; the result goes through human review.`);
    const guides = arr<Ref>(n?.guias);
    if (guides.length) out.push(`  - Practical guide${actor === 'agent' ? ' (use as a skill)' : ''}: ${guides.map(link).join(', ')}`);
  }
  if (role && !mine.length) out.push('- This role has no step as responsible or accountable in this demand; read_flow shows every lane.');
  if (listed.length < (role ? mine.length : listed.length)) out.push(`- (${mine.length - listed.length} more steps; read_flow with a lane shows them.)`);
  const otherLanes = lanes.filter((x) => !listed.some((s) => s.raia === x.id));
  if (otherLanes.length) out.push('', `Other lanes: ${otherLanes.map((x) => `${x.nome} (${x.id})`).join(', ')}.`);

  if (applied) out.push('', '## What your variants change', 'Tell the user what left and why before following the shorter flow.', ...applied.lines);
  if (available.length && (!applied || unknown.length))
    out.push(
      '',
      '## Variants of this demand',
      'They change the flow. Ask the user which ones describe this work, never assume, and call again with `variants`.',
      ...available,
    );

  // Nothing disappears silently: every step the context skips is listed with its risk and what to do instead.
  if (skipped.length) {
    out.push('', '## Steps your context can skip', 'A recommendation of the kit for this context; the team decides. Tell the user each risk before skipping.');
    for (const { s, rule } of skipped) {
      out.push(
        `- ${s.rotulo ?? s.id} [id: ${s.id}] (${describe(rule.quando)})`,
        `  - Why: ${rule.motivo}`,
        `  - Risk: ${rule.risco}`,
        `  - Do instead: ${rule.recomendacao}`,
      );
      const next = steps.find((x) => x.id === rule.segue_por);
      if (next) out.push(`  - Continue at: ${next.rotulo ?? next.id}`);
      const sources = arr<string>(rule.fontes).map(sourceLink);
      if (sources.length) out.push(`  - Source: ${sources.join(', ')}`);
    }
  }
  if (open.length && !(profile.complexity && profile.impact)) {
    out.push(
      '',
      `${open.length} step(s) may be skipped in a simple demand. Ask the user how complex it is (complexity: baixa, media, alta) and how much harm a failure can do (impact: baixo, medio, alto), then call again.`,
    );
  }

  // Economy and optimization: always present, each tip with source and date.
  out.push('', '## Economy and optimization');
  const categories = new Map<string, Category['catalogo']>();
  for (const s of listed)
    for (const c of [...arr<Category>(nodes.get(s.id)?.categorias), ...arr<Sub>(nodes.get(s.id)?.subtarefas).flatMap((x) => arr<Category>(x.categorias))])
      if (c.catalogo && !categories.has(c.catalogo.id)) categories.set(c.catalogo.id, c.catalogo);
  const toolSizes = size ? TOOL_SIZE[size] : undefined;
  for (const cat of [...categories.values()].slice(0, MAX_CATEGORIES)) {
    if (!cat) continue;
    const tools = (l.incoming.get(cat.id) ?? [])
      .filter((r) => r.kind === 'categorias' && l.byId.get(r.source)?.type === 'ferramenta')
      .map((r) => r.source)
      .filter((id) => !toolSizes || !guide.toolSizes[id] || guide.toolSizes[id].some((s) => toolSizes.includes(s)))
      .sort((a, b) => (l.incoming.get(b)?.length ?? 0) - (l.incoming.get(a)?.length ?? 0));
    const free = tools.filter((id) => guide.prices[id]?.some((p) => p.usd === 0)).slice(0, PER_CATEGORY);
    const paid = tools.flatMap((id) => (guide.prices[id] ?? []).filter((p) => p.usd > 0).map((p) => ({ id, p }))).sort((a, b) => a.p.usd - b.p.usd)[0];
    const name = (id: string) => l.byId.get(id)?.name ?? id;
    const fits = toolSizes ? ` that declare size ${size}` : '';
    if (free.length) {
      const lines = free.map((id) => {
        const p = guide.prices[id]?.find((x) => x.usd === 0);
        return `${name(id)} (free plan; source ${p?.source}, ${p?.date})`;
      });
      tips.push(`- ${cat.nome ?? cat.id}: free options${fits}: ${lines.join('; ')}.`);
    }
    if (paid)
      tips.push(
        `- ${cat.nome ?? cat.id}: lowest listed paid plan${fits}: ${name(paid.id)}, US$ ${paid.p.usd}${paid.p.unit ? ` per ${paid.p.unit}` : ''} (${paid.p.billing}; source ${paid.p.source}, ${paid.p.date}).`,
      );
    if (!free.length && !paid) tips.push(`- ${cat.nome ?? cat.id}: no price data in the kit${fits}.`);
  }
  const delegableSteps = listed.filter((s) => delegable(nodes.get(s.id)));
  const llmGuide = l.byId.get('controlar_custo_de_llm');
  if (delegableSteps.length)
    tips.push(
      `- ${delegableSteps.length} of these steps can be done by an agent with human review${llmGuide ? `; keep the model cost in check with ${siteUrl(manifest, llmGuide.url)}` : ''}. Source: ${kitSource}.`,
    );
  if (listed.some((s) => BUILD_BUY.test(s.rotulo ?? '')) && guide.decision.criteria.length)
    tips.push(
      `- Build, buy or subscribe: compare by ${guide.decision.criteria.join(', ')}, weighted by the goal (${Object.keys(guide.decision.weights).join(', ')}). Source: https://github.com/${manifest.repo}/blob/${manifest.version}/content/guide/catalogos/decisor.yaml (kit ${manifest.version}).`,
    );
  if (tips.length) out.push(...tips);
  else out.push('- No economy data in the kit for these steps; say so, and do not estimate.');
  return {
    text: out.join('\n').trim(),
    demand: flow.id,
    steps: listed.length,
    tips: tips.length,
    missing,
    skipped: skipped.map(({ s }) => s.id),
    variants: applied?.chosen ?? [],
    removed: [...removed],
  };
}
