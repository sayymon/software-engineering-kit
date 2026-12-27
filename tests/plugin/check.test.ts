// SPDX-License-Identifier: MIT
// Check `plugin` do validate (spec plugin-para-agentes, tarefa 10): o plugin do repositório passa, e cada regra quebrada falha.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { problemasDoPlugin } from '../../tools/validate/checks/plugin';

let raiz: string | undefined;
afterEach(() => {
  if (raiz) rmSync(raiz, { recursive: true, force: true });
  raiz = undefined;
});

function copia(): string {
  raiz = mkdtempSync(join(tmpdir(), 'kit-plugin-'));
  cpSync('plugins/sek', join(raiz, 'plugins', 'sek'), { recursive: true, filter: (o) => !/[\\/]evals([\\/]|$)/.test(o) });
  cpSync('package.json', join(raiz, 'package.json'));
  return raiz;
}
function trocar(rel: string, de: string, para: string): string[] {
  const r = copia();
  const arquivo = join(r, 'plugins', 'sek', rel);
  const antes = readFileSync(arquivo, 'utf8');
  expect(antes).toContain(de);
  writeFileSync(arquivo, antes.replace(de, para));
  return problemasDoPlugin(r);
}
const SKILL = 'skills/run-demand/SKILL.md';

describe('check do plugin', () => {
  it('o plugin do repositório passa', () => {
    expect(problemasDoPlugin(copia())).toEqual([]);
  });

  it.each([
    ['versão solta', '.mcp.json', /sek-mcp@[\d.]+/, 'sek-mcp@latest', 'versão exata'],
    ['versão que ainda não saiu', '.mcp.json', /sek-mcp@[\d.]+/, 'sek-mcp@999.0.0', 'maior que a versão do kit'],
    ['README com outra versão', 'README.md', /sek-mcp@[\d.]+/, 'sek-mcp@1.0.0', 'mas o .mcp.json usa'],
    ['ferramenta inexistente', SKILL, /`read_note`/, '`read_notes`', 'read_notes não é ferramenta'],
    ['fornecedor no texto', SKILL, /# Run a demand/, '# Run a demand with Claude', 'neutro de fornecedor'],
    ['pré-aprovação', SKILL, /name: run-demand\n/, 'name: run-demand\nallowed-tools: Bash\n', 'allowed-tools'],
    ['cópias diferentes', 'skills/run-demand/references/without-mcp.md', /^#/, '##', 'são diferentes'],
  ])('%s falha', (_nome, rel, de, para, motivo) => {
    const alvo = de.exec(readFileSync(join('plugins/sek', rel), 'utf8'))?.[0] as string;
    const problemas = trocar(rel, alvo, para);
    expect(problemas).toHaveLength(1);
    expect(problemas[0]).toContain(motivo);
  });

  it('pasta de hooks falha', () => {
    const r = copia();
    mkdirSync(join(r, 'plugins', 'sek', 'hooks'));
    expect(problemasDoPlugin(r)).toEqual(['o plugin não pode ter hooks']);
  });
});
