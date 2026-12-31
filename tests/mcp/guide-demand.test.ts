// SPDX-License-Identifier: MIT
// Ferramenta guide_demand do sek-mcp (spec servidor-mcp, tarefa 10) pelo protocolo, contra o GitHub falso: demanda por id
// ou palavra inteira do nome (senão a lista para o modelo escolher), passos do papel primeiro, decisões por contexto
// resolvidas pelo perfil, pessoa ou agente, e dicas de economia sempre com fonte e data, diferentes para freelance e grande.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Cache } from '../../mcp/src/cache';
import { createServer } from '../../mcp/src/server';
import { GUIA_MINIMO, GithubFalso } from './github-falso';

const PROPOSTA = {
  id: 'proposta',
  nome: 'Proposta de serviço',
  sigla: 'prp',
  raias: [
    { id: 'prp_orq', nome: 'Orquestração', responsabilidade: 'Levar um pedido de cliente até uma proposta aceita', orquestradora: true },
    { id: 'prp_pre', nome: 'Preço e condições', responsabilidade: 'Chegar a um preço que cobre custo e risco' },
  ],
  decisoes: [
    { id: 'prp_orq_s0', raia: 'prp_orq', tipo: 'inicio', rotulo: 'Pedido recebido' },
    {
      id: 'prp_orq_g1',
      raia: 'prp_orq',
      tipo: 'bifurcacao',
      rotulo: 'O pedido cabe na agenda?',
      por_contexto: [{ quando: { todos: [{ var: 'estrutura_do_time', igual: 'uma_pessoa' }] }, exemplo: 'A própria pessoa decide se aceita.' }],
    },
    {
      id: 'prp_pre_t1',
      raia: 'prp_pre',
      tipo: 'tarefa',
      rotulo: 'Estimar o esforço',
      subtarefas: [
        { id: 'prp_pre_t1_st1', quando: { todos: [{ var: 'estrutura_do_time', igual: 'papel_por_pessoa' }] } },
        { id: 'prp_pre_t1_st2', quando: { todos: [{ var: 'tem_sla', igual: 'sim' }] } },
      ],
    },
    {
      id: 'prp_pre_t2',
      raia: 'prp_pre',
      tipo: 'tarefa',
      rotulo: 'Comparar contratar ou construir a ferramenta de cobrança',
      dispensavel_quando: [
        {
          quando: {
            todos: [
              { var: 'complexidade_do_fluxo', igual: 'baixa' },
              { var: 'impacto', igual: 'baixo' },
            ],
          },
          motivo: 'Comparar custa mais do que fazer.',
          risco: 'Construir o que já existe.',
          recomendacao: 'Escreva uma linha dizendo por que construir.',
          fontes: ['tec_estimativa'],
        },
      ],
    },
    { id: 'prp_orq_e1', raia: 'prp_orq', tipo: 'fim', rotulo: 'Proposta enviada' },
  ],
  nos: [
    { id: 'prp_orq_g1', raci: { R: ['pm'], A: ['pm'], C: [], I: [] } },
    {
      id: 'prp_pre_t1',
      raci: { R: ['dev'], A: ['pm'], C: [], I: [] },
      tecnicas: [{ id: 'tec_estimativa', nome: 'Estimativa', url: '/pt-BR/fundamentals/techniques/tec_estimativa/', uso: 'obrigatoria' }],
      saidas: [{ id: 'estimativa', tipo: 'artefato', url: '/pt-BR/flows/artefatos/estimativa/' }],
      guias: [{ id: 'estimar_com_ia', nome: 'Estimar com IA', url: '/pt-BR/guides/estimar_com_ia/' }],
      subtarefas: [
        { id: 'prp_pre_t1_st1', rotulo: 'Revisar com quem vai fazer' },
        { id: 'prp_pre_t1_st2', rotulo: 'Somar o custo do SLA' },
        { id: 'prp_pre_t1_st3', rotulo: 'Listar premissas', categorias: [{ catalogo: { id: 'gestao_projetos', nome: 'Gestão de projetos' } }] },
      ],
    },
    { id: 'prp_pre_t2', raci: { R: ['pm'], A: ['pm'], C: [], I: [] } },
  ],
  papeis: [
    { id: 'pm', nome: 'PM' },
    { id: 'dev', nome: 'Dev' },
  ],
};

let raiz: string;
let github: GithubFalso;
let cliente: Client;

async function guiar(args: Record<string, unknown>) {
  const r = await cliente.callTool({ name: 'guide_demand', arguments: { locale: 'pt-BR', ...args } });
  return { erro: r.isError === true, texto: (r.content as { text: string }[])[0].text };
}

beforeAll(async () => {
  raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-'));
  const ferramenta = (id: string, name: string) => ({ id, type: 'ferramenta', name, url: `/tools/catalog/${id}/` });
  github = new GithubFalso([
    {
      tag: 'v1.0.0',
      notas: [],
      fluxos: {
        proposta: PROPOSTA,
        bug: { id: 'bug', nome: 'Bug', raias: [{ id: 'bug_orq', nome: 'Orquestração', responsabilidade: 'Corrigir defeitos', orquestradora: true }] },
        comum: { id: 'comum', nome: 'Raias comuns', biblioteca: true },
      },
      itens: [
        { id: 'proposta', type: 'demanda', name: 'Proposta de serviço', url: '/flows/proposta/' },
        { id: 'gestao_projetos', type: 'categoria', name: 'Gestão de projetos', url: '/tools/categories/gestao_projetos/' },
        ferramenta('plane', 'Plane'),
        ferramenta('jira', 'Jira'),
        ferramenta('linear', 'Linear'),
        { id: 'controlar_custo_de_llm', type: 'guia-pratico', name: 'Controlar custo de LLM', url: '/guides/controlar_custo_de_llm/' },
      ],
      relacoes: [
        { source: 'plane', target: 'gestao_projetos', kind: 'categorias' },
        { source: 'jira', target: 'gestao_projetos', kind: 'categorias' },
        { source: 'linear', target: 'gestao_projetos', kind: 'categorias' },
      ],
      guia: {
        roles: [...GUIA_MINIMO.roles, { id: 'pm', name: 'PM', description: 'Produto', responsibilities: [], agent: 'apoio' }],
        context: [
          ...GUIA_MINIMO.context,
          { id: 'estrutura_do_time', name: 'Estrutura do time', description: 'Time', values: ['uma_pessoa', 'papel_por_pessoa'] },
        ],
        prices: {
          plane: [{ billing: 'gratuito', usd: 0, source: 'https://plane.example/pricing', date: '2026-11-21' }],
          jira: [
            { billing: 'gratuito', usd: 0, source: 'https://jira.example/pricing', date: '2026-12-02' },
            { billing: 'assinatura', usd: 8.48, unit: 'usuario-mes', source: 'https://jira.example/pricing', date: '2026-12-02' },
          ],
          linear: [{ billing: 'assinatura', usd: 10, unit: 'usuario-mes', source: 'https://linear.example/pricing', date: '2026-11-21' }],
        },
        toolSizes: { plane: ['freelance', 'pequena'], jira: ['media', 'grande'], linear: ['pessoa-fisica', 'pequena', 'media'] },
      },
    },
  ]);
  const servidor = createServer(new Cache(raiz), { noStarHint: true }, await github.iniciar());
  const [a, b] = InMemoryTransport.createLinkedPair();
  cliente = new Client({ name: 'teste', version: '0.0.0' });
  await Promise.all([servidor.connect(b), cliente.connect(a)]);
});
afterAll(async () => {
  await cliente.close();
  await github.parar();
  rmSync(raiz, { recursive: true, force: true });
});

describe('qual demanda', () => {
  it('id, nome ou palavra inteira do nome escolhem a demanda; o resto devolve a lista com o propósito', async () => {
    expect((await guiar({ demand: 'proposta' })).texto).toMatch(/^# Demand: Proposta de serviço \(id: proposta\)/);
    expect((await guiar({ demand: 'um bug no checkout' })).texto).toMatch(/^# Demand: Bug \(id: bug\)/);
    const lista = await guiar({ demand: 'quero lançar uma nova funcionalidade' });
    expect(lista.texto).toContain('No demand name matches');
    expect(lista.texto).toContain('- proposta: Proposta de serviço. Levar um pedido de cliente até uma proposta aceita');
    expect(lista.texto).not.toContain('- comum:');
  });

  it('valor de perfil fora do kit é recusado', async () => {
    expect((await guiar({ demand: 'proposta', size: 'enorme' })).texto).toContain('size "enorme" is not known to the kit');
  });
});

describe('caminho pelo perfil', () => {
  it('passos do papel primeiro, com RACI, técnicas, artefatos, guia prático e subtarefas resolvidas pelo contexto', async () => {
    const r = (await guiar({ demand: 'proposta', role: 'dev', size: 'grande', team: 'papel_por_pessoa' })).texto;
    expect(r).toContain('## Steps of Dev (1)\n- Estimar o esforço [tarefa, Preço e condições, id: prp_pre_t1] (R: Dev; A: PM)');
    expect(r).toContain('Subtasks: Revisar com quem vai fazer; Somar o custo do SLA (only when tem_sla = sim); Listar premissas');
    expect(r).toContain('Techniques: [Estimativa](https://exemplo.dev/kit/pt-BR/fundamentals/techniques/tec_estimativa/) (obrigatoria)');
    expect(r).toContain('Produces: [estimativa](https://exemplo.dev/kit/pt-BR/flows/artefatos/estimativa/)');
    expect(r).toContain('Other lanes: Orquestração (prp_orq).');
    const uma = (await guiar({ demand: 'proposta', role: 'dev', team: 'uma_pessoa' })).texto;
    expect(uma).toContain('Subtasks: Somar o custo do SLA (only when tem_sla = sim); Listar premissas');
  });

  it('decisão por contexto aparece como "no seu contexto" só quando o perfil a satisfaz', async () => {
    const uma = (await guiar({ demand: 'proposta', role: 'pm', team: 'uma_pessoa' })).texto;
    expect(uma).toContain('  - In your context (estrutura_do_time = uma_pessoa): A própria pessoa decide se aceita.');
    const time = (await guiar({ demand: 'proposta', role: 'pm', team: 'papel_por_pessoa' })).texto;
    expect(time).not.toContain('A própria pessoa decide se aceita');
    const sem = (await guiar({ demand: 'proposta', role: 'pm' })).texto;
    expect(sem).toContain('  - When estrutura_do_time = uma_pessoa: A própria pessoa decide se aceita.');
    expect(sem).toContain('Missing: size, team, actor');
  });

  it('pessoa vê o que um agente pode fazer; agente vê o que pode rodar, o guia como skill e o gate que pede pessoa', async () => {
    const pessoa = (await guiar({ demand: 'proposta', role: 'dev', actor: 'person' })).texto;
    expect(pessoa).toContain('  - An agent can do this step; the result goes through human review.');
    // Só o passo cujo responsável tem atuação de agente "execucao" (Dev) é delegável; os do PM ("apoio") não.
    const pm = (await guiar({ demand: 'proposta', role: 'pm', actor: 'person' })).texto;
    expect(pm.match(/An agent can do this step/g)).toHaveLength(1);
    const agente = (await guiar({ demand: 'proposta', role: 'dev', actor: 'agent' })).texto;
    expect(agente).toContain('  - You can run this step; the result goes through human review.');
    expect(agente).toContain('Practical guide (use as a skill): [Estimar com IA]');
    const gate = (await guiar({ demand: 'proposta', role: 'pm', actor: 'agent' })).texto;
    expect(gate).toMatch(
      /- O pedido cabe na agenda\? \[bifurcacao, Orquestração, id: prp_orq_g1\] \(R: PM; A: PM\)\n( {2}- When .*\n)? {2}- Gate: a person decides; prepare the evidence and stop for approval\./,
    );
  });

  it('sem papel, mostra a raia orquestradora e pede o papel', async () => {
    const r = (await guiar({ demand: 'proposta' })).texto;
    expect(r).toContain('## Main path (orchestrating lane; give a role for the steps of that role)\n- O pedido cabe na agenda?');
  });
});

describe('economia e otimização', () => {
  it('freelance e grande recebem ferramentas diferentes, cada uma com fonte e data', async () => {
    const freelance = (await guiar({ demand: 'proposta', role: 'dev', size: 'freelance' })).texto;
    expect(freelance).toContain(
      '- Gestão de projetos: free options that declare size freelance: Plane (free plan; source https://plane.example/pricing, 2026-11-21).',
    );
    expect(freelance).toContain(
      '- Gestão de projetos: lowest listed paid plan that declare size freelance: Linear, US$ 10 per usuario-mes (assinatura; source https://linear.example/pricing, 2026-11-21).',
    );
    const grande = (await guiar({ demand: 'proposta', role: 'dev', size: 'grande' })).texto;
    expect(grande).toContain('free options that declare size grande: Jira (free plan; source https://jira.example/pricing, 2026-12-02).');
    expect(grande).toContain('lowest listed paid plan that declare size grande: Jira, US$ 8.48 per usuario-mes');
    expect(grande).not.toContain('Plane');
  });

  it('toda dica traz fonte e data; contexto, agente e decisor apontam para o kit e a versão', async () => {
    const r = (await guiar({ demand: 'proposta', role: 'pm', team: 'uma_pessoa' })).texto;
    const dicas = r.slice(r.indexOf('## Economy and optimization')).split('\n').slice(1);
    expect(dicas.length).toBeGreaterThan(0);
    for (const d of dicas) expect(d).toMatch(/(source|Source:?) https:\/\/[^ ]+.*(\d{4}-\d{2}-\d{2}|kit v1\.0\.0)/);
    expect(r).toContain(
      '- O pedido cabe na agenda?: A própria pessoa decide se aceita. Source: https://exemplo.dev/kit/pt-BR/flows/proposta/ (kit v1.0.0, 2026-12-08).',
    );
    expect(r).toContain('- Build, buy or subscribe: compare by custo_total, weighted by the goal (reduzir_custo).');
    const dev = (await guiar({ demand: 'proposta', role: 'dev' })).texto;
    expect(dev).toContain(
      '- 1 of these steps can be done by an agent with human review; keep the model cost in check with https://exemplo.dev/kit/pt-BR/guides/controlar_custo_de_llm/.',
    );
  });

  it('sem dado no kit, diz que não há e não estima', async () => {
    const r = (await guiar({ demand: 'bug', role: 'dev' })).texto;
    expect(r).toContain('- No economy data in the kit for these steps; say so, and do not estimate.');
  });
});

describe('passos dispensados pelo contexto', () => {
  const passo = 'Comparar contratar ou construir a ferramenta de cobrança';
  it('demanda simples: o passo sai da lista e aparece com o risco e a alternativa', async () => {
    const { texto } = await guiar({ demand: 'proposta', role: 'pm', complexity: 'baixa', impact: 'baixo' });
    const [antes, depois] = texto.split('## Steps your context can skip');
    expect(antes).not.toContain(passo);
    expect(depois).toContain(`- ${passo} [id: prp_pre_t2]`);
    expect(depois).toContain('Risk: Construir o que já existe.');
    expect(depois).toContain('Do instead: Escreva uma linha dizendo por que construir.');
    expect(depois).toContain('the team decides');
  });
  it('impacto alto: nada é dispensado', async () => {
    const { texto } = await guiar({ demand: 'proposta', role: 'pm', complexity: 'baixa', impact: 'alto' });
    expect(texto).toContain(passo);
    expect(texto).not.toContain('Steps your context can skip');
  });
  it('sem complexidade nem impacto: pede as duas, sem supor', async () => {
    const { texto } = await guiar({ demand: 'proposta', role: 'pm' });
    expect(texto).toContain(passo);
    expect(texto).toMatch(/1 step\(s\) may be skipped.*complexity.*impact/);
  });
});
