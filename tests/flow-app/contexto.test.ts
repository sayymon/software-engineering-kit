// SPDX-License-Identifier: MIT
// Passos por contexto (spec passos-por-contexto): a avaliação das condições e dois contextos opostos em cada demanda coberta.
import { describe, expect, it } from 'vitest';
import { avaliar, type Condicao, type Respostas } from '@lib/flows/contexto';
import { loadGuideDoc } from '@lib/flows/guide';
import { gerarGrafo } from '@lib/flows/graph';

type Regra = { quando: Condicao; segue_por?: string };
const doc = loadGuideDoc('content/guide') as unknown as {
  decisoes: Array<{ id: string; tipo: string; indispensavel?: string; dispensavel_quando?: Regra[]; proximo?: Array<{ para: string }> }>;
};
const porId = new Map(doc.decisoes.map((d) => [d.id, d]));
const SIMPLES: Respostas = {
  porte: 'freelance',
  estrutura_do_time: 'uma_pessoa',
  relacao_com_cliente: 'produto_proprio',
  complexidade_do_fluxo: 'baixa',
  impacto: 'baixo',
};
const GRANDE: Respostas = { ...SIMPLES, porte: 'grande', estrutura_do_time: 'papel_por_pessoa', complexidade_do_fluxo: 'alta', impacto: 'alto' };

const COBERTAS = ['feature', 'bug', 'chore', 'infraestrutura', 'spike', 'divida_tecnica', 'teste_qa', 'documentacao', 'migracao', 'apresentacao'];
const SEM_DISPENSA = [
  'seguranca',
  'incidente',
  'descontinuacao',
  'proposta',
  'mentoria',
  'projeto',
  'programa',
  'sustentacao_de_produto',
  'formacao_de_time',
  'criacao_de_unidade',
];

const dispensados = (demanda: string, respostas: Respostas): string[] =>
  gerarGrafo(doc as never, demanda)
    .nos.map((n) => n.id)
    .filter((id) => porId.get(id)?.dispensavel_quando?.some((r) => avaliar(r.quando, respostas) === true))
    .sort();

describe('avaliar', () => {
  const quando: Condicao = {
    todos: [
      { var: 'porte', em: ['freelance'] },
      { var: 'impacto', igual: 'baixo' },
    ],
  };
  it('só decide com o que sabe', () => {
    expect(avaliar(quando, { porte: 'freelance', impacto: 'baixo' })).toBe(true);
    expect(avaliar(quando, { porte: 'grande' })).toBe(false);
    expect(avaliar(quando, { porte: 'freelance' })).toBeUndefined();
    expect(avaliar({ todos: [{ var: 'x', diferente: 'a' }] }, {})).toBeUndefined();
    expect(avaliar({ algum: quando.todos! }, { impacto: 'baixo' })).toBe(true);
    expect(avaliar({ algum: quando.todos! }, { porte: 'grande', impacto: 'alto' })).toBe(false);
  });
});

describe('contextos opostos', () => {
  it.each([
    ['feature', ['com_set_t8', 'feat_cls_c2', 'feat_orq_c15', 'feat_spc_t3', 'feat_spc_t4', 'feat_spc_t5']],
    ['bug', ['bug_ent_t2', 'bug_orq_c8']],
    ['chore', ['cho_orq_c4']],
    ['infraestrutura', ['inf_pla_g4']],
    ['spike', ['spk_rec_t2']],
    ['divida_tecnica', ['dvt_ava_t2', 'dvt_orq_c7']],
    ['teste_qa', ['tqa_orq_c5', 'tqa_orq_c6']],
    ['documentacao', ['doc_orq_c3']],
    ['migracao', ['mig_orq_c5']],
    ['apresentacao', ['apr_ens_g1', 'apr_ens_t1']],
  ])('%s: o simples dispensa a lista aprovada e o grande não dispensa nada', (demanda, esperado) => {
    expect(dispensados(demanda, SIMPLES)).toEqual(esperado);
    expect(dispensados(demanda, GRANDE)).toEqual([]);
  });

  it.each(SEM_DISPENSA)('%s: nenhum contexto dispensa passo próprio da demanda', (demanda) => {
    expect(dispensados(demanda, SIMPLES)).toEqual([]);
  });

  it('com cliente contratante, a recomendação do spike é apresentada', () => {
    expect(dispensados('spike', { ...SIMPLES, relacao_com_cliente: 'cliente_contratante' })).toEqual([]);
  });

  it('com cliente contratante, os testes integrados ficam: neles o cliente dá o aceite', () => {
    expect(dispensados('feature', { ...SIMPLES, relacao_com_cliente: 'cliente_contratante' })).not.toContain('feat_orq_c15');
  });

  it('com mais de uma pessoa, a chore passa pelo review', () => {
    expect(dispensados('chore', { ...SIMPLES, estrutura_do_time: 'papeis_acumulados' })).toEqual([]);
  });

  it('o caminho continua do início ao fim sem os passos dispensados', () => {
    for (const demanda of COBERTAS) {
      const fora = new Set(dispensados(demanda, SIMPLES));
      const g = gerarGrafo(doc as never, demanda);
      const segue = (id: string): string[] => {
        const regra = fora.has(id) ? porId.get(id)?.dispensavel_quando?.find((r) => avaliar(r.quando, SIMPLES)) : undefined;
        if (regra?.segue_por) return [regra.segue_por];
        return (g.transicoes ?? []).filter((t) => t.origem === id).map((t) => t.destino);
      };
      for (const raia of g.raias) {
        const nos = g.nos.filter((n) => n.raia === raia.id);
        const vistos = new Set<string>();
        const fila = nos.filter((n) => n.tipo === 'inicio').map((n) => n.id);
        for (let id = fila.pop(); id; id = fila.pop()) if (!vistos.has(id)) fila.push(...(vistos.add(id), segue(id)));
        expect(
          nos.filter((n) => n.tipo === 'fim').some((n) => vistos.has(n.id)),
          raia.id,
        ).toBe(true);
      }
    }
  });
});
