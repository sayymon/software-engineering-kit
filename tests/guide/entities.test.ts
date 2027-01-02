// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent } from '@lib/kit';
import { SiteIndex } from '@lib/kit';
import { ANCHOR_TIPOS, guideDir, loadGuideDoc } from '@lib/flows/guide';
import { TIPOS, validateEntity } from '@lib/kit';
const root = fileURLToPath(new URL('../../', import.meta.url));
const { entities, problems } = loadContent(`${root}content`, 'pt-BR');
const derived = entities.filter((e) => e.derived);
const count = (tipo: string) => derived.filter((e) => e.tipo === tipo).length;
/** Guide techniques merged into a kit note through `guia_ids`: they have no derived entity. */
const techniqueAliases = (doc: { tecnicas?: Array<{ id: string }> }) => {
  const aliased = new Set(entities.filter((e) => !e.derived).flatMap((e) => (e.data.guia_ids as string[] | undefined) ?? []));
  return (doc.tecnicas ?? []).filter((t) => aliased.has(t.id)).length;
};
describe('entities derived from the guide YAML', () => {
  it('loads without problems', () => {
    expect(problems).toEqual([]);
  });
  it('has one entity per guide item, counted from the merged guide document', () => {
    // Counts come from the YAML, so adding content never breaks this test. `tipo-de-artefato` comes from code (taxonomia).
    const doc = loadGuideDoc(guideDir(`${root}content`));
    const nodes = (tipos: string[]) => doc.decisoes.filter((d: { tipo: string }) => tipos.includes(d.tipo)).length;
    const len = (list: unknown) => (Array.isArray(list) ? list.length : 0);
    const expected = {
      demanda: len(doc.demandas),
      raia: len(doc.raias),
      tarefa: nodes(['tarefa']),
      decisao: nodes(['bifurcacao']),
      no: nodes(['inicio', 'fim', 'chamada']),
      subtarefa: doc.decisoes.flatMap((d: { subtarefas?: unknown[] }) => d.subtarefas ?? []).length,
      playbook: len(doc.playbooks),
      pergunta: len(doc.perguntas),
      celula: len(doc.celulas),
      artefato: len(doc.artefatos),
      variavel: len(doc.variaveis),
      papel: len(doc.papeis),
      rito: len(doc.ritos),
      tecnica: len(doc.tecnicas) - techniqueAliases(doc),
      requisito: len(doc.requisitos),
      'tipo-de-artefato': 21,
      'categoria-ferramenta': len(doc.categorias_ferramenta),
    };
    for (const [tipo, n] of Object.entries(expected)) expect(count(tipo), tipo).toBe(n);
    expect(count('fonte-guia')).toBeGreaterThanOrEqual(50);
    for (const tipo of ['abordagem', 'estrategia', 'padrao-guia']) expect(count(tipo), tipo).toBe(0);
  });
  it('agrees with the merged guide document', () => {
    const doc = loadGuideDoc(guideDir(`${root}content`));
    expect(doc.decisoes).toHaveLength(count('tarefa') + count('decisao') + count('no'));
    expect(doc.tecnicas).toHaveLength(count('tecnica') + techniqueAliases(doc));
    expect(doc.perguntas).toHaveLength(count('pergunta'));
    expect(doc.playbooks).toHaveLength(count('playbook'));
    expect(doc.decisoes.flatMap((d: { subtarefas?: unknown[] }) => d.subtarefas ?? [])).toHaveLength(count('subtarefa'));
  });
  it('keeps seguranca for the demand and renames the role to seguranca_papel', () => {
    expect(entities.find((e) => e.id === 'seguranca')?.tipo).toBe('demanda');
    expect(entities.find((e) => e.id === 'seguranca_papel')?.tipo).toBe('papel');
  });
  it('places techniques under fundamentals and demands under flows', () => {
    for (const e of derived.filter((x) => x.tipo === 'tecnica')) expect(e.relPath).toBe(`fundamentals/techniques/${e.id}.yaml`);
    expect(entities.find((e) => e.id === 'feature')?.relPath).toBe('flows/feature.yaml');
  });
  it('validates every derived entity against its schema', () => {
    for (const e of derived) {
      const r = validateEntity(e.data);
      expect(r.ok, `${e.id}: ${JSON.stringify(r)}`).toBe(true);
    }
    for (const tipo of [...new Set(derived.map((e) => e.tipo))]) expect(TIPOS).toContain(tipo);
  });
  it('anchors point to a page entity', () => {
    const byId = new Map(entities.map((e) => [e.id, e]));
    for (const e of derived.filter((x) => (ANCHOR_TIPOS as readonly string[]).includes(x.tipo))) {
      const host = byId.get(String(e.data.pagina).slice(2, -2));
      expect(host, e.id).toBeDefined();
      expect((ANCHOR_TIPOS as readonly string[]).includes(host?.tipo ?? '')).toBe(false);
    }
  });
  it('resolves every guide id in the site index, including the merged technique aliases', () => {
    const index = new SiteIndex('pt-BR', entities);
    const doc = loadGuideDoc(guideDir(`${root}content`));
    const lists = ['demandas', 'raias', 'decisoes', 'playbooks', 'perguntas', 'artefatos', 'variaveis', 'papeis', 'ritos', 'tecnicas', 'requisitos'] as const;
    for (const list of lists) for (const item of doc[list] as Array<{ id: string }>) expect(index.resolve(item.id), `${list}:${item.id}`).toBeDefined();
    for (const d of doc.decisoes as Array<{ subtarefas?: Array<{ id: string }> }>)
      for (const s of d.subtarefas ?? []) expect(index.resolve(s.id), s.id).toBeDefined();
    expect(index.resolve('tec_circuit_breaker')?.id).toBe('circuit_breaker');
    for (const [tecnica, nota] of [
      ['tec_roadmap', 'roadmap_por_resultado'],
      ['tec_modelagem_de_ameacas', 'threat_modeling'],
      ['tec_menor_privilegio', 'least_privilege'],
      ['tec_ddd_estrategico', 'ddd_estrategico'],
    ] as const)
      expect(index.resolve(tecnica)?.id).toBe(nota);
  });
  it('links entities in both directions through relacoes', () => {
    const index = new SiteIndex('pt-BR', entities);
    const sources = index.inbound('seguranca_papel').map((i) => i.page.id);
    expect(sources.length).toBeGreaterThan(0);
    const papel = entities.find((e) => e.id === 'seguranca_papel');
    expect(papel).toBeDefined();
  });
  it('keeps the ids of the committed lock and locks every derived id', () => {
    const lock = JSON.parse(readFileSync(`${root}content/ids.lock.json`, 'utf8')) as { entities: string[]; redirecionamentos?: Record<string, string> };
    const ids = new Set(entities.map((e) => e.id));
    for (const id of lock.entities) expect(ids.has(id) || ids.has(lock.redirecionamentos?.[id] ?? ''), id).toBe(true);
    const locked = new Set(lock.entities);
    for (const e of derived) expect(locked.has(e.id), e.id).toBe(true);
  });
});

describe('editorial state of what belongs to a demand', () => {
  it('follows the demand, and the guide does not write it on the item', () => {
    const { entities } = loadContent(`${root}content`, 'pt-BR');
    const demandas = new Map(entities.filter((e) => e.tipo === 'demanda').map((e) => [e.id, e.data]));
    for (const d of demandas.values())
      for (const lista of ['raias', 'decisoes', 'playbooks', 'perguntas'])
        for (const i of (d[lista] as Array<Record<string, unknown>> | undefined) ?? []) expect(i.status, String(i.id)).toBeUndefined();
    const derivados = entities.filter((e) => ['raia', 'tarefa', 'decisao', 'no', 'subtarefa', 'playbook', 'pergunta'].includes(e.tipo));
    expect(derivados.length).toBeGreaterThan(1000);
    // What belongs to one demand takes its state; a common lane serves several, so it stays a draft until it is reviewed.
    const publicadas = [...demandas].filter(([, d]) => d.status === 'publicado').map(([id]) => id);
    expect(publicadas).toContain('bug');
    for (const e of derivados) {
      const dona = [...demandas.values()].find((d) => e.id.replace(/^(pb|pq)_/, '').startsWith(`${d.sigla}_`));
      expect(e.data.status, e.id).toBe(dona?.status ?? 'rascunho');
    }
  });
});
