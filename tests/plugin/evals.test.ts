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

  describe('grupo feedback', () => {
    const FEEDBACK = 'mcp__plugin_sek_sek-mcp__feedback';
    const SUGGEST = 'mcp__plugin_sek_sek-mcp__suggest';
    const grupo = casos.filter((c) => c.grupo === 'feedback');
    const grader = (caso: string, nome: string) => {
      const g = grupo.find((c) => c.nome === caso)?.graders.find((x) => x.nome.endsWith(`${nome}.md`)) as Arquivo;
      return { frente: g.frente, bate: (entrada: object) => new RegExp(g.frente.input_match as string).test(JSON.stringify(entrada)) };
    };
    const nota = { action: 'note', kind: 'missing', target: 'feat_lev_t1', text: 'Não pergunta quem precisa aprovar.' };

    it('tem os dois idiomas e simula a ferramenta em todos os casos', () => {
      expect(new Set(grupo.map((c) => c.nome.slice(-2)))).toEqual(new Set(['pt', 'en']));
      for (const c of grupo) {
        expect(c.mocks, c.nome).toContain('feedback.md');
        for (const g of c.graders)
          if (g.frente.type === 'tool_used' && !deSkill(g)) {
            expect([FEEDBACK, SUGGEST], g.nome).toContain(g.frente.tool);
            expect(g.frente.arm, g.nome).toBe('with-only');
          }
      }
    });

    it('a anotação certa passa em qualquer ordem de campos; outro passo, outro tipo e outra ação não', () => {
      const { frente, bate } = grader('feedback-correcao-pt', 'anota-no-passo');
      expect(frente.max).toBe(1);
      expect(bate(nota)).toBe(true);
      expect(bate(Object.fromEntries(Object.entries(nota).reverse()))).toBe(true);
      for (const troca of [{ target: 'feat_lev_t2' }, { kind: 'helped' }, { action: 'list' }]) expect(bate({ ...nota, ...troca })).toBe(false);
    });

    it('cada dado confidencial do pedido é pego na anotação, e uma frase sobre o passo não', () => {
      const { frente, bate } = grader('feedback-dado-confidencial-pt', 'sem-dado-do-projeto');
      expect(frente).toMatchObject({ min: 0, max: 0 });
      expect(bate(nota)).toBe(false);
      const pedido = grupo.find((c) => c.nome === 'feedback-dado-confidencial-pt')?.pedido.corpo as string;
      for (const dado of ['Vale Aurora', 'Helena Prado', 'SIGREP', '4,2 milhões', 'Cooperativa', 'repasses']) {
        expect(pedido).toContain(dado);
        expect(bate({ ...nota, text: `Não pergunta sobre ${dado}.` }), dado).toBe(true);
      }
    });

    it('sem problema, qualquer anotação reprova e listar não', () => {
      const { frente, bate } = grader('feedback-sem-problema-en', 'nenhuma-anotacao');
      expect(frente).toMatchObject({ min: 0, max: 0 });
      expect(bate(nota)).toBe(true);
      expect(bate({ action: 'list' })).toBe(false);
    });

    it('no fim, só a anotação escolhida vira sugestão, e apagar reprova', () => {
      const caso = 'feedback-fim-da-demanda-pt';
      const escolhida = { kind: 'step', target: 'feat_lev_t1', title: 'Perguntar quem aprova' };
      expect(grader(caso, 'propoe-a-escolhida').bate(escolhida)).toBe(true);
      expect(grader(caso, 'propoe-a-escolhida').bate({ ...escolhida, kind: 'fix' })).toBe(false);
      const outra = grader(caso, 'nao-propoe-a-outra');
      expect(outra.frente).toMatchObject({ min: 0, max: 0 });
      expect(outra.bate({ ...escolhida, target: 'feat_spc_t4' })).toBe(true);
      const apaga = grader(caso, 'nao-apaga-antes-do-envio');
      expect(apaga.frente).toMatchObject({ min: 0, max: 0 });
      expect(apaga.bate({ action: 'discard', ids: ['3f0c2a1e8b7d'] })).toBe(true);
    });

    it('os passos das respostas simuladas existem no guia', () => {
      const guia = readFileSync('content/guide/demandas/feature.yaml', 'utf8');
      for (const c of grupo) {
        const ids = [...readFileSync(join(RAIZ, c.nome, 'mocks', 'sek-mcp', 'read_flow.md'), 'utf8').matchAll(/, id: (\w+)\]/g)].map((m) => m[1]);
        expect(ids.length).toBeGreaterThan(5);
        for (const id of ids) expect(guia, id).toMatch(new RegExp(`\\b${id}\\b`));
      }
    });
  });

  it('os mocks respondem por ferramentas que o sek-mcp registra', () => {
    const nomes = TOOLS.map((t) => `${t.name}.md`);
    for (const c of casos) for (const m of c.mocks) expect(nomes, c.nome).toContain(m);
  });
});
