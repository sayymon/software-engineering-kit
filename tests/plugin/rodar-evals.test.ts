// SPDX-License-Identifier: MIT
// `npm run plugin:eval` (spec plugin-para-agentes, tarefa 4): argumentos, versão do servidor e o comando montado, sem chamar modelo.
import { describe, expect, it } from 'vitest';
import { comando, lerArgumentos, versaoDoServidor } from '../../tools/plugin/eval';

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

  it('nunca publica o relatório, não libera o perfil e só libera a rede com --rede', () => {
    const base = comando('p', lerArgumentos([]));
    const rede = comando('p', lerArgumentos(['--rede']));
    for (const c of [base, rede]) {
      expect(c).toContain('--no-publish');
      expect(c.join(' ')).not.toContain('__profile');
    }
    expect(base).not.toContain('WebFetch');
    expect(rede).toContain('WebFetch');
  });

  it('a opção de quem chama vem depois do padrão, para prevalecer', () => {
    const c = comando('p', lerArgumentos(['--max-cost-usd', '1']));
    expect(c.lastIndexOf('--max-cost-usd')).toBeGreaterThan(c.indexOf('--max-cost-usd'));
    expect(c.at(-1)).toBe('1');
  });
});
