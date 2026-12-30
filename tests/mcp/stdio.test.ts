// SPDX-License-Identifier: MIT
// Teste de integração do sek-mcp (spec servidor-mcp, tarefa 15): o servidor roda num processo próprio, como o cliente o
// executa, e um cliente do SDK fala com ele por stdio. Chama todas as ferramentas e os prompts pelos nomes em inglês. O cache
// é preenchido antes pelo GitHub falso (sync all), e o processo não usa a rede: a sync só recebe argumento que é recusado antes.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Cache } from '../../mcp/src/cache';
import { Content } from '../../mcp/src/content';
import { GUIA_MINIMO, GithubFalso } from './github-falso';

const CQRS = {
  id: 'cqrs',
  source: 'content/en/fundamentals/patterns/cqrs.md',
  local: 'fundamentals/patterns/cqrs.md',
  texto: '# CQRS\n\nSeparates reads from writes.\n',
  nome: 'CQRS',
  descricao: 'Separates reads from writes',
};
const FLUXO_BUG = {
  id: 'bug',
  nome: 'Bug',
  objetivo: 'Fix the defect',
  nos: [{ id: 'bug_rep_t1', titulo: 'Reproduce', raia: 'qa', raci: { R: ['qa'], A: [] } }],
  perguntas: { pq_bug_rep_t1_1: { texto: 'Which steps lead to the failure?' } },
};
const RETRO = {
  id: 'rito_retrospectiva',
  name: 'Retrospective',
  level: 'time',
  goal: 'Pick a few improvement actions.',
  cadence: 'End of iteration',
  duration: 'Up to 1 hour',
  facilitator: 'qa',
  support: [],
  consulted: ['dev'],
  informed: [],
  premises: ['Safe space'],
  expected: ['At most three actions'],
  avoid: ['Long list of actions'],
  outputs: [],
  techniques: [],
  questions: ['Did the last action work?'],
  example: '',
};
const TECNICA = {
  id: 'entrevista_tecnica',
  name: 'Technical interview',
  description: 'Fundamentals',
  mode: 'conversa',
  format: 'Questions',
  duration: '45 minutes',
  assesses: ['Fundamentals'],
  prepare: ['Review the basics'],
  examples: ['Explain an index'],
  pitfalls: ['Memorized answers'],
};

const FERRAMENTAS = ['assess', 'feedback', 'get_relations', 'guide_demand', 'profile', 'read_flow', 'read_note', 'roleplay', 'search', 'suggest', 'sync'];
const PROMPTS = ['mock_interview', 'simulate_conversation', 'simulate_rite'];

let raiz: string;
let cliente: Client;
let stderr = '';
/** Erros do transporte: uma linha que não é do protocolo no stdout aparece aqui, porque o cliente a descarta. */
const errosDoProtocolo: string[] = [];

const texto = (r: Awaited<ReturnType<Client['callTool']>>) => (r.content as { text: string }[]).map((c) => c.text).join('\n');

beforeAll(async () => {
  raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-'));
  const github = new GithubFalso([
    {
      tag: 'v1.0.0',
      notas: [CQRS],
      fluxos: { bug: FLUXO_BUG },
      guia: { rites: [RETRO], selectionStages: [TECNICA] },
    },
  ]);
  try {
    await new Content(new Cache(raiz), await github.iniciar()).sync({ all: true });
  } finally {
    await github.parar();
  }
  const transporte = new StdioClientTransport({
    command: process.execPath,
    args: ['--import', 'tsx', 'mcp/src/index.ts', '--cache', raiz, '--no-star-hint'],
    stderr: 'pipe',
  });
  transporte.stderr?.on('data', (d: Buffer) => {
    stderr += d.toString();
  });
  transporte.onerror = (e) => {
    errosDoProtocolo.push(e.message);
  };
  cliente = new Client({ name: 'teste-stdio', version: '0.0.0' });
  await cliente.connect(transporte);
}, 60_000);

afterAll(async () => {
  await cliente?.close();
  rmSync(raiz, { recursive: true, force: true });
});

describe('servidor por stdio', () => {
  it('se apresenta como sek-mcp e lista as ferramentas e os prompts em inglês', async () => {
    expect(cliente.getServerVersion()?.name).toBe('sek-mcp');
    const { tools } = await cliente.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(FERRAMENTAS);
    for (const t of tools) expect(t.description, t.name).toMatch(/^[A-Z][A-Za-z ,'()`-]+/);
    const { prompts } = await cliente.listPrompts();
    expect(prompts.map((p) => p.name).sort()).toEqual(PROMPTS);
  });

  it.each([
    ['search', { query: 'cqrs', locale: 'en' }, 'CQRS'],
    ['read_note', { id: 'cqrs', locale: 'en' }, 'Separates reads from writes.'],
    ['get_relations', { id: 'cqrs', locale: 'en' }, 'cqrs'],
    ['read_flow', { id: 'bug', locale: 'en' }, '# Flow: Bug (id: bug)'],
    ['profile', { action: 'set', role: 'qa', position: 'engenheiro_de_software', level: 'pleno', size: 'media' }, 'qa'],
    ['profile', { action: 'get' }, 'engenheiro_de_software'],
    ['guide_demand', { demand: 'bug', locale: 'en' }, 'Profile used: role qa, size media'],
    ['roleplay', { mode: 'rite', rite: 'rito_retrospectiva', user_role: 'dev', locale: 'en' }, 'Did the last action work?'],
    ['roleplay', { mode: 'interview', locale: 'en' }, 'Explain an index'],
    ['roleplay', { mode: 'conversation', role: 'qa', topic: 'failure steps', demand: 'bug', locale: 'en' }, 'Which steps lead to the failure?'],
    [
      'suggest',
      { kind: 'tool', title: 'New tool', description: 'A useful new tool for the kit.', sources: [] },
      'https://github.com/sayymon/software-engineering-kit/issues/new?',
    ],
    ['feedback', { action: 'note', kind: 'helped', target: 'cqrs', text: 'The note was clear.', locale: 'en' }, 'Noted on this machine: [helped]'],
    ['feedback', { action: 'list' }, 'The note was clear.'],
    ['assess', { action: 'checklist', locale: 'en' }, 'Profile: Engenheiro de software, pleno'],
  ])('%s responde com o conteúdo do cache (%j)', async (name, args, esperado) => {
    const r = await cliente.callTool({ name, arguments: args });
    expect(r.isError, texto(r)).toBeFalsy();
    expect(texto(r)).toContain(esperado);
  });

  it('sync recusa versão fora do formato antes de tocar a rede', async () => {
    const r = await cliente.callTool({ name: 'sync', arguments: { version: '../main' } });
    expect(r.isError).toBe(true);
    expect(texto(r)).toContain('version');
    expect(texto(r)).not.toMatch(/\n\s+at |node_modules/);
  });

  it.each([
    ['simulate_rite', { rite: 'rito_retrospectiva' }],
    ['simulate_conversation', { role: 'qa', topic: 'failure steps' }],
    ['mock_interview', { segment: 'software-saas' }],
  ])('o prompt %s pede ao modelo a ferramenta roleplay', async (name, args) => {
    const { messages } = await cliente.getPrompt({ name, arguments: args });
    expect(messages[0].role).toBe('user');
    expect((messages[0].content as { text: string }).text).toContain('roleplay');
  });

  it('stdout leva só o protocolo e nada foi escrito para pessoas no stderr', () => {
    expect(errosDoProtocolo).toEqual([]);
    expect(stderr).toBe('');
  });
});
