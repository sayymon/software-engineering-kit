// SPDX-License-Identifier: MIT
// Ferramenta feedback do sek-mcp (spec simulador-de-demandas, R10) pelo protocolo, contra o GitHub falso: anota no passo certo
// com data e versão, recusa id que não existe e dado do projeto, agrupa por passo, apaga só o pedido e não perde anotação com
// arquivo corrompido nem com duas sessões. Também o caminho até a issue de um passo, pela suggest.
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { Cache } from '../../mcp/src/cache';
import { cleanText, FeedbackStore, MAX_NOTES, TEXT_LIMIT } from '../../mcp/src/feedback';
import { createServer } from '../../mcp/src/server';
import { dataOf } from '../../mcp/src/tools/result';
import { GithubFalso } from './github-falso';

const FEATURE = {
  id: 'feature',
  nome: 'Feature',
  raias: [{ id: 'feat_lev', nome: 'Levantamento' }],
  decisoes: [
    { id: 'feat_lev_t1', raia: 'feat_lev', tipo: 'tarefa', rotulo: 'Levantar requisitos', proximo: [] },
    { id: 'feat_lev_t2', raia: 'feat_lev', tipo: 'tarefa', rotulo: 'Priorizar', proximo: [] },
  ],
};
const COMUM = {
  id: 'comum',
  biblioteca: true,
  raias: [{ id: 'com_lib', nome: 'Liberação' }],
  decisoes: [{ id: 'com_lib_t1', raia: 'com_lib', tipo: 'tarefa', rotulo: 'Planejar a liberação', proximo: [] }],
};

let raiz: string;
let github: GithubFalso;
let cliente: Client;
const pasta = () => join(raiz, 'feedback');

async function chamar(name: string, args: Record<string, unknown>) {
  const r = await cliente.callTool({ name, arguments: args });
  return { erro: r.isError === true, texto: (r.content as { text: string }[])[0].text, dados: dataOf(r) as Record<string, unknown> };
}
const anotar = (args: Record<string, unknown> = {}) =>
  chamar('feedback', { action: 'note', kind: 'missing', target: 'feat_lev_t1', text: 'Não pergunta o horário do sistema externo.', locale: 'pt-BR', ...args });
const idDe = (r: { dados: Record<string, unknown> }) => (r.dados.note as { id: string }).id;

beforeAll(async () => {
  raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-'));
  github = new GithubFalso([
    {
      tag: 'v1.0.0',
      notas: [],
      itens: [
        { id: 'cqrs', type: 'padrao', name: 'CQRS', url: '/fundamentals/patterns/cqrs/' },
        { id: 'feature', type: 'demanda', name: 'Feature', url: '/flows/feature/' },
      ],
      fluxos: { feature: FEATURE, comum: COMUM },
    },
  ]);
  const servidor = createServer(new Cache(raiz), { noStarHint: true }, await github.iniciar());
  const [a, b] = InMemoryTransport.createLinkedPair();
  cliente = new Client({ name: 'teste', version: '0.0.0' });
  await Promise.all([servidor.connect(b), cliente.connect(a)]);
});
beforeEach(() => rmSync(pasta(), { recursive: true, force: true }));
afterAll(async () => {
  await cliente.close();
  await github.parar();
  rmSync(raiz, { recursive: true, force: true });
});

describe('note', () => {
  it('grava um arquivo por anotação, com o passo, a demanda dele, a data e a versão do kit', async () => {
    const r = await anotar();
    expect(r.erro, r.texto).toBe(false);
    expect(r.texto).toContain('[missing] step Levantar requisitos');
    const arquivos = readdirSync(pasta());
    expect(arquivos).toEqual([`${idDe(r)}.json`]);
    const nota = JSON.parse(readFileSync(join(pasta(), arquivos[0]), 'utf8'));
    expect(nota).toMatchObject({ kind: 'missing', target: 'feat_lev_t1', targetType: 'step', demand: 'feature', version: 'v1.0.0' });
    expect(nota.date).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it.each([
    ['uma raia', { target: 'feat_lev' }, { targetType: 'lane', demand: 'feature' }],
    ['a demanda inteira', { target: 'feature' }, { targetType: 'demand', demand: 'feature' }],
    ['uma nota', { target: 'cqrs' }, { targetType: 'padrao' }],
    ['um passo comum, com a demanda em andamento', { target: 'com_lib_t1', demand: 'feature' }, { targetType: 'step', demand: 'feature' }],
  ])('aceita %s como alvo', async (_nome, args, esperado) => {
    const r = await anotar(args);
    expect(r.erro, r.texto).toBe(false);
    expect(r.dados.note).toMatchObject(esperado);
  });

  it('passo comum sem demanda fica sem demanda, e a biblioteca não vale como demanda', async () => {
    expect((await anotar({ target: 'com_lib_t1' })).dados.note).toMatchObject({ target: 'com_lib_t1', demand: undefined });
    expect((await anotar({ demand: 'comum' })).texto).toContain('no demand with id comum');
  });

  it.each([
    ['id que não existe', { target: 'feat_lev_t99' }, 'no step, lane, note or tool with id feat_lev_t99'],
    ['nome herdado de objeto', { target: 'constructor' }, 'no step, lane, note or tool'],
    ['falta de tipo', { kind: undefined }, 'note needs kind, target and text'],
    ['texto só com espaços', { text: '   ' }, 'text is empty'],
  ])('recusa %s e não grava nada', async (_nome, args, mensagem) => {
    const r = await anotar(args);
    expect(r.erro).toBe(true);
    expect(r.texto).toContain(mensagem);
    expect(existsSync(pasta())).toBe(false);
  });

  it('recusa texto acima do limite', async () => {
    expect((await anotar({ text: 'x'.repeat(TEXT_LIMIT + 1) })).erro).toBe(true);
  });
});

describe('dado do projeto no texto', () => {
  it.each([
    ['e-mail', 'Falar com maria@example.com sobre o passo'],
    ['endereço web', 'O passo não cobre https://interno.example/painel'],
    ['endereço sem protocolo', 'O passo não cobre www.cliente.example'],
    ['caminho do Windows', 'O passo quebrou em C:\\projetos\\app'],
    ['caminho do Unix', 'O passo quebrou em /srv/app/config'],
    ['caminho relativo', 'O passo quebrou em src/pagamentos/pix.ts'],
    ['chave com prefixo', `O passo não fala de ${'gh'}${'p_'}${'a1'.repeat(10)}`],
    ['sequência longa', `O passo não fala de ${'a1b2'.repeat(9)}`],
  ])('recusa %s', async (_nome, text) => {
    const r = await anotar({ text });
    expect(r.erro).toBe(true);
    expect(r.texto).toContain('without data of the project');
    // O erro não repete o dado recusado.
    expect(r.texto).not.toContain(text.split(' ').at(-1));
    expect(existsSync(pasta())).toBe(false);
  });

  it.each([
    'O passo pede PRD e/ou protótipo, e não diz quando cada um basta.',
    'Faltou perguntar sobre TCP/IP, CI/CD e limites de 24/7 do sistema externo.',
    'O passo feat_lev_t1 repete a pergunta pq_feat_lev_t1_5 sem dizer por quê.',
  ])('aceita frase comum: %s', (texto) => {
    expect(cleanText(texto)).toBe(texto);
  });

  it('junta as linhas numa só', () => {
    expect(cleanText('Uma linha\n\n  e outra ')).toBe('Uma linha e outra');
  });
});

describe('list e discard', () => {
  it('sem anotação, diz que não há', async () => {
    expect((await chamar('feedback', { action: 'list' })).texto).toBe('No feedback note found on this machine.');
  });

  it('agrupa por demanda e passo, filtra e ensina o caminho até a issue', async () => {
    await anotar();
    await anotar({ kind: 'helped', text: 'A lista de perguntas ajudou.' });
    await anotar({ kind: 'extra', target: 'cqrs', text: 'Não era preciso aqui.' });
    const { texto, dados } = await chamar('feedback', { action: 'list' });
    expect(dados.notes).toHaveLength(3);
    expect(texto.match(/Levantar requisitos \(id: feat_lev_t1, step\)/g)).toHaveLength(1);
    expect(texto).toContain('## Demand feature');
    expect(texto).toContain('## No demand\n- CQRS (id: cqrs, padrao)');
    expect(texto).toContain('call suggest once');
    expect((await chamar('feedback', { action: 'list', kind: 'helped' })).dados.notes).toHaveLength(1);
    expect((await chamar('feedback', { action: 'list', demand: 'feature' })).dados.notes).toHaveLength(2);
  });

  it('apaga só as pedidas e diz quais não achou', async () => {
    const [a, b] = [idDe(await anotar()), idDe(await anotar())];
    const r = await chamar('feedback', { action: 'discard', ids: [a, a, '000000000000'] });
    expect(r.texto).toBe('1 note(s) deleted. Not found: 000000000000.');
    expect(readdirSync(pasta())).toEqual([`${b}.json`]);
    expect((await chamar('feedback', { action: 'discard' })).erro).toBe(true);
    expect((await chamar('feedback', { action: 'discard', ids: ['../profile'] })).erro).toBe(true);
  });

  it('arquivo corrompido é contado, não some e não esconde os outros', async () => {
    await anotar();
    writeFileSync(join(pasta(), 'abcdefabcdef.json'), '{');
    const r = await chamar('feedback', { action: 'list' });
    expect(r.dados.notes).toHaveLength(1);
    expect(r.texto).toContain('1 file(s) of the feedback folder could not be read');
    expect(existsSync(join(pasta(), 'abcdefabcdef.json'))).toBe(true);
  });

  it('duas sessões no mesmo cache somam as anotações', () => {
    const nota = { kind: 'helped', target: 'x', targetType: 'step', targetName: 'X', text: 'Bom.', date: '2026-12-30T00:00:00Z', version: 'v1.0.0' } as const;
    const [a, b] = [new FeedbackStore(new Cache(raiz)), new FeedbackStore(new Cache(raiz))];
    a.add(nota);
    b.add(nota);
    a.add(nota);
    expect(b.list().notes).toHaveLength(3);
  });

  it('no teto, recusa a nova em vez de apagar uma antiga', () => {
    const store = new FeedbackStore(new Cache(raiz));
    const nota = { kind: 'helped', target: 'x', targetType: 'step', targetName: 'X', text: 'Bom.', date: '2026-12-30T00:00:00Z', version: 'v1.0.0' } as const;
    store.add(nota);
    for (let i = 1; i < MAX_NOTES; i++) writeFileSync(join(pasta(), `${i.toString(16).padStart(12, '0')}.json`), '{}');
    expect(() => store.add(nota)).toThrow('discard the old ones first');
    expect(readdirSync(pasta())).toHaveLength(MAX_NOTES);
  });

  it('limpar o perfil não apaga as anotações, e avisa', async () => {
    await anotar();
    expect((await chamar('profile', { action: 'clear' })).texto).toContain('Feedback notes, if any, stay');
    expect(readdirSync(pasta())).toHaveLength(1);
  });
});

describe('da anotação à issue', () => {
  it('suggest com kind step aceita o passo, sem procurar notas parecidas, e leva a versão do kit', async () => {
    const r = await chamar('suggest', {
      kind: 'step',
      title: 'Perguntar o horário do sistema externo',
      description: 'Não pergunta o horário do sistema externo.',
      target: 'feat_lev_t1',
      locale: 'pt-BR',
    });
    expect(r.texto).toContain('Target: Levantar requisitos (id: feat_lev_t1) https://exemplo.dev/kit/pt-BR/flows/feature/');
    expect(r.texto).not.toMatch(/similar item/i);
    const p = new URL(r.dados.issueUrl as string).searchParams;
    expect([p.get('kind'), p.get('target')]).toEqual(['Flow step / Passo de fluxo', 'feat_lev_t1']);
    expect(p.get('proposal')).toContain('Versão do kit: v1.0.0');
  });

  it('suggest com kind step pede o alvo e recusa o que não existe', async () => {
    const base = { kind: 'step', title: 'Um passo', description: 'Um texto qualquer aqui.' };
    expect((await chamar('suggest', base)).texto).toContain('kind step needs target');
    expect((await chamar('suggest', { ...base, target: 'feat_x' })).texto).toContain('or read_flow for a step');
  });
});
