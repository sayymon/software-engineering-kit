// SPDX-License-Identifier: MIT
// Ferramentas de leitura do sek-mcp (spec servidor-mcp, tarefa 7) pelo protocolo, contra o GitHub falso: search com ordem por
// nome inteiro, palavra e prefixo, sem acento e por tipo; read_note com [[id]] virando link do site e aviso de texto em
// português no en; read_flow com raias, RACI, técnicas, artefatos pelo nome e perguntas-chave só na raia pedida;
// get_relations nos dois sentidos com limite; e respostas de id inexistente sem erro.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Cache } from '../../mcp/src/cache';
import { createServer } from '../../mcp/src/server';
import { dataOf } from '../../mcp/src/tools/result';
import { GithubFalso } from './github-falso';

const SITE = 'https://exemplo.dev/kit';

const FLUXO = {
  id: 'incidente',
  nome: 'Incidente',
  raias: [
    { id: 'inc_orq', nome: 'Orquestração', responsabilidade: 'Conduzir do alerta ao serviço restaurado', orquestradora: true },
    { id: 'inc_tri', nome: 'Triagem', responsabilidade: 'Confirmar o impacto' },
  ],
  decisoes: [
    { id: 'inc_orq_c1', raia: 'inc_orq', tipo: 'chamada', rotulo: 'Triar o alerta', proximo: [{ para: 'inc_orq_e1', condicao: 'confirmado' }] },
    { id: 'inc_orq_e1', raia: 'inc_orq', tipo: 'fim', rotulo: 'Serviço restaurado', proximo: [] },
    { id: 'inc_tri_t1', raia: 'inc_tri', tipo: 'tarefa', rotulo: 'Triagem inicial', proximo: [] },
  ],
  nos: [
    {
      id: 'inc_tri_t1',
      raci: { R: ['sre'], A: [], C: ['suporte'], I: [] },
      tecnicas: [{ id: 'tec_runbook', nome: 'Runbook', url: '/pt-BR/fundamentals/techniques/tec_runbook/', uso: 'obrigatoria' }],
      saidas: [{ id: 'alerta_triado', tipo: 'artefato', url: '/pt-BR/flows/artefatos/alerta_triado/' }],
    },
  ],
  papeis: [
    { id: 'sre', nome: 'SRE' },
    { id: 'suporte', nome: 'Suporte' },
  ],
  perguntas: {
    pq_inc_tri_t1_1: {
      texto: 'Quem está sendo afetado?',
      respondeCom: [{ id: 'tec_runbook', nome: 'Runbook', url: '/pt-BR/fundamentals/techniques/tec_runbook/' }],
    },
  },
  dados: { alerta_triado: { nome: 'Alerta triado' } },
  ritos: { rito_post_mortem: { nome: 'Post-mortem', url: '/pt-BR/flows/ritos/rito_post_mortem/' } },
};

let raiz: string;
let github: GithubFalso;
let cliente: Client;

async function chamar(name: string, args: Record<string, unknown>) {
  const r = await cliente.callTool({ name, arguments: args });
  return { erro: r.isError === true, texto: (r.content as { text: string }[])[0].text, dados: dataOf(r) as Record<string, unknown> };
}

beforeAll(async () => {
  raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-'));
  github = new GithubFalso([
    {
      tag: 'v1.0.0',
      notas: [
        {
          id: 'cqrs',
          source: 'content/pt-BR/fundamentals/patterns/cqrs.md',
          local: 'fundamentals/patterns/cqrs.md',
          texto: '# CQRS\n\nCombina com [[saga]] e com [[event_sourcing|eventos]]; veja [[nao_existe|algo antigo]].\n',
        },
        { id: 'saga', source: 'content/pt-BR/fundamentals/patterns/saga.md', local: 'fundamentals/patterns/saga.md', texto: '# Saga\n' },
      ],
      itens: [
        { id: 'migracao_de_banco', type: 'categoria', name: 'Migração de banco de dados', url: '/tools/categories/migracao_de_banco/' },
        { id: 'migracao', type: 'demanda', name: 'Migração', description: 'Trocar sistema ou banco', url: '/flows/migracao/' },
        {
          id: 'event_sourcing',
          type: 'padrao',
          name: 'Event Sourcing',
          description: 'Estado como sequência de eventos',
          url: '/fundamentals/patterns/event_sourcing/',
        },
        { id: 'sre', type: 'papel', name: 'SRE', url: '/flows/papeis/sre/' },
        { id: 'administrador_de_sistemas', type: 'cargo', name: 'Administrador de sistemas', url: '/journeys/cargos/administrador_de_sistemas/' },
        { id: 'cka', type: 'certificacao', name: 'CKA', url: '/certifications/cka/' },
      ],
      relacoes: [
        { source: 'cqrs', target: 'saga', kind: 'relacoes' },
        { source: 'administrador_de_sistemas', target: 'sre', kind: 'papeis' },
        { source: 'cka', target: 'sre', kind: 'papeis' },
      ],
      fluxos: { incidente: FLUXO, comum: { id: 'comum' } },
    },
  ]);
  const source = await github.iniciar();
  const servidor = createServer(new Cache(raiz), { noStarHint: false }, source);
  const [a, b] = InMemoryTransport.createLinkedPair();
  cliente = new Client({ name: 'teste', version: '0.0.0' });
  await Promise.all([servidor.connect(b), cliente.connect(a)]);
});

afterAll(async () => {
  await cliente.close();
  await github.parar();
  rmSync(raiz, { recursive: true, force: true });
});

describe('search', () => {
  it('nome inteiro vem antes de palavra, que vem antes de prefixo, e acento não importa', async () => {
    const r = await chamar('search', { query: 'migracao', locale: 'pt-BR' });
    expect((r.dados.items as { id: string }[]).map((i) => i.id)).toEqual(['migracao', 'migracao_de_banco']);
    const prefixo = await chamar('search', { query: 'migr ban', locale: 'pt-BR' });
    expect((prefixo.dados.items as { id: string }[]).map((i) => i.id)).toEqual(['migracao_de_banco']);
  });

  it('acento não importa nem na descrição', async () => {
    const r = await chamar('search', { query: 'sequencia de eventos', locale: 'pt-BR' });
    expect((r.dados.items as { id: string }[]).map((i) => i.id)).toEqual(['event_sourcing']);
  });

  it('filtra por tipo, devolve url absoluta do site e limita', async () => {
    const r = await chamar('search', { query: 'migração', type: 'demanda', locale: 'pt-BR' });
    expect(r.texto).toBe(`- Migração (id: migracao, type: demanda): Trocar sistema ou banco ${SITE}/pt-BR/flows/migracao/`);
    const um = await chamar('search', { query: 'migracao', limit: 1, locale: 'pt-BR' });
    expect((um.dados.items as unknown[]).length).toBe(1);
  });

  it('sem resultado diz que não achou, sem erro', async () => {
    const r = await chamar('search', { query: 'kubernetes' });
    expect(r).toMatchObject({ erro: false, texto: 'No item of the kit matches "kubernetes".' });
  });
});

describe('read_note', () => {
  it('troca [[id]] por link do site, usa o rótulo e deixa só o texto do id desconhecido', async () => {
    const r = await chamar('read_note', { id: 'cqrs', locale: 'pt-BR' });
    expect(r.texto).toContain(
      `Combina com [saga](${SITE}/pt-BR/fundamentals/patterns/saga/) e com [eventos](${SITE}/pt-BR/fundamentals/patterns/event_sourcing/); veja algo antigo.`,
    );
    expect(r.texto).toContain('local copy: fundamentals/patterns/cqrs.md');
    expect(r.texto).not.toContain('(This note has no English version yet');
  });

  it('em en, avisa quando o texto é o original em português', async () => {
    const r = await chamar('read_note', { id: 'cqrs', locale: 'en' });
    expect(r.texto).toContain('(This note has no English version yet; the text below is the Portuguese source.)');
    expect(r.texto).toContain(`[saga](${SITE}/en/fundamentals/patterns/saga/)`);
  });

  it('item sem nota própria devolve nome, descrição e página', async () => {
    const r = await chamar('read_note', { id: 'event_sourcing', locale: 'pt-BR' });
    expect(r.texto).toBe(
      `Event Sourcing (type: padrao) has no note of its own: Estado como sequência de eventos ${SITE}/pt-BR/fundamentals/patterns/event_sourcing/`,
    );
  });

  it('id inexistente orienta a buscar; id fora do padrão é recusado pela validação', async () => {
    expect((await chamar('read_note', { id: 'nao_existe' })).texto).toBe('The kit has no item with id nao_existe. Use search to find the id.');
    expect((await chamar('read_note', { id: '../etc/passwd' })).erro).toBe(true);
  });
});

describe('read_flow', () => {
  it('sem raia: ritos, raias, passos com RACI, técnicas, artefatos pelo nome e próximos, sem perguntas-chave', async () => {
    const r = await chamar('read_flow', { id: 'incidente', locale: 'pt-BR' });
    expect(r.texto).toContain(`Rites: [Post-mortem](${SITE}/pt-BR/flows/ritos/rito_post_mortem/)`);
    expect(r.texto).toContain('## Orquestração (orchestrating lane)');
    expect(r.texto).toContain('- Triar o alerta [chamada, id: inc_orq_c1]\n  - Next: confirmado → Serviço restaurado');
    expect(r.texto).toContain('- Triagem inicial [tarefa, id: inc_tri_t1] (R: SRE; C: Suporte)');
    expect(r.texto).toContain(`  - Techniques: [Runbook](${SITE}/pt-BR/fundamentals/techniques/tec_runbook/) (obrigatoria)`);
    expect(r.texto).toContain(`  - Produces: [Alerta triado](${SITE}/pt-BR/flows/artefatos/alerta_triado/)`);
    expect(r.texto).not.toContain('Key question');
  });

  it('com raia: só ela, com as perguntas-chave', async () => {
    const r = await chamar('read_flow', { id: 'incidente', lane: 'inc_tri', locale: 'pt-BR' });
    expect(r.texto).not.toContain('## Orquestração');
    expect(r.texto).toContain(`  - Key question: Quem está sendo afetado? Answer with: [Runbook](${SITE}/pt-BR/fundamentals/techniques/tec_runbook/).`);
  });

  it('demanda ou raia inexistente lista o que existe; o fluxo comum não é demanda', async () => {
    expect((await chamar('read_flow', { id: 'nada' })).texto).toBe('The kit has no demand flow with id nada. Demands: incidente.');
    expect((await chamar('read_flow', { id: 'comum' })).texto).toBe('The kit has no demand flow with id comum. Demands: incidente.');
    expect((await chamar('read_flow', { id: 'incidente', lane: 'inc_xyz' })).texto).toBe('The flow incidente has no lane inc_xyz.');
  });
});

describe('get_relations', () => {
  it('mostra o que sai e o que chega, com tipo da relação e limite', async () => {
    const r = await chamar('get_relations', { id: 'sre', locale: 'pt-BR', limit: 1 });
    expect(r.texto).toBe(
      '# SRE (id: sre, type: papel)\n\n## Outgoing (0)\n- none\n\n## Incoming (2)\n- papeis: Administrador de sistemas (id: administrador_de_sistemas, type: cargo)\n(1 more; raise limit to see them)',
    );
    expect(r.dados.totals).toEqual({ outgoing: 0, incoming: 2 });
  });
});

describe('descrições', () => {
  it('as quatro ferramentas aparecem com descrição em inglês e locale pt-BR ou en', async () => {
    const { tools } = await cliente.listTools();
    for (const nome of ['search', 'read_note', 'read_flow', 'get_relations']) {
      const t = tools.find((x) => x.name === nome);
      expect(t?.description, nome).toMatch(/^[A-Z][\x20-\x7E]+$/);
      const props = (t?.inputSchema.properties ?? {}) as Record<string, { enum?: string[] }>;
      expect(props.locale?.enum).toEqual(['pt-BR', 'en']);
    }
  });
});
