// SPDX-License-Identifier: MIT
// suggest e convite de estrela do sek-mcp (spec servidor-mcp, tarefa 8). O rascunho de ferramenta passa pelo schema Zod
// real do kit e pelo check de estilo; o de técnica pelo schema da técnica do guia; o link de issue usa só opções que existem
// no template e fica abaixo de 8 KB; o convite respeita mínimo de chamadas, espaçamento, teto e --no-star-hint.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { Ferramenta } from '@lib/catalog/schema/tools';
import { Tecnica } from '@lib/flows/schema/conceituais';
import { Cache } from '../../mcp/src/cache';
import { createServer } from '../../mcp/src/server';
import { dataOf } from '../../mcp/src/tools/result';
import { STAR_HINT_TEXT, StarHint } from '../../mcp/src/star-hint';
import { ISSUE_LIMIT, KIND_OPTION, type SuggestInput, idFrom, issueLink, kitStyle, techniqueDraft, toolDraft } from '../../mcp/src/suggest';
import { estilo } from '../../tools/validate/checks/estilo';
import { GithubFalso } from './github-falso';

const FERRAMENTA: SuggestInput = {
  kind: 'tool',
  title: 'Ação Rápida — CLI 🚀',
  description: 'CLI que roda checagens — rápido e local 🚀\nSegunda linha com detalhes.',
  sources: [{ url: 'https://exemplo.dev/acao', date: '2026-12-08' }, { url: 'https://exemplo.dev/blog' }],
};

describe('texto no estilo do kit', () => {
  it('troca travessão por vírgula, tira emoji e gera id snake_case sem acento', () => {
    expect(kitStyle('Ação — rápida 🚀 e boa')).toBe('Ação, rápida e boa');
    expect(idFrom('Ação Rápida — CLI 🚀')).toBe('acao_rapida_cli');
  });
});

describe('link de issue', () => {
  it('usa o template, a origem e uma opção que existe no formulário, sem pedir rótulo', () => {
    const template = readFileSync('.github/ISSUE_TEMPLATE/content_suggestion.yml', 'utf8');
    const opcoes = parse(template).body.find((c: { id: string }) => c.id === 'kind').attributes.options;
    for (const opcao of Object.values(KIND_OPTION)) expect(opcoes).toContain(opcao);
    // Só ferramenta e técnica dividem uma opção; as outras têm a sua.
    expect(new Set(Object.values(KIND_OPTION)).size).toBe(Object.keys(KIND_OPTION).length - 1);
    expect(template).toContain('id: origin');
    const { url, truncated } = issueLink({ ...FERRAMENTA, target: 'act' });
    const p = new URL(url).searchParams;
    expect(url.startsWith('https://github.com/sayymon/software-engineering-kit/issues/new?')).toBe(true);
    expect(p.has('labels')).toBe(false);
    expect([p.get('template'), p.get('origin'), p.get('kind'), p.get('target'), truncated]).toEqual([
      'content_suggestion.yml',
      'sek-mcp',
      KIND_OPTION.tool,
      'act',
      false,
    ]);
    expect(p.get('proposal')).toContain('- https://exemplo.dev/acao (accessed 2026-12-08)');
    expect(p.get('proposal')).toContain('- https://exemplo.dev/blog (não verificado: no access date)');
  });

  it('texto grande é cortado com aviso e o link fica abaixo de 8 KB', () => {
    const { url, truncated } = issueLink({ ...FERRAMENTA, description: 'ç'.repeat(6000) });
    expect(truncated).toBe(true);
    expect(url.length).toBeLessThanOrEqual(ISSUE_LIMIT);
    expect(new URL(url).searchParams.get('proposal')).toContain('[cut by sek-mcp');
  });
});

describe('rascunhos', () => {
  it('ferramenta: front matter válido no schema do kit e conteúdo que passa no check de estilo', () => {
    const d = toolDraft(FERRAMENTA, '2026-12-08');
    expect(d.path).toBe('content/pt-BR/tools/catalog/acao_rapida_cli.md');
    const data = parse(d.content.split('---\n')[1]);
    const r = Ferramenta.safeParse(data);
    expect(r.success, JSON.stringify(r.error?.issues)).toBe(true);
    expect(data).toMatchObject({
      nome: 'Ação Rápida, CLI',
      descricao: 'CLI que roda checagens, rápido e local',
      website: 'https://exemplo.dev/acao',
      dataVerificacao: '2026-12-08',
    });
    const raiz = mkdtempSync(join(tmpdir(), 'sek-estilo-'));
    try {
      const arquivo = join(raiz, 'content', d.path.replace(/^content\//, ''));
      mkdirSync(dirname(arquivo), { recursive: true });
      writeFileSync(arquivo, d.content);
      const resultado = estilo.run({ root: raiz, contentRoot: join(raiz, 'content') } as Parameters<typeof estilo.run>[0]);
      expect(resultado).toMatchObject({ status: 'ok' });
    } finally {
      rmSync(raiz, { recursive: true, force: true });
    }
  });

  it('técnica: item da lista de tecnicas.yaml válido no schema da técnica', () => {
    const d = techniqueDraft({ ...FERRAMENTA, kind: 'technique', title: 'Revisão em pares' });
    expect(d.path).toBe('content/guide/catalogos/tecnicas.yaml');
    const [item] = parse(`tecnicas:\n${d.content}`).tecnicas;
    expect(item.id).toBe('tec_revisao_em_pares');
    const r = Tecnica.safeParse({ ...item, tipo: 'tecnica' });
    expect(r.success, JSON.stringify(r.error?.issues)).toBe(true);
  });
});

describe('convite de estrela', () => {
  const ok = { content: [{ type: 'text' as const, text: 'ok' }] };
  let raiz: string;
  beforeAll(() => {
    raiz = mkdtempSync(join(tmpdir(), 'sek-estrela-'));
  });
  afterAll(() => rmSync(raiz, { recursive: true, force: true }));

  it('só depois de 10 chamadas certas, só em resposta útil, a cada 30 dias e no máximo 3 vezes', () => {
    let agora = new Date('2026-12-08T00:00:00Z');
    const star = new StarHint(new Cache(join(raiz, 'a')), false, () => agora);
    const mostrou = (util: boolean) => star.after(ok, util).content.length === 2;
    for (let i = 0; i < 9; i++) expect(mostrou(true)).toBe(false);
    expect(star.after({ ...ok, isError: true }, true).content.length).toBe(1);
    expect(mostrou(false)).toBe(false); // 10ª chamada, mas não útil
    const r = star.after(ok, true);
    expect(dataOf(r)).toEqual({ hint: STAR_HINT_TEXT });
    expect(mostrou(true)).toBe(false); // menos de 30 dias
    agora = new Date('2027-01-08T00:00:00Z');
    expect(mostrou(true)).toBe(true);
    agora = new Date('2027-02-08T00:00:00Z');
    expect(mostrou(true)).toBe(true);
    agora = new Date('2027-06-08T00:00:00Z');
    expect(mostrou(true)).toBe(false); // teto de 3
    expect(new Cache(join(raiz, 'a')).state().starHint).toMatchObject({ shown: 3 });
  });

  it('--no-star-hint nunca mostra nem conta', () => {
    const cache = new Cache(join(raiz, 'b'));
    const star = new StarHint(cache, true);
    for (let i = 0; i < 20; i++) expect(star.after(ok, true).content.length).toBe(1);
    expect(cache.state().starHint.calls).toBe(0);
  });
});

describe('suggest pelo protocolo', () => {
  let github: GithubFalso;
  let cliente: Client;
  let raiz: string;
  beforeAll(async () => {
    raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-'));
    github = new GithubFalso([
      {
        tag: 'v1.0.0',
        notas: [],
        itens: [
          { id: 'act', type: 'ferramenta', name: 'act', url: '/tools/catalog/act/' },
          { id: 'acao_rapida', type: 'ferramenta', name: 'Ação Rápida', url: '/tools/catalog/acao_rapida/' },
        ],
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

  it('mostra o parecido, o link e o rascunho com os passos do PR', async () => {
    const r = await cliente.callTool({ name: 'suggest', arguments: { ...FERRAMENTA, locale: 'pt-BR' } });
    const texto = (r.content as { text: string }[])[0].text;
    expect(texto).toContain('- Ação Rápida (id: acao_rapida, type: ferramenta)');
    expect(texto).toContain('Issue link (the user opens it with their own GitHub account):\nhttps://github.com/sayymon/software-engineering-kit/issues/new?');
    expect(texto).toContain('Draft for content/pt-BR/tools/catalog/acao_rapida_cli.md:');
    expect(texto).toContain('tools/precos/sem-plano.json');
  });

  it('alvo inexistente e fonte sem https não passam', async () => {
    const alvo = await cliente.callTool({ name: 'suggest', arguments: { ...FERRAMENTA, kind: 'fix', target: 'nao_existe' } });
    expect((alvo.content as { text: string }[])[0].text).toBe('The kit has no item with id nao_existe. Use search to find the id, or leave target out.');
    const http = await cliente.callTool({ name: 'suggest', arguments: { ...FERRAMENTA, sources: [{ url: 'http://exemplo.dev' }] } });
    expect(http.isError).toBe(true);
  });
});
