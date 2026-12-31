// SPDX-License-Identifier: MIT
// `npm run plugin:eval` (spec plugin-para-agentes, tarefa 4): argumentos, versão do servidor e o comando montado, sem chamar modelo.
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { comando, descreverMocks, lerArgumentos, versaoDoServidor } from '../../tools/plugin/eval';

const config = (pacote: string) => JSON.stringify({ mcpServers: { 'sek-mcp': { command: 'npx', args: ['-y', pacote] } } });

describe('plugin:eval', () => {
  it('separa as próprias opções das que seguem para o claude plugin eval', () => {
    expect(lerArgumentos(['--rede', '--case', 'run-*', '--plugin', 'x'])).toEqual({ rede: true, plugin: 'x', resto: ['--case', 'run-*'] });
    expect(() => lerArgumentos(['--plugin'])).toThrow('--plugin pede uma pasta');
  });

  it('só aceita versão exata do sek-mcp', () => {
    expect(versaoDoServidor(config('sek-mcp@2.10.0'))).toBe('2.10.0');
    for (const p of ['sek-mcp', 'sek-mcp@latest', 'sek-mcp@^2.10.0', 'outro@2.10.0']) expect(() => versaoDoServidor(config(p)), p).toThrow('versão exata');
  });

  it('nunca publica o relatório, não libera o que grava no cache e só libera a rede com --rede', () => {
    const base = comando('p', lerArgumentos([]));
    const rede = comando('p', lerArgumentos(['--rede']));
    for (const c of [base, rede]) {
      expect(c).toContain('--no-publish');
      expect(c.join(' ')).not.toMatch(/__(profile|feedback)/);
    }
    expect(base).not.toContain('WebFetch');
    expect(rede).toContain('WebFetch');
  });

  it('as ferramentas simuladas levam a descrição e os parâmetros reais, e só elas', async () => {
    const pasta = mkdtempSync(join(tmpdir(), 'kit-evals-'));
    try {
      cpSync('plugins/sek/evals', pasta, { recursive: true });
      expect(await descreverMocks(pasta)).toBeGreaterThanOrEqual(3);
      const { tools } = JSON.parse(readFileSync(join(pasta, 'feedback-correcao-pt', 'mocks', 'sek-mcp', '_tools.json'), 'utf8'));
      expect(tools.map((t: { name: string }) => t.name).sort()).toEqual(['feedback', 'guide_demand', 'read_flow']);
      const feedback = tools.find((t: { name: string }) => t.name === 'feedback');
      expect(feedback.inputSchema.properties.kind.enum).toContain('missing');
      expect(feedback.description).toContain('only on this machine');
    } finally {
      rmSync(pasta, { recursive: true, force: true });
    }
  });

  it('a opção de quem chama vem depois do padrão, para prevalecer', () => {
    const c = comando('p', lerArgumentos(['--max-cost-usd', '1']));
    expect(c.lastIndexOf('--max-cost-usd')).toBeGreaterThan(c.indexOf('--max-cost-usd'));
    expect(c.at(-1)).toBe('1');
  });
});
