// SPDX-License-Identifier: MIT
// `npm run plugin:eval` (spec plugin-para-agentes, tarefa 4): roda os casos de plugins/sek/evals com `claude plugin eval`, só na
// máquina do dono. Cada execução do eval usa uma pasta de usuário nova, e nela o `npx` baixaria o sek-mcp outra vez e não ficaria
// pronto a tempo. Por isso o plugin é copiado para private/plugin-eval, com o .mcp.json apontando o mesmo pacote, na versão fixada,
// já instalado ali e com cache próprio: o perfil da pessoa não entra na medição.
//   npm run plugin:eval -- [--rede] [--plugin <pasta>] [opções do claude plugin eval]
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { Cache } from '../../mcp/src/cache';
import { createServer } from '../../mcp/src/server';

const ORIGEM = join('plugins', 'sek');
const BASE = resolve('private', 'plugin-eval');
/** Só leitura do kit: `profile` e `feedback` gravariam no cache e mudariam as respostas seguintes. */
const FERRAMENTAS = ['guide_demand', 'read_flow', 'read_note', 'search', 'get_relations'].map((f) => `mcp__plugin_sek_sek-mcp__${f}`);

export interface Pedido {
  rede: boolean;
  plugin: string;
  resto: string[];
}

export function lerArgumentos(argv: readonly string[]): Pedido {
  const pedido: Pedido = { rede: false, plugin: ORIGEM, resto: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--rede') pedido.rede = true;
    else if (argv[i] === '--plugin') {
      const pasta = argv[++i];
      if (!pasta) throw new Error('--plugin pede uma pasta');
      pedido.plugin = pasta;
    } else pedido.resto.push(argv[i]);
  }
  return pedido;
}

/** A versão exata do sek-mcp no .mcp.json do plugin; faixa ou `latest` não serve, porque a medição não se repetiria. */
export function versaoDoServidor(mcpJson: string): string {
  const args = (JSON.parse(mcpJson) as { mcpServers?: Record<string, { args?: string[] }> }).mcpServers?.['sek-mcp']?.args ?? [];
  const versao = args.map((a) => /^sek-mcp@(\d+\.\d+\.\d+)$/.exec(a)?.[1]).find(Boolean);
  if (!versao) throw new Error('.mcp.json do plugin sem sek-mcp@<versão exata>');
  return versao;
}

/** Os padrões vêm antes, para que uma opção de quem chama prevaleça; `--no-publish` impede o envio do relatório ao claude.ai. */
export function comando(pasta: string, p: Pedido): string[] {
  const padrao = ['--judge-model', 'sonnet', '--max-cost-usd', p.rede ? '3' : '20', '-j', '4'];
  const ferramentas = p.rede ? [...FERRAMENTAS, 'WebFetch'] : FERRAMENTAS;
  return [
    'plugin',
    'eval',
    pasta,
    '--tag',
    p.rede ? 'rede' : 'base',
    '--allow-tools',
    ...ferramentas,
    '--allow-real-servers',
    '--trust-plugin',
    '--no-publish',
    ...padrao,
    ...p.resto,
  ];
}

function executar(programa: string, args: string[]): number {
  const r = spawnSync(programa, args, { stdio: 'inherit' });
  if (r.error) throw r.error;
  return r.status ?? 1;
}

/** Baixa o manifest e os fluxos dos dois idiomas antes: execuções paralelas sobre um cache vazio dão erro (DT-41). */
async function aquecer(args: string[]): Promise<void> {
  const cliente = new Client({ name: 'plugin-eval', version: '0.0.0' });
  await cliente.connect(new StdioClientTransport({ command: process.execPath, args }));
  try {
    for (const locale of ['pt-BR', 'en']) {
      const r = await cliente.callTool({ name: 'guide_demand', arguments: { demand: 'feature', locale } });
      if (r.isError) throw new Error(`o sek-mcp não leu o kit em ${locale}`);
    }
  } finally {
    await cliente.close();
  }
}

/**
 * Grava em cada pasta de respostas simuladas o `_tools.json` das ferramentas que ela tem, com a descrição e os parâmetros do código do
 * repositório. Sem ele, o modelo veria a ferramenta sem saber usá-la. Devolve quantas pastas recebeu.
 */
export async function descreverMocks(evals: string): Promise<number> {
  const raiz = mkdtempSync(join(tmpdir(), 'sek-eval-'));
  const cliente = new Client({ name: 'plugin-eval', version: '0.0.0' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  try {
    await Promise.all([createServer(new Cache(raiz), { noStarHint: true }).connect(b), cliente.connect(a)]);
    const { tools } = await cliente.listTools();
    const pastas = readdirSync(evals)
      .map((caso) => join(evals, caso, 'mocks', 'sek-mcp'))
      .filter((pasta) => existsSync(pasta));
    for (const pasta of pastas) {
      const simuladas = new Set(readdirSync(pasta));
      writeFileSync(join(pasta, '_tools.json'), `${JSON.stringify({ tools: tools.filter((t) => simuladas.has(`${t.name}.md`)) }, null, 2)}\n`);
    }
    return pastas.length;
  } finally {
    await cliente.close();
    rmSync(raiz, { recursive: true, force: true });
  }
}

async function preparar(p: Pedido): Promise<string> {
  if (!existsSync(join(p.plugin, '.claude-plugin', 'plugin.json'))) throw new Error(`${p.plugin} não tem .claude-plugin/plugin.json`);
  const versao = versaoDoServidor(readFileSync(join(p.plugin, '.mcp.json'), 'utf8'));
  const servidor = join(BASE, `servidor-${versao}`);
  const entrada = join(servidor, 'node_modules', 'sek-mcp', 'dist', 'index.js');
  if (!existsSync(entrada)) {
    const npm = process.env.npm_execpath;
    if (!npm) throw new Error('rode por npm run plugin:eval');
    mkdirSync(servidor, { recursive: true });
    writeFileSync(join(servidor, 'package.json'), '{"private":true}\n');
    if (executar(process.execPath, [npm, 'install', '--prefix', servidor, '--no-audit', '--no-fund', `sek-mcp@${versao}`]) !== 0)
      throw new Error(`não instalou o sek-mcp@${versao}`);
  }
  const pasta = join(BASE, 'sek');
  rmSync(pasta, { recursive: true, force: true });
  const semResultados = (origem: string) => !/[\\/]evals[\\/]results([\\/]|$)/.test(origem);
  cpSync(p.plugin, pasta, { recursive: true, filter: semResultados });
  cpSync(join(ORIGEM, 'evals'), join(pasta, 'evals'), { recursive: true, filter: semResultados });
  await descreverMocks(join(pasta, 'evals'));
  const args = [entrada, '--no-star-hint', '--cache', join(BASE, `cache-${versao}`)];
  await aquecer(args);
  writeFileSync(join(pasta, '.mcp.json'), `${JSON.stringify({ mcpServers: { 'sek-mcp': { command: process.execPath, args } } }, null, 2)}\n`);
  return pasta;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  try {
    const p = lerArgumentos(process.argv.slice(2));
    const pasta = await preparar(p);
    const saida = join(BASE, 'resultados', new Date().toISOString().replace(/[:.]/g, '-'));
    process.exitCode = executar('claude', [...comando(pasta, p), ...(p.resto.includes('--output-dir') ? [] : ['--output-dir', saida])]);
  } catch (erro) {
    console.error(`plugin:eval: ${(erro as Error).message}`);
    process.exitCode = 1;
  }
}
