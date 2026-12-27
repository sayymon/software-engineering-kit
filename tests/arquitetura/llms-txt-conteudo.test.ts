// SPDX-License-Identifier: MIT
// Conteúdo do llms.txt (spec plugin-para-agentes, tarefa 13): o MCP local vem primeiro, com ferramentas e comando tirados do
// código, e quem não pode rodá-lo recebe o caminho pelos arquivos brutos na tag da release.
import type { Page } from '@lib/kit';
import { describe, expect, it } from 'vitest';
import { TOOLS } from '../../mcp/src/catalog';
import { llmsTxt } from '../../site/src/common/render/llms';
import type { Ctx } from '../../site/src/common/render/util';

const ctx = (locale: string) =>
  ({
    href: (rota: string) => `/kit/${locale}/${rota ? `${rota}/` : ''}`,
    t: () => 'Resumo.',
    index: { pages: [] },
  }) as unknown as Ctx;

const bug = {
  id: 'bug',
  nome: 'Bug',
  route: 'flows/bug',
  entity: { fonte: 'content/guide/demandas/bug.yaml', data: { descricao: 'Um defeito.' } },
} as unknown as Page;

const gerar = (mcp: boolean, en: Ctx | undefined = ctx('en')) =>
  llmsTxt(ctx('pt-BR'), en, { site: 'https://exemplo.dev/kit', tag: 'v1.2.3', repo: 'dono/kit', demandas: [bug], mcp });

describe('llms.txt', () => {
  it('recomenda o MCP local antes da leitura pela web, com todas as ferramentas do pacote', () => {
    const texto = gerar(true);
    expect(texto.indexOf('## Recommended: local MCP server')).toBeGreaterThan(0);
    expect(texto.indexOf('## Recommended: local MCP server')).toBeLessThan(texto.indexOf('## Without the MCP server'));
    expect(texto).toContain('`claude mcp add sek-mcp -- npx -y sek-mcp`');
    expect(texto).toContain('`{"mcpServers":{"sek-mcp":{"command":"npx","args":["-y","sek-mcp"]}}}`');
    expect(texto).toContain(`Tools: ${TOOLS.map((f) => f.name).join(', ')}.`);
    expect(texto).toContain('https://exemplo.dev/kit/en/mcp/');
  });

  it('sem o inglês no build, a página do MCP é a em português', () => {
    const texto = llmsTxt(ctx('pt-BR'), undefined, { site: 'https://exemplo.dev/kit', tag: 'v1.2.3', repo: 'dono/kit', demandas: [bug], mcp: true });
    expect(texto).toContain('https://exemplo.dev/kit/pt-BR/mcp/');
    expect(texto).not.toContain('/en/');
  });

  it('com o pacote privado, não cita o MCP', () => {
    const texto = gerar(false);
    expect(texto).not.toMatch(/mcp/i);
    expect(texto).toContain('## How to read the kit');
  });

  it('cada fluxo aponta o arquivo bruto na tag da release', () => {
    expect(gerar(true)).toContain(
      '- [Bug](https://exemplo.dev/kit/pt-BR/flows/bug/): Um defeito. · source: https://raw.githubusercontent.com/dono/kit/v1.2.3/content/guide/demandas/bug.yaml',
    );
  });
});
