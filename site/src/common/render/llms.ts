// SPDX-License-Identifier: MIT
// `llms.txt` at the site root (ADR 0012, spec servidor-mcp task 3): the entry point for a language model. It lists the demand
// flows and the hubs, each with the page, the JSON of the API and the source file at the release tag, and says how to read the
// repository: an `[[id]]` resolves through `index.json`, and the file comes from the `fonte` field. Built from the same SiteIndex
// as the pages; plain text, no HTML. The local MCP server comes first, with the tools and the install commands taken from the code;
// the rest is the path for clients that cannot run it, so source links are raw files a fetch tool can open as they are.
import type { Page } from '@lib/kit';
import { TOOLS } from '../../../../mcp/src/catalog';
import { CLIENTES } from './mcp';
import type { Ctx } from './util';

export type LlmsEntrada = {
  /** Absolute URL of the site, with its base path (`https://host/base`). */
  site: string;
  /** Release tag the build publishes (`vX.Y.Z`); source links point to it. */
  tag: string;
  /** GitHub repository, `owner/name`. */
  repo: string;
  /** Demand pages in the guide order (the flow selector order). */
  demandas: Page[];
  /** True once the MCP package is published (exists and is not private); its section only appears then. */
  mcp: boolean;
};

const comandoDe = (cliente: string): string => {
  const c = CLIENTES.find((x) => x.id === cliente);
  if (!c) throw new Error(`llms.txt: MCP client ${cliente} is not in CLIENTES`);
  return c.codigo;
};

const umaLinha = (s: string): string => s.replace(/\s+/g, ' ').trim();

export function llmsTxt(pt: Ctx, en: Ctx | undefined, e: LlmsEntrada): string {
  const origem = new URL(e.site).origin;
  const abs = (href: string): string => `${origem}${href}`;
  const fonte = (p: Page): string => (p.entity.fonte ? ` · source: https://raw.githubusercontent.com/${e.repo}/${e.tag}/${p.entity.fonte}` : '');
  const descricao = (p: Page): string => {
    const d = typeof p.entity.data.descricao === 'string' ? umaLinha(p.entity.data.descricao) : '';
    return d ? `: ${d}` : '';
  };
  const api = (ctx: Ctx, caminho: string): string => abs(`${ctx.href('').replace(/\/$/, '')}/api/${caminho}`);
  const hubs = pt.index.pages.filter((p) => p.tipo === 'hub').sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  const linhas: string[] = [
    '# Software Engineering Kit',
    '',
    `> ${umaLinha(pt.t('home.lede'))} Content in Brazilian Portuguese (pt-BR, the source) with an English interface (en). Release ${e.tag}.`,
    '',
  ];
  if (e.mcp) {
    linhas.push(
      '## Recommended: local MCP server',
      '',
      'If your client can run a local MCP server, use `sek-mcp` instead of fetching pages: it finds and reads the kit by id, downloads only what the conversation uses and verifies each file. It needs Node.js 22 or newer. If it is not installed, tell the user how to install it:',
      '',
      `- Claude Code: \`${comandoDe('claude-code')}\``,
      `- Clients with an \`mcpServers\` file (Claude Desktop, Cursor, Kiro): \`${JSON.stringify(JSON.parse(comandoDe('cursor')))}\``,
      `- Other clients and examples: ${abs((en ?? pt).href('mcp'))}`,
      '',
      `Tools: ${TOOLS.map((f) => f.name).join(', ')}.`,
      '',
    );
  }
  linhas.push(
    e.mcp ? '## Without the MCP server' : '## How to read the kit',
    '',
    '1. Pick the demand flow or the hub in the lists below.',
    '2. Fetch its `source` link: the raw file, at the release tag. Never read `main`.',
    '3. A flow is a YAML file in Portuguese and can be long. `demandas` and `raias` (the lanes) come first, `decisoes` has the steps and gates, `playbooks` says how to do each step, and `perguntas` (the key questions) is at the end. If your tool cuts long files, read the start and the end first, and say that you read only part of it.',
    '4. In the files, `[[id]]` and `[[id|label]]` are links to other notes, by id. Every page has a stable id.',
    '',
    'For programs, not for a chat context (from hundreds of KB to a few MB each):',
    '',
    `- \`${api(pt, 'index.json')}\` lists every id with type, name, description, page url and \`fonte\`, the source path in the repository: https://raw.githubusercontent.com/${e.repo}/${e.tag}/<fonte>`,
    `- \`${api(pt, 'graph.json')}\` has the relations between ids, and \`api/flows/<id>.json\` has a flow with lanes, steps, key questions, RACI, artifacts and gates.`,
  );
  linhas.push(
    `- \`${api(pt, 'ai/modelos.json')}\` compares AI models: price, context, measured latency and benchmarks, with the independent results marked apart from vendor claims. The page is ${abs(pt.href('ai/models/compare'))}. null means not verified.`,
  );
  if (en) linhas.push(`- English: \`${api(en, 'index.json')}\` (same ids; notes without translation keep the pt-BR text and say \`fallback: true\`).`);
  linhas.push('- The contract of every JSON file is in `docs/arquitetura/api.md` and `schema/api/` of the repository.');
  linhas.push('', '## Demand flows', '');
  for (const p of e.demandas) linhas.push(`- [${p.nome}](${abs(pt.href(p.route))})${descricao(p)}${fonte(p)}`);
  linhas.push('', '## Hubs', '');
  for (const p of hubs) linhas.push(`- [${p.nome}](${abs(pt.href(p.route))})${descricao(p)}${fonte(p)}`);
  linhas.push('', '## Optional', '', `- [Repository](https://github.com/${e.repo}): content is CC BY 4.0, code is MIT.`, '');
  return linhas.join('\n');
}
