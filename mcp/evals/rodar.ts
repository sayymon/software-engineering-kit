// SPDX-License-Identifier: MIT
// Eval of the sek-mcp tool descriptions (spec servidor-mcp, task 14): gives the tools of the built server to a Claude
// model, sends each case of casos.json as a user request, records the first tool call and prints the hit rate and the
// misses. Runs only on the owner's machine: outside CI and `npm test`, with the credential of the environment
// (`ant auth login` or ANTHROPIC_API_KEY), which is never printed or written.
//
// npm run mcp:eval [-- --seco] [--modelo <id>] [--esforco low|medium|high|xhigh|max] [--casos id1,id2] [--paralelo n]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { avaliar, type Caso, type Chamada, type Nota, placar } from './avaliar';

const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const SERVIDOR = join(RAIZ, 'mcp', 'dist', 'index.js');

/** A neutral client prompt: the eval measures the tool descriptions, not instructions written for them. */
const SISTEMA = 'You are a helpful assistant. You are connected to the MCP server of the Software Engineering Kit; use its tools when they help with the request.';

/** USD per million tokens of Claude Opus 5.5 (input, output, 5-minute cache write, cache read), read 2026-12-10. */
const PRECO_OPUS_5_5 = { entrada: 4, saida: 20, escritaCache: 5, leituraCache: 0.2 };

type Opcoes = { seco: boolean; modelo: string; esforco: 'low' | 'medium' | 'high' | 'xhigh' | 'max'; casos?: string[]; paralelo: number };

function opcoes(argv: string[]): Opcoes {
  const valor = (nome: string) => {
    const i = argv.indexOf(nome);
    return i >= 0 ? argv[i + 1] : undefined;
  };
  const esforco = (valor('--esforco') ?? 'medium') as Opcoes['esforco'];
  if (!['low', 'medium', 'high', 'xhigh', 'max'].includes(esforco)) throw new Error(`--esforco inválido: ${esforco}`);
  return {
    seco: argv.includes('--seco'),
    modelo: valor('--modelo') ?? 'claude-opus-5-5',
    esforco,
    casos: valor('--casos')?.split(','),
    paralelo: Math.max(1, Number(valor('--paralelo') ?? 4)),
  };
}

/** The tools exactly as the built server lists them, in the shape of the Messages API. */
async function ferramentasDoServidor(): Promise<Anthropic.Beta.BetaTool[]> {
  if (!existsSync(SERVIDOR)) throw new Error('mcp/dist não existe: rode antes `npm run build -w mcp`.');
  const cliente = new Client({ name: 'sek-mcp-eval', version: '1' });
  await cliente.connect(new StdioClientTransport({ command: process.execPath, args: [SERVIDOR, '--no-star-hint'] }));
  try {
    const { tools } = await cliente.listTools();
    return tools.map((t) => {
      const { $schema: _ignorado, ...schema } = t.inputSchema as Record<string, unknown>;
      return { name: t.name, description: t.description ?? '', input_schema: schema as Anthropic.Beta.BetaTool.InputSchema };
    });
  } finally {
    await cliente.close();
  }
}

type Registro = { id: string; pedido: string; esperado: string | null; chamada: Chamada; nota: Nota; motivo: string; fallback: boolean; uso: Anthropic.Beta.BetaUsage };

async function rodarCaso(client: Anthropic, o: Opcoes, ferramentas: Anthropic.Beta.BetaTool[], caso: Caso): Promise<Registro> {
  const resposta = await client.beta.messages.create({
    model: o.modelo,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: o.esforco },
    // Tools and system are the same in every case: cached once, read by the others.
    system: [{ type: 'text', text: SISTEMA, cache_control: { type: 'ephemeral' } }],
    tools: ferramentas,
    messages: [{ role: 'user', content: caso.pedido }],
  });
  const fallback = (resposta.usage.iterations ?? []).some((it) => it.type === 'fallback_message');
  if (resposta.stop_reason === 'refusal') {
    return { id: caso.id, pedido: caso.pedido, esperado: caso.ferramenta, chamada: null, nota: 'errado', motivo: `recusa (${(resposta.stop_details?.type === 'refusal' ? resposta.stop_details.category : null) ?? 'sem categoria'})`, fallback, uso: resposta.usage };
  }
  const uso = resposta.content.find((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === 'tool_use');
  const chamada: Chamada = uso ? { nome: uso.name, args: (uso.input ?? {}) as Record<string, unknown> } : null;
  const { nota, motivo } = avaliar(caso, chamada);
  return { id: caso.id, pedido: caso.pedido, esperado: caso.ferramenta, chamada, nota, motivo, fallback, uso: resposta.usage };
}

async function emParalelo<T, R>(itens: readonly T[], limite: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const saida: R[] = new Array(itens.length);
  let proximo = 0;
  const trabalhador = async () => {
    while (proximo < itens.length) {
      const i = proximo++;
      saida[i] = await fn(itens[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limite, itens.length) }, trabalhador));
  return saida;
}

function custo(modelo: string, uso: { entrada: number; saida: number; escrita: number; leitura: number }): string {
  if (modelo !== 'claude-opus-5-5') return 'custo: só tokens (preço conhecido apenas para claude-opus-5-5)';
  const p = PRECO_OPUS_5_5;
  const usd = (uso.entrada * p.entrada + uso.saida * p.saida + uso.escrita * p.escritaCache + uso.leitura * p.leituraCache) / 1_000_000;
  return `custo estimado: US$ ${usd.toFixed(2)}`;
}

function mensagemDeErro(erro: unknown): string {
  if (erro instanceof Anthropic.AuthenticationError) return 'sem credencial válida: rode `ant auth login` (ou defina ANTHROPIC_API_KEY) e tente de novo.';
  if (erro instanceof Anthropic.PermissionDeniedError) return 'a credencial não tem acesso a este modelo.';
  if (erro instanceof Anthropic.NotFoundError) return 'modelo não encontrado: confira --modelo.';
  if (erro instanceof Anthropic.RateLimitError) return 'limite de requisições da API: rode de novo com --paralelo 1.';
  if (erro instanceof Anthropic.APIError) return `erro da API (${erro.status}): ${erro.message}`;
  // Before any request: the SDK found no credential in the environment.
  if (erro instanceof Anthropic.AnthropicError) return `${erro.message}\nSem credencial: rode \`ant auth login\` (ou defina ANTHROPIC_API_KEY) e tente de novo.`;
  return erro instanceof Error ? erro.message : String(erro);
}

async function main(): Promise<void> {
  const o = opcoes(process.argv.slice(2));
  const todos = (JSON.parse(readFileSync(join(RAIZ, 'mcp', 'evals', 'casos.json'), 'utf8')) as { casos: Caso[] }).casos;
  const casos = o.casos ? todos.filter((c) => o.casos?.includes(c.id)) : todos;
  if (casos.length === 0) throw new Error('nenhum caso com esses ids.');
  const ferramentas = await ferramentasDoServidor();
  const client = new Anthropic();

  if (o.seco) {
    // Token counting is free: shows the size of each request before spending anything.
    const contagem = await client.messages.countTokens({
      model: o.modelo,
      system: SISTEMA,
      tools: ferramentas as Anthropic.Tool[],
      messages: [{ role: 'user', content: casos[0].pedido }],
    });
    console.log(`${casos.length} casos, ${ferramentas.length} ferramentas, modelo ${o.modelo}, esforço ${o.esforco}`);
    console.log(`entrada por caso: cerca de ${contagem.input_tokens} tokens (a maior parte vai para o cache depois do primeiro caso)`);
    return;
  }

  console.log(`Rodando ${casos.length} casos em ${o.modelo} (esforço ${o.esforco}, ${o.paralelo} em paralelo)...`);
  const registros = await emParalelo(casos, o.paralelo, (c) => rodarCaso(client, o, ferramentas, c));
  for (const r of registros) {
    const marca = r.nota === 'certo' ? 'ok ' : r.nota === 'aceitavel' ? '~  ' : 'X  ';
    console.log(`${marca} ${r.id.padEnd(24)} ${r.motivo}${r.fallback ? ' [respondido pelo modelo de fallback]' : ''}`);
  }
  const p = placar(registros.map((r) => r.nota));
  const soma = registros.reduce(
    (a, r) => ({
      entrada: a.entrada + r.uso.input_tokens,
      saida: a.saida + r.uso.output_tokens,
      escrita: a.escrita + (r.uso.cache_creation_input_tokens ?? 0),
      leitura: a.leitura + (r.uso.cache_read_input_tokens ?? 0),
    }),
    { entrada: 0, saida: 0, escrita: 0, leitura: 0 },
  );
  console.log(`\nAcerto exato: ${p.certos}/${p.total} (${p.taxa}%). Com as aceitas: ${p.certos + p.aceitaveis}/${p.total} (${p.taxaComAceitas}%).`);
  console.log(`Tokens: entrada ${soma.entrada}, saída ${soma.saida}, cache escrito ${soma.escrita}, cache lido ${soma.leitura}. ${custo(o.modelo, soma)}`);
  const fallbacks = registros.filter((r) => r.fallback).length;
  if (fallbacks > 0) console.log(`${fallbacks} caso(s) respondidos pelo modelo de fallback: o placar mistura modelos.`);

  const pasta = join(RAIZ, 'private', 'evals-mcp');
  mkdirSync(pasta, { recursive: true });
  const arquivo = join(pasta, `${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  writeFileSync(arquivo, `${JSON.stringify({ modelo: o.modelo, esforco: o.esforco, placar: p, tokens: soma, registros }, null, 2)}\n`);
  console.log(`Resultado completo em ${arquivo.replace(RAIZ, '')}`);
}

main().catch((erro: unknown) => {
  console.error(`sek-mcp eval: ${mensagemDeErro(erro)}`);
  process.exit(1);
});
