// SPDX-License-Identifier: MIT
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TOOLS } from '../../../mcp/src/catalog';
import { type Check, fail, na, ok } from '../types';

const PLUGIN = join('plugins', 'sek');
/** Partes que o plugin não tem (R4 da spec plugin-para-agentes) ou que os diretórios das plataformas recusam. */
const PROIBIDAS = ['hooks', 'agents', 'commands'];
const FORNECEDORES = /\b(claude|anthropic|openai|chatgpt|codex|copilot|cursor|gemini|antigravity)\b/i;

const numeros = (v: string): number[] => v.split('.').map(Number);
const maior = (a: string, b: string): boolean => {
  const [x, y] = [numeros(a), numeros(b)];
  const i = x.findIndex((n, k) => n !== y[k]);
  return i >= 0 && x[i] > y[i];
};

/** Problemas do plugin em `root`; lista vazia quando está tudo certo. */
export function problemasDoPlugin(root: string): string[] {
  const base = join(root, PLUGIN);
  const ler = (...partes: string[]) => readFileSync(join(base, ...partes), 'utf8');
  const problemas: string[] = [];

  const manifesto = JSON.parse(ler('.claude-plugin', 'plugin.json')) as Record<string, unknown>;
  for (const p of PROIBIDAS) if (p in manifesto || existsSync(join(base, p))) problemas.push(`o plugin não pode ter ${p}`);

  const kit = (JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { version: string }).version;
  const servidores = (JSON.parse(ler('.mcp.json')) as { mcpServers: Record<string, { args?: string[] }> }).mcpServers;
  const versao = servidores['sek-mcp']?.args?.map((a) => /^sek-mcp@(\d+\.\d+\.\d+)$/.exec(a)?.[1]).find(Boolean);
  if (!versao) problemas.push('.mcp.json: o sek-mcp precisa de versão exata (sek-mcp@X.Y.Z)');
  else if (maior(versao, kit)) problemas.push(`.mcp.json: sek-mcp@${versao} é maior que a versão do kit (${kit})`);
  else
    for (const [, citada] of ler('README.md').matchAll(/sek-mcp@(\d+\.\d+\.\d+)/g))
      if (citada !== versao) problemas.push(`README.md: cita sek-mcp@${citada}, mas o .mcp.json usa ${versao}`);

  const nomes = new Set(TOOLS.map((t) => t.name));
  const semMcp = new Set<string>();
  for (const skill of readdirSync(join(base, 'skills'))) {
    const texto = ler('skills', skill, 'SKILL.md');
    const onde = `skills/${skill}/SKILL.md`;
    if (!new RegExp(`^---\\r?\\nname: ${skill}\\r?\\n`).test(texto)) problemas.push(`${onde}: o name precisa ser ${skill}`);
    if (/^allowed-tools:/m.test(texto)) problemas.push(`${onde}: não pode pré-aprovar ferramenta (allowed-tools)`);
    const fornecedor = FORNECEDORES.exec(texto)?.[0];
    if (fornecedor) problemas.push(`${onde}: cita ${fornecedor}; o texto é neutro de fornecedor`);
    // Nome de ferramenta do sek-mcp: palavras com sublinhado, em crase, fora dos valores de demanda (que não são verbos em inglês).
    for (const [, nome] of texto.matchAll(/`((?:read|get|guide|list|search)_[a-z_]+)`/g))
      if (!nomes.has(nome)) problemas.push(`${onde}: ${nome} não é ferramenta do sek-mcp`);
    semMcp.add(ler('skills', skill, 'references', 'without-mcp.md'));
  }
  if (semMcp.size > 1) problemas.push('as cópias de references/without-mcp.md são diferentes entre as skills');
  return problemas;
}

export const plugin: Check = {
  name: 'plugin',
  description: 'plugins/sek: exact sek-mcp version, no hooks/agents/commands, vendor-neutral skills that cite real tools',
  run(ctx) {
    if (!existsSync(join(ctx.root, PLUGIN, '.claude-plugin', 'plugin.json'))) return na(`${PLUGIN} does not exist`);
    const problemas = problemasDoPlugin(ctx.root);
    return problemas.length ? fail(problemas) : ok(`${readdirSync(join(ctx.root, PLUGIN, 'skills')).length} skills`);
  },
};
