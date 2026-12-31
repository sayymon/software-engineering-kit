// SPDX-License-Identifier: MIT
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent } from '@lib/kit';
import { SiteIndex } from '@lib/kit';
import { gerarGrafo } from '@lib/flows/graph';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { rastrearDados } from '@lib/flows/guide/rastreio';
import { flowJson } from '../../site/src/flows';
import type { Ctx } from '../../site/src/common/render/util';

const root = fileURLToPath(new URL('../../', import.meta.url));
const { entities } = loadContent(`${root}content`, 'pt-BR');
const index = new SiteIndex('pt-BR', entities);
const doc = loadGuideDoc(guideDir(`${root}content`));
const ctx = {
  locale: 'pt-BR',
  index,
  doc: () => doc,
  href: (r: string) => `/${r}/`,
  t: Object.assign((chave: string) => chave, { has: () => false }),
} as unknown as Ctx;
const json = flowJson(ctx, index.byId.get('feature')!);

describe('api/flows/feature.json', () => {
  it('keeps the existing fields', () => {
    for (const k of ['id', 'tipo', 'locale', 'nome', 'sigla', 'biblioteca', 'raias', 'decisoes', 'playbooks', 'diagrams']) expect(json).toHaveProperty(k);
    expect(Object.keys(json.diagrams)).toEqual(['visao', 'completo']);
  });

  it('carries the axes of variants and only the conflict rules between them, for the sek-mcp', () => {
    expect(json.variantes?.eixos.map((e) => e.id)).toEqual([
      'modo_ia',
      'camada',
      'ia_produto',
      'ponto_de_partida',
      'alcance',
      'natureza_da_mudanca',
      'tipo_de_dado',
      'exposicao_e_acesso',
      'requisito_nao_funcional',
      'requisito_funcional',
    ]);
    expect(json.variantes?.conflitos.length).toBeGreaterThan(0);
    expect(flowJson(ctx, index.byId.get('mentoria')!)).not.toHaveProperty('variantes');
  });

  it('declares RACI letters per node exactly as the guide', () => {
    const g1 = json.nos.find((n) => n.id === 'feat_ent_g1')!;
    expect(g1.raci).toEqual({ R: ['arquiteto', 'pm'], A: [], C: ['tech_lead'], I: [] });
    expect(json.papeis.map((p) => p.id)).toEqual(expect.arrayContaining(['arquiteto', 'pm', 'tech_lead']));
    const t1 = json.nos.find((n) => n.id === 'feat_ent_t1')!;
    expect(t1.raci.R).toContain('pm');
    expect(t1.subtarefas[0].raci.R).toEqual(['pm']);
  });

  it('gives a gateway that varies by context its effective RACI per condition (spec novas-demandas, R2.3; D14)', () => {
    const g2 = json.nos.find((n) => n.id === 'feat_ent_g2')!;
    const itens = g2.porContexto ?? [];
    expect(itens.map((pc) => pc.variaveis)).toEqual([['estrutura_do_time'], ['estrutura_do_time'], ['relacao_com_cliente']]);
    // The condition reads as text, with the variable's name instead of its id.
    expect(itens[0].quando).toBe('quando Estrutura do time = uma pessoa');
    // The item drops the support and keeps who decides and approves from the gateway.
    expect(itens[0]).toMatchObject({ decide: 'pm', raci: { R: ['pm'], A: ['stakeholder'] } });
    // Without overrides the item keeps the gateway's RACI.
    expect(itens[1].raci).toEqual(g2.raci);
    expect(itens[2].exemplo).toMatch(/cliente aprova/);
    // A gateway that does not vary has no porContexto.
    expect(json.nos.find((n) => n.id === 'feat_ent_g1')).not.toHaveProperty('porContexto');
  });

  it('a context item with aprova: null drops the separate approval (proposta, pricing gate)', () => {
    const proposta = flowJson(ctx, index.byId.get('proposta')!);
    const g1 = proposta.nos.find((n) => n.id === 'prp_pre_g1')!;
    expect(g1.raci.A).toEqual(['gerente_de_engenharia']);
    expect(g1.porContexto?.[0]).toMatchObject({ decide: 'pm', raci: { R: ['pm'], A: [] } });
  });

  it('a presentation gate keeps the stakeholder approval and drops it for a single person (apresentacao, objective gate)', () => {
    const apresentacao = flowJson(ctx, index.byId.get('apresentacao')!);
    const g1 = apresentacao.nos.find((n) => n.id === 'apr_pub_g1')!;
    expect(g1.raci.A).toEqual(['stakeholder']);
    expect(g1.porContexto?.[0]).toMatchObject({ decide: 'pm', raci: { R: ['pm'], A: [] } });
  });

  it('a mentoring gate needs both people: one decides and the other approves (mentoria, plan and goal gates)', () => {
    const mentoria = flowJson(ctx, index.byId.get('mentoria')!);
    const plano = mentoria.nos.find((n) => n.id === 'men_pla_g1')!;
    expect(plano.raci).toMatchObject({ R: ['mentor'], A: ['mentorado'] });
    const meta = mentoria.nos.find((n) => n.id === 'men_dia_g1')!;
    expect(meta.raci).toMatchObject({ R: ['mentorado'], A: ['mentor'] });
  });

  it('carries the hierarchy: a projeto orchestrates execution demands and each of them can be part of it (spec hierarquia-de-demandas)', () => {
    const projeto = flowJson(ctx, index.byId.get('projeto')!);
    expect(projeto.nivel).toBe('projeto');
    expect(projeto.filhas).toEqual([
      'formacao_de_time',
      'feature',
      'bug',
      'chore',
      'infraestrutura',
      'seguranca',
      'teste_qa',
      'documentacao',
      'migracao',
      'sustentacao_de_produto',
    ]);
    expect(projeto.pais).toEqual(['programa']);
    expect(json).toMatchObject({ nivel: 'execucao', filhas: [], pais: ['projeto'] });
    // aciona links (proposta, spike, descontinuacao) are not orchestration.
    expect(flowJson(ctx, index.byId.get('spike')!).pais).toEqual([]);
  });

  it('a projeto gate drops the approval for a single person (projeto, start gate)', () => {
    const g1 = flowJson(ctx, index.byId.get('projeto')!).nos.find((n) => n.id === 'prj_ini_g1')!;
    expect(g1.raci).toMatchObject({ R: ['pm'], A: ['stakeholder'] });
    expect(g1.porContexto?.[0]).toMatchObject({ decide: 'pm', raci: { A: [] } });
  });

  it('a programa orchestrates a projeto and an execution demand (spec hierarquia-de-demandas, P3)', () => {
    const programa = flowJson(ctx, index.byId.get('programa')!);
    expect(programa).toMatchObject({ nivel: 'programa', filhas: ['formacao_de_time', 'criacao_de_unidade', 'projeto', 'apresentacao'], pais: [] });
    expect(flowJson(ctx, index.byId.get('apresentacao')!).pais).toEqual(['programa']);
  });

  it('the programa capacity gate moves to the engineering manager when roles are accumulated (no RTE)', () => {
    const g1 = flowJson(ctx, index.byId.get('programa')!).nos.find((n) => n.id === 'prg_pla_g1')!;
    expect(g1.raci).toMatchObject({ R: ['rte', 'tech_lead'], A: ['gerente_de_engenharia'] });
    expect(g1.porContexto?.[0]).toMatchObject({ decide: 'gerente_de_engenharia', raci: { A: ['stakeholder'] } });
  });

  it('sustentacao_de_produto is part of a projeto and only triggers (aciona) its peers', () => {
    const sus = flowJson(ctx, index.byId.get('sustentacao_de_produto')!);
    expect(sus).toMatchObject({ nivel: 'execucao', filhas: [], pais: ['projeto'] });
    const g1 = sus.nos.find((n) => n.id === 'sus_rev_g1')!;
    expect(g1.raci).toMatchObject({ A: ['stakeholder'] });
    expect(g1.porContexto?.[0]).toMatchObject({ raci: { A: [] } });
  });

  it('formacao_de_time can be part of a projeto or a programa; with agents under review, the tech lead decides the composition', () => {
    const ftm = flowJson(ctx, index.byId.get('formacao_de_time')!);
    expect(ftm).toMatchObject({ nivel: 'execucao', filhas: [], pais: ['projeto', 'programa'] });
    const g1 = ftm.nos.find((n) => n.id === 'ftm_com_g1')!;
    expect(g1.porContexto?.[0]).toMatchObject({ decide: 'tech_lead', raci: { A: ['gerente_de_engenharia'] } });
  });

  it('criacao_de_unidade is part of a programa, triggers formacao_de_time and its mandate gate is the sponsor alone', () => {
    const cun = flowJson(ctx, index.byId.get('criacao_de_unidade')!);
    expect(cun).toMatchObject({ nivel: 'execucao', filhas: [], pais: ['programa'] });
    const g1 = cun.nos.find((n) => n.id === 'cun_rev_g1')!;
    expect(g1.raci).toMatchObject({ R: ['stakeholder', 'gerente_de_engenharia'], A: [] });
  });

  it('lists inputs and outputs as references and traces producers and consumers', () => {
    const t1 = json.nos.find((n) => n.id === 'feat_ent_t1')!;
    expect(t1.saidas[0]).toMatchObject({ id: 'registro_da_necessidade', tipo: 'artefato' });
    const rastro = rastrearDados(doc);
    for (const [id, d] of Object.entries(json.dados)) {
      expect(d.produzidoPor).toEqual(rastro[id].produzido_por);
      expect(d.consumidoPor).toEqual(rastro[id].consumido_por);
      expect(d.semProdutor).toBe(
        d.produzidoPor.length === 0 &&
          !(doc.variaveis as Array<{ id: string; inicial?: unknown }>).some(
            (v) => v.id === id && v.inicial !== undefined && v.inicial !== null && v.inicial !== '',
          ),
      );
    }
    expect(json.dados.registro_da_necessidade.produzidoPor).toContain('feat_ent_t1');
    expect(JSON.stringify(json.dados)).not.toContain('descricao');
  });

  it('names the ritos and the producers outside the demand, without copying entity text (additive)', () => {
    const ritos = json.ritos as Record<string, { nome: string; url: string | null; nos: string[] }>;
    const externos = json.externos as Record<string, { nome: string; url: string | null; tipo: string }>;
    const nosLocais = new Set(json.nos.flatMap((n) => [n.id, ...n.subtarefas.map((s) => s.id)]));
    expect(ritos.rito_refinamento).toMatchObject({ nome: expect.any(String), url: '/flows/ritos/rito_refinamento/' });
    expect(ritos.rito_refinamento!.nos).toContain('feat_lev_g1'); // `acontece_em`, only ids of this demand
    for (const r of Object.values(ritos)) for (const n of r.nos) expect(nosLocais.has(n), n).toBe(true);
    // Every producer or consumer is a local Nó, a Raia of the demand, a rito, or listed as external with its page.
    const raias = new Set(gerarGrafo(doc, 'feature').raias.map((r) => r.id)); // the lanes of the graph, shared lanes included
    for (const d of Object.values(json.dados))
      for (const id of [...d.produzidoPor, ...d.consumidoPor]) expect(nosLocais.has(id) || raias.has(id) || id in ritos || id in externos, id).toBe(true);
    expect(Object.keys(externos).some((id) => id.startsWith('bug_'))).toBe(true);
    for (const e of Object.values(externos)) expect(Object.keys(e).sort()).toEqual(['nome', 'tipo', 'url']);
    expect(JSON.stringify(json.ritos)).not.toContain('objetivo');
  });

  it('carries the names, techniques, key-question texts and the fallback flag the Modal_de_Playbook needs (additive)', () => {
    expect(json.fallback).toBe(false);
    expect(json.papeis.find((p) => p.id === 'pm')?.nome).toBeTruthy();
    const st3 = json.nos.find((n) => n.id === 'feat_ent_t1')!.subtarefas.find((s) => s.id === 'feat_ent_t1_st3')!;
    expect(st3.tecnicas.map((t) => t.id)).toEqual(['tec_design_docs', 'tec_caso_de_negocio']);
    expect(json.nos.find((n) => n.id === 'feat_ent_t1')!.tecnicas.map((t) => t.id)).toEqual(expect.arrayContaining(['tec_design_docs']));
    expect(json.nos.every((n) => Array.isArray(n.tecnicas))).toBe(true);
    expect(json.dados.registro_da_necessidade.nome).toBeTruthy();
    const pb = (json.playbooks as Array<{ id: string; perguntas_chave?: string[] }>).find((p) => p.id === 'pb_feat_ent_t1')!;
    for (const q of pb.perguntas_chave ?? []) expect(json.perguntas[q]?.texto, q).toBeTruthy();
  });

  it('carries how a key question is answered and where it is recorded, with names and pages, only when the guide declares it', () => {
    const plantado = structuredClone(doc) as typeof doc;
    const pb = (plantado.playbooks as Array<{ id: string; perguntas_chave?: string[] }>).find((p) => p.id === 'pb_feat_ent_t1')!;
    const [com, sem] = pb.perguntas_chave ?? [];
    const pq = (plantado.perguntas as Array<Record<string, unknown>>).find((q) => q.id === com)!;
    const outra = (plantado.perguntas as Array<Record<string, unknown>>).find((q) => q.id === sem)!;
    delete outra.responde_com;
    delete outra.registra_em;
    pq.responde_com = ['tec_okrs'];
    pq.registra_em = ['metricas_de_sucesso', 'id_sem_pagina'];
    const j = flowJson({ ...ctx, doc: () => plantado } as Ctx, index.byId.get('feature')!);
    expect(j.perguntas[com].respondeCom).toEqual([{ id: 'tec_okrs', nome: index.byId.get('tec_okrs')!.nome, url: `/${index.byId.get('tec_okrs')!.route}/` }]);
    expect(j.perguntas[com].registraEm?.map((d) => [d.id, d.url === null])).toEqual([
      ['metricas_de_sucesso', false],
      ['id_sem_pagina', true],
    ]);
    expect(j.perguntas[sem]).toEqual({ texto: expect.any(String) });
  });

  it('lists the skills of each node and subtask with name and page, only where a skill points', () => {
    const skills = json.skills;
    const nosLocais = new Set(json.nos.flatMap((n) => [n.id, ...n.subtarefas.map((s) => s.id)]));
    expect(skills.feat_spc_t2.map((s) => s.id)).toEqual(expect.arrayContaining(['doc_coauthoring', 'to_spec']));
    expect(skills.feat_spc_t2.find((s) => s.id === 'to_spec')).toMatchObject({
      nome: index.byId.get('to_spec')!.nome,
      url: `/${index.byId.get('to_spec')!.route}/`,
    });
    for (const [id, lista] of Object.entries(skills)) {
      expect(nosLocais.has(id), id).toBe(true);
      expect(lista.length).toBeGreaterThan(0);
    }
  });

  it('carries the tool categories and practical guides of a node, with name and page', () => {
    const exe = flowJson(ctx, index.byId.get('feature')!).nos.find((n) => n.id === 'feat_alo_t1')!;
    expect(exe.guias?.map((g) => g.id)).toEqual(['escrever_testes', 'avaliar_modelo_ou_prompt', 'controlar_custo_de_llm']);
    expect(exe.categorias?.every((c) => c.nome && c.url !== null)).toBe(true);
  });

  it('links each tool category to the catalog without listing tools while the seals are off (D18, D45)', () => {
    const comCatalogo = json.nos.flatMap((n) => n.categorias ?? []).filter((c) => c.catalogo);
    expect(comCatalogo.length).toBeGreaterThan(0);
    for (const c of comCatalogo) {
      expect(c.catalogo?.url, c.id).toBeTruthy();
      expect(c.ferramentas, c.id).toEqual([]);
    }
  });

  it('carries the playbooks and key questions of the common lanes the demand calls, apart from its own', () => {
    expect(json.comuns.decisoes).toContainEqual({ id: 'com_set_t1', playbook: 'pb_com_set_t1' });
    expect(json.comuns.playbooks.map((p) => p.id)).toContain('pb_com_set_t1');
    expect(json.perguntas.pq_com_set_t1_2.respondeCom?.map((d) => d.id)).toEqual(['tec_menor_privilegio']);
  });
});

// Spec correcoes-da-avaliacao, D22: the tool note points to the technique; the panel reads the link the other way round.
describe('ferramentas ligadas à técnica (D22)', () => {
  const qa = flowJson(ctx, index.byId.get('teste_qa')!);
  const st = qa.nos.find((n) => n.id === 'tqa_est_t1')!.subtarefas.find((s) => s.id === 'tqa_est_t1_st3')!;

  it('the mutation testing technique carries Stryker, from the tool note', () => {
    const mutacao = st.tecnicas.find((t) => t.id === 'tec_mutation_testing')!;
    expect(mutacao.ferramentas?.map((f) => f.id)).toEqual(['stryker']);
  });

  it('a technique no tool points to carries no list', () => {
    const todas = qa.nos.flatMap((n) => [...n.tecnicas, ...n.subtarefas.flatMap((s) => s.tecnicas)]);
    expect(todas.some((t) => t.ferramentas === undefined)).toBe(true);
    for (const t of todas) if (t.ferramentas) expect(t.ferramentas.length).toBeGreaterThan(0);
  });
});
