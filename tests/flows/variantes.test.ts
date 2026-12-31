// SPDX-License-Identifier: MIT
// Engine of the variants (spec variantes-e-fluxos-3d) over a small flow: answered gateway, removal, need, conflict, called lane,
// options of a single lane and the order of the choices.
import { describe, expect, it } from 'vitest';
import { aplicarVariantes, contarVariantes, type Delta, type EixoDeVariante, type FluxoBase, type RegraDeConflito, type Selecao } from '@lib/flows/variantes';

const no = (id: string, tipo: string, proximo: Array<string | [string, string]> = [], extra = {}) => ({
  id,
  raia: id.split('_')[0],
  tipo,
  proximo: proximo.map((p) => (typeof p === 'string' ? { para: p, condicao: '' } : { para: p[0], condicao: p[1] })),
  ...extra,
});
// a: start -> gateway (yes: draw, no: write) -> write -> call b -> publish -> end. b: test -> end, or a second gateway.
const fluxo: FluxoBase = {
  raias: [
    { id: 'a', demanda: 'x', orquestradora: true },
    { id: 'b', demanda: 'comum' },
  ],
  decisoes: [
    no('a_s0', 'inicio', ['a_g1']),
    no('a_g1', 'bifurcacao', ['a_t1', 'a_t2']),
    no('a_t1', 'tarefa', ['a_t2']),
    no('a_t2', 'tarefa', ['a_t3']),
    no('a_t3', 'tarefa', ['a_c1']),
    no(
      'a_c1',
      'chamada',
      [
        ['a_t4', 'ok'],
        ['a_e2', 'falhou'],
      ],
      { raia_chamada: 'b' },
    ),
    no('a_t4', 'tarefa', ['a_e1']),
    no('a_e1', 'fim', [], { retorno: 'fim' }),
    no('a_e2', 'fim', [], { retorno: 'parou' }),
    no('b_s0', 'inicio', ['b_g1']),
    no('b_g1', 'bifurcacao', ['b_e1', 'b_t1']),
    no('b_t1', 'tarefa', ['b_e2']),
    no('b_e1', 'fim', [], { retorno: 'ok' }),
    no('b_e2', 'fim', [], { retorno: 'falhou' }),
  ],
};
const m = { motivo: 'Porque sim.', fontes: ['tec_x'] };
const eixo = (id: string, selecao: 'uma' | 'varias', opcoes: Record<string, Delta[]>): EixoDeVariante => ({
  id,
  nome: id,
  pergunta: `${id}?`,
  selecao,
  opcoes: Object.entries(opcoes).map(([o, deltas]) => ({ id: o, nome: o, descricao: o, deltas })),
});
const eixos = [
  eixo('camada', 'varias', {
    tela: [
      { responde: 'a_g1', segue_por: 'a_t1', ...m },
      { complementa: 'a_t1', item: 'artefato', texto: 'Estados', ...m },
      { remove: 'a_t2', ...m, no_lugar: [{ artefato: 'modelo', texto: 'O que já existe' }] },
    ],
    servico: [
      { responde: 'a_g1', segue_por: 'a_t2', ...m },
      { precisa: 'a_t2', ...m },
      { complementa: ['a_t3', 'a_t4'], item: 'artefato', texto: 'Contrato', ...m },
      { muda: 'a_t4', item: 'papel', texto: 'Serviço faz', papel: 'dev', ...m },
    ],
  }),
  eixo('modo', 'uma', {
    curto: [{ responde: 'b_g1', segue_por: 'b_e1', ...m }],
    agente: [
      { complementa: 'a_t3', item: 'artefato', texto: 'Contrato', ...m },
      { muda: 'a_t4', item: 'papel', texto: 'Agente faz', ...m },
    ],
  }),
];
const regra: RegraDeConflito = {
  id: 'r1',
  opcoes: ['modo:agente', 'camada:servico'],
  passo: 'a_t4',
  texto: 'O agente faz e o serviço revisa',
  papel: 'dev',
  ...m,
};
const rodar = (demanda: Selecao['demanda'], etapas?: Selecao['etapas'], regras = [regra]) => aplicarVariantes(fluxo, 'x', eixos, regras, { demanda, etapas });
const ids = (v: Iterable<string>) => [...v].sort();

describe('aplicarVariantes', () => {
  it('without choices keeps the base flow and marks nothing', () => {
    const r = rodar({});
    expect(ids(r.base)).toEqual(['a_c1', 'a_g1', 'a_t1', 'a_t2', 'a_t3', 'a_t4', 'b_g1', 'b_t1']);
    expect(r.ficam).toEqual(r.base);
    expect([r.saem.size, r.respostas.size, r.complementos.size, r.mudancas.size, r.conflitos.length]).toEqual([0, 0, 0, 0, 0]);
    expect(contarVariantes(fluxo, r).size).toBe(0);
  });

  it('an answered gateway drops only what the other exits reach, also in a called lane', () => {
    const r = rodar({ modo: ['curto'] });
    expect([...r.saem]).toEqual([['b_t1', ['modo:curto']]]);
    expect(ids(r.fins)).toEqual(['a_e1', 'b_e1']);
    expect(r.respostas.get('b_g1')).toEqual({ segue_por: 'b_e1', motivo: m.motivo, origens: ['modo:curto'] });
  });

  it('a removed step is bypassed and says what replaces its artifact', () => {
    const r = rodar({ camada: ['tela'] });
    expect(ids(r.saem.keys())).toEqual(['a_t2']);
    expect(r.ficam.has('a_t3')).toBe(true);
    expect(r.noLugar.get('modelo')).toBe('O que já existe');
  });

  it('who needs a step wins over who drops it, by removal or by answer', () => {
    const r = rodar({ camada: ['tela', 'servico'] });
    expect(r.saem.size).toBe(0);
    expect(r.noLugar.size).toBe(0);
    expect(r.respostas.get('a_g1')).toMatchObject({ segue_por: 'a_t1', origens: ['camada:tela'] });
    expect(r.conflitos).toEqual([
      { passo: 'a_g1', tipo: 'resposta', opcoes: ['camada:tela', 'camada:servico'], regra: 'necessario' },
      { passo: 'a_t2', tipo: 'mantido', opcoes: ['camada:tela', 'camada:servico'], regra: 'necessario' },
    ]);
  });

  it('opens the question again when different answers lose nothing', () => {
    const soltos = [eixo('p', 'varias', { um: [{ responde: 'a_g1', segue_por: 'a_t1', ...m }], dois: [{ responde: 'a_g1', segue_por: 'a_t2', ...m }] })];
    const r = aplicarVariantes(fluxo, 'x', soltos, [], { demanda: { p: ['um', 'dois'] } });
    expect([r.saem.size, r.respostas.size]).toEqual([0, 0]);
    expect(r.conflitos).toEqual([{ passo: 'a_g1', tipo: 'resposta', opcoes: ['p:um', 'p:dois'] }]);
  });

  it('reports a step that one option uses and another cuts', () => {
    const outros = [eixo('p', 'uma', { corta: [{ responde: 'a_g1', segue_por: 'a_t2', ...m }] }), eixo('q', 'uma', { usa: [{ precisa: 'a_t1', ...m }] })];
    const r = aplicarVariantes(fluxo, 'x', outros, [], { demanda: { p: ['corta'], q: ['usa'] } });
    expect(r.conflitos).toEqual([{ passo: 'a_t1', tipo: 'corte', opcoes: ['p:corta', 'q:usa'] }]);
    const regra = { id: 'sai', opcoes: ['p:corta', 'q:usa'], passo: 'a_t1', texto: 'O passo sai', ...m };
    const com = aplicarVariantes(fluxo, 'x', outros, [regra], { demanda: { p: ['corta'], q: ['usa'] } });
    expect(com.conflitos).toEqual([{ passo: 'a_t1', tipo: 'corte', opcoes: ['p:corta', 'q:usa'], regra: 'sai' }]);
  });

  it('never removes a protected step', () => {
    const protegido = { ...fluxo, decisoes: fluxo.decisoes.map((n) => (n.id === 'a_t2' ? { ...n, indispensavel: 'Protege dados.' } : n)) };
    expect(aplicarVariantes(protegido, 'x', eixos, [], { demanda: { camada: ['tela'] } }).ficam.has('a_t2')).toBe(true);
  });

  it('the same item from two options enters once, with both origins, and counts once', () => {
    const r = rodar({ camada: ['servico'], modo: ['agente'] });
    expect(r.complementos.get('a_t3')).toMatchObject([{ texto: 'Contrato', origens: ['camada:servico', 'modo:agente'] }]);
    expect(contarVariantes(fluxo, r).get('a')).toEqual({ mais: 2, menos: 1, mudam: 1 });
  });

  it('uses the rule when two options change who does a step, and reports it when there is none', () => {
    const escolha = { camada: ['servico'], modo: ['agente'] };
    const r = rodar(escolha);
    expect(r.mudancas.get('a_t4')).toMatchObject([{ texto: regra.texto, papel: 'dev', origens: ['camada:servico', 'modo:agente'] }]);
    expect(r.conflitos).toEqual([{ passo: 'a_t4', tipo: 'papel', opcoes: ['camada:servico', 'modo:agente'], regra: 'r1' }]);
    const sem = rodar(escolha, undefined, []);
    expect(sem.mudancas.get('a_t4')).toHaveLength(2);
    expect(sem.conflitos[0].regra).toBeUndefined();
  });

  it('an option of one lane replaces the one of the demand only there', () => {
    const r = rodar({ modo: ['agente'] }, { b: { modo: ['curto'] } });
    expect(ids(r.saem.keys())).toEqual(['b_t1']);
    expect(ids(r.complementos.keys())).toEqual(['a_t3']);
    expect(rodar({ modo: ['curto'] }, { b: { modo: [] } }).saem.size).toBe(0);
  });

  it('gives the same result whatever the order of the choices', () => {
    expect(rodar({ modo: ['agente'], camada: ['servico', 'tela'] })).toEqual(rodar({ camada: ['tela', 'servico'], modo: ['agente'] }));
  });

  it('ignores options, axes and demands it does not know', () => {
    expect(rodar({ camada: ['outra'], nada: ['x'] }).saem.size).toBe(0);
    expect(aplicarVariantes(fluxo, 'y', eixos, [], { demanda: { camada: ['tela'] } }).base.size).toBe(0);
  });
});
