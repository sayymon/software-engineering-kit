// SPDX-License-Identifier: MIT
// Forma dos casos de eval do plugin sek (spec plugin-para-agentes, tarefa 4). O eval chama um modelo e roda só na máquina do
// dono; aqui se confere, sem modelo, que cada caso mede o acionamento e o resultado, nos dois idiomas, e que os mocks citam
// ferramentas que o sek-mcp tem.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import YAML from 'yaml';
import { TOOLS } from '../../mcp/src/catalog';

const RAIZ = 'plugins/sek/evals';
const SKILLS = ['clarify-demand', 'run-demand'];

type Frente = Record<string, unknown>;
type Arquivo = { nome: string; frente: Frente; corpo: string };

function ler(arquivo: string): Arquivo {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(readFileSync(arquivo, 'utf8'));
  if (!m) throw new Error(`${arquivo} sem frontmatter`);
  return { nome: arquivo, frente: YAML.parse(m[1]) as Frente, corpo: m[2].trim() };
}

const casos = readdirSync(RAIZ, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== 'results')
  .map((d) => {
    const pasta = join(RAIZ, d.name);
    const mocks = join(pasta, 'mocks', 'sek-mcp');
    return {
      nome: d.name,
      grupo: d.name.split('-')[0],
      pedido: ler(join(pasta, 'prompt.md')),
      graders: readdirSync(join(pasta, 'graders')).map((g) => ler(join(pasta, 'graders', g))),
      mocks: existsSync(mocks) ? readdirSync(mocks) : [],
    };
  });
const tags = (c: (typeof casos)[number]) => c.pedido.frente.tags as string[];
const deSkill = (g: Arquivo) => g.frente.type === 'tool_used' && g.frente.tool === 'Skill';
const aciona = (g: Arquivo, skill: string) => new RegExp(g.frente.input_match as string).test(JSON.stringify({ skill }));

describe('casos de eval do plugin sek', () => {
  it.each(casos.map((c) => [c.nome, c] as const))('%s tem pedido, idioma, grupo de rede e um grader do resultado', (nome, c) => {
    expect(c.pedido.corpo).not.toBe('');
    expect(c.pedido.frente.allowed_tools).toContain('Skill');
    expect(tags(c).filter((t) => t === 'pt' || t === 'en')).toEqual([nome.slice(-2)]);
    expect(tags(c).filter((t) => t === 'base' || t === 'rede')).toHaveLength(1);
    expect(c.graders.some((g) => g.frente.type === 'llm')).toBe(true);
    for (const g of c.graders) {
      if (g.frente.type === 'llm') expect(g.corpo, g.nome).toMatch(/PASS if [\s\S]*FAIL if /);
      if (g.frente.type === 'regex') expect(() => new RegExp(g.frente.pattern as string, (g.frente.flags as string) ?? ''), g.nome).not.toThrow();
    }
  });

  it('o pedido não cita o nome da skill, senão o acionamento não mede nada', () => {
    for (const c of casos) for (const s of SKILLS) expect(c.pedido.corpo, c.nome).not.toContain(s);
  });

  it('cada skill tem casos que a acionam, em pt-BR e em inglês', () => {
    for (const [grupo, skill] of [
      ['clarify', 'clarify-demand'],
      ['run', 'run-demand'],
    ]) {
      const dela = casos.filter((c) => c.grupo === grupo && c.graders.some((g) => deSkill(g) && aciona(g, `sek:${skill}`)));
      expect(new Set(dela.map((c) => c.nome.slice(-2))), skill).toEqual(new Set(['pt', 'en']));
      expect(dela.length, skill).toBeGreaterThanOrEqual(4);
    }
  });

  it('os casos "nenhuma" falham com qualquer das duas skills, e contam nas duas rodadas', () => {
    const nenhuma = casos.filter((c) => c.grupo === 'nenhuma');
    expect(nenhuma.length).toBeGreaterThanOrEqual(4);
    for (const c of nenhuma) {
      const g = c.graders.find(deSkill) as Arquivo;
      expect(g.frente, c.nome).toMatchObject({ min: 0, max: 0, arm: 'both' });
      for (const s of SKILLS) expect(aciona(g, `sek:${s}`) && aciona(g, s), `${c.nome} ${s}`).toBe(true);
    }
  });

  it('os mocks respondem por ferramentas que o sek-mcp registra', () => {
    const nomes = TOOLS.map((t) => `${t.name}.md`);
    for (const c of casos) for (const m of c.mocks) expect(nomes, c.nome).toContain(m);
  });
});
