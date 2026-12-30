// SPDX-License-Identifier: MIT
// Text of a demand flow for the model: lanes with their steps in order, RACI, techniques, outputs and, for one lane, the key
// questions. The flow JSON is the site's `api/flows/<id>.json`; fields are read defensively because the asset schema keeps
// each flow as an open record.
import type { Manifest } from '../format.js';
import { siteUrl } from '../index-search.js';

type Ref = { id?: string; nome?: string; url?: string; tipo?: string; uso?: string };
type Lane = { id: string; nome?: string; responsabilidade?: string; orquestradora?: boolean };
type Step = { id: string; raia?: string; tipo?: string; rotulo?: string; proximo?: { para?: string; condicao?: string }[] };
type Node = { id: string; raci?: Record<'R' | 'A' | 'C' | 'I', string[]>; tecnicas?: Ref[]; saidas?: Ref[] };
type Question = { texto?: string; respondeCom?: Ref[]; registraEm?: Ref[] };
type Flow = {
  id?: string;
  nome?: string;
  raias?: Lane[];
  decisoes?: Step[];
  nos?: Node[];
  papeis?: Ref[];
  perguntas?: Record<string, Question>;
  ritos?: Record<string, { nome?: string; url?: string; nos?: string[] }>;
  dados?: Record<string, { nome?: string }>;
};

const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

/** Markdown of the flow, or undefined when `lane` is not one of its lanes. */
export function renderFlow(raw: Record<string, unknown>, manifest: Manifest, lane?: string): string | undefined {
  const flow = raw as Flow;
  // Outputs carry only id and url; their names are in `dados`.
  const name = (ref: Ref) => ref.nome ?? (ref.id ? flow.dados?.[ref.id]?.nome : undefined) ?? ref.id ?? '';
  const link = (ref: Ref) => (ref.url ? `[${name(ref)}](${siteUrl(manifest, ref.url)})` : name(ref));
  const roleName = new Map(arr<Ref>(flow.papeis).map((p) => [p.id, p.nome ?? p.id]));
  const nodes = new Map(arr<Node>(flow.nos).map((n) => [n.id, n]));
  const steps = arr<Step>(flow.decisoes);
  const label = new Map(steps.map((s) => [s.id, s.rotulo ?? s.id]));
  const lanes = arr<Lane>(flow.raias);
  if (lane && !lanes.some((l) => l.id === lane)) return undefined;
  const questions = Object.entries(flow.perguntas ?? {});

  const out: string[] = [`# Flow: ${flow.nome ?? flow.id} (id: ${flow.id})`, ''];
  const rites = Object.values(flow.ritos ?? {});
  if (rites.length) out.push(`Rites: ${rites.map(link).join(', ')}`);
  out.push(`Lanes: ${lanes.map((l) => `${l.nome} (${l.id})`).join(', ')}`, '');

  for (const l of lanes) {
    if (lane && l.id !== lane) continue;
    out.push(`## ${l.nome ?? l.id}${l.orquestradora ? ' (orchestrating lane)' : ''}`, l.responsabilidade ?? '', '');
    for (const s of steps.filter((x) => x.raia === l.id)) {
      const node = nodes.get(s.id);
      const raci = (['R', 'A', 'C', 'I'] as const)
        .map((k) => [k, node?.raci?.[k] ?? []] as const)
        .filter(([, who]) => who.length)
        .map(([k, who]) => `${k}: ${who.map((w) => roleName.get(w) ?? w).join(', ')}`)
        .join('; ');
      out.push(`- ${s.rotulo ?? s.id} [${s.tipo ?? 'step'}, id: ${s.id}]${raci ? ` (${raci})` : ''}`);
      const techniques = arr<Ref>(node?.tecnicas);
      if (techniques.length) out.push(`  - Techniques: ${techniques.map((t) => `${link(t)}${t.uso ? ` (${t.uso})` : ''}`).join(', ')}`);
      const outputs = arr<Ref>(node?.saidas).filter((o) => o.tipo === 'artefato');
      if (outputs.length) out.push(`  - Produces: ${outputs.map(link).join(', ')}`);
      const next = arr<{ para?: string; condicao?: string }>(s.proximo).filter((p) => p.para);
      if (next.length > 1 || next.some((p) => p.condicao))
        out.push(`  - Next: ${next.map((p) => `${p.condicao || 'then'} → ${label.get(p.para as string) ?? p.para}`).join('; ')}`);
      if (lane) {
        for (const [qid, q] of questions) {
          if (!qid.startsWith(`pq_${s.id}_`) || !q.texto) continue;
          const answered = arr<Ref>(q.respondeCom).map(link).join(', ');
          const recorded = arr<Ref>(q.registraEm).map(link).join(', ');
          out.push(`  - Key question: ${q.texto}${answered ? ` Answer with: ${answered}.` : ''}${recorded ? ` Record in: ${recorded}.` : ''}`);
        }
      }
    }
    out.push('');
  }
  if (!lane) out.push('Pass lane with one of the lane ids above to read its key questions.');
  return out.join('\n').trim();
}
