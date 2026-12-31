// SPDX-License-Identifier: MIT
// Minimum path of a demand (spec experiencia-por-papel, Requirement 4).
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { caminhoMinimo, declaradoNaDemanda, foraDoCaminho } from '@lib/flows/caminho';
import { gerarGrafo } from '@lib/flows/graph';
import { loadGuideDoc, type GuideDoc } from '@lib/flows/guide';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { problemasDoCaminho } from '../../tools/validate/checks/caminho';

const no = (id: string, raia: string, tipo: string, extra: object = {}) => ({
  id,
  raia,
  tipo,
  rotulo: id,
  ordem: 0,
  subtarefas: [],
  temPlaybook: false,
  ...extra,
});
const vai = (origem: string, destino: string, rotulo = '') => ({ origem, destino, rotulo, tracejada: false });
/** Orchestrator: s -> call(b) -> decision -> (t1 | t2) -> t3 -> end, with an exception exit. */
const grafo = {
  raias: [
    { id: 'o', nome: 'O', cor: '#000000', ordem: 0, orquestradora: true },
    { id: 'b', nome: 'B', cor: '#000000', ordem: 1, orquestradora: false },
    { id: 'x', nome: 'X', cor: '#000000', ordem: 2, orquestradora: false },
  ],
  nos: [
    no('s', 'o', 'inicio'),
    no('c', 'o', 'chamada', { raiaChamada: 'b' }),
    no('g', 'o', 'bifurcacao'),
    no('t1', 'o', 'tarefa'),
    no('t2', 'o', 'tarefa'),
    no('t3', 'o', 'tarefa', {
      subtarefas: [
        { id: 't3_1', condicional: false },
        { id: 't3_2', condicional: true },
      ],
    }),
    no('longo', 'o', 'tarefa'),
    no('fim', 'o', 'fim'),
    no('erro', 'o', 'fim'),
    no('bs', 'b', 'inicio'),
    no('bt', 'b', 'tarefa'),
    no('bok', 'b', 'fim', { retorno: 'ok' }),
    no('bnao', 'b', 'fim', { retorno: 'nao' }),
    no('solta', 'x', 'tarefa'),
  ],
  arestas: [],
  transicoes: [
    vai('s', 'c'),
    vai('c', 'g', 'ok'),
    vai('c', 'erro', 'nao'),
    vai('g', 't1'),
    vai('g', 't2'),
    vai('g', 'longo'),
    vai('longo', 't1'),
    vai('t1', 't3'),
    vai('t2', 't3'),
    vai('t3', 'fim'),
    vai('bs', 'bt'),
    vai('bt', 'bok'),
    vai('bs', 'bnao'),
  ],
} as unknown as ModeloDeGrafo;

describe('caminhoMinimo', () => {
  it('entra na raia chamada pelo retorno certo e junta as opções equivalentes, contando uma', () => {
    expect(caminhoMinimo(grafo, 'fim')).toEqual({ nos: ['s', 'c', 'g', 't1', 't2', 't3', 'fim', 'bs', 'bt', 'bok'], alternativas: ['t1', 't2'], tarefas: 3 });
  });

  it('passa pelos nós pedidos, mesmo mais longo', () => {
    const c = caminhoMinimo(grafo, 'fim', ['longo'])!;
    expect(c.nos).toContain('longo');
    expect(c.nos).not.toContain('t2');
    expect(c).toMatchObject({ alternativas: [], tarefas: 4 });
  });

  it('evita os nós pedidos, e sem outra saída não há caminho', () => {
    expect(caminhoMinimo(grafo, 'fim', [], ['t2'])).toMatchObject({ alternativas: [], tarefas: 3 });
    expect(caminhoMinimo(grafo, 'fim', [], ['t3'])).toBeUndefined();
  });

  it('sem caminho, com fim que não é fim, ou com nó pedido fora do trajeto, não devolve nada', () => {
    expect(caminhoMinimo(grafo, 't3')).toBeUndefined();
    expect(caminhoMinimo(grafo, 'nada')).toBeUndefined();
    expect(caminhoMinimo(grafo, 'fim', ['solta'])).toBeUndefined();
    expect(caminhoMinimo(grafo, 'fim', ['nada'])).toBeUndefined();
    expect(caminhoMinimo({ ...grafo, transicoes: grafo.transicoes!.filter((t) => t.destino !== 'fim') }, 'fim')).toBeUndefined();
  });

  it('não aceita voltar a um passo só para tocar o nó pedido', () => {
    const comVolta = { ...grafo, nos: [...grafo.nos, no('volta', 'o', 'tarefa')], transicoes: [...grafo.transicoes!, vai('t3', 'volta'), vai('volta', 'g')] };
    expect(caminhoMinimo(comVolta as unknown as ModeloDeGrafo, 'fim', ['volta'])).toBeUndefined();
  });

  it('deixa fora os outros nós, a subtarefa condicional e a raia sem nenhum nó', () => {
    const fora = foraDoCaminho(grafo, caminhoMinimo(grafo, 'fim')!);
    expect([...fora].sort()).toEqual(['bnao', 'cluster:x', 'erro', 'longo', 'solta', 't3_2']);
  });
});

describe('caminho mínimo do guia', () => {
  const doc = loadGuideDoc(fileURLToPath(new URL('../../content/guide', import.meta.url)));
  const demandas = (doc as unknown as { demandas: Array<{ id: string }> }).demandas;
  const caminhoDe = (id: string) => {
    const d = declaradoNaDemanda(demandas.find((x) => x.id === id))!;
    return caminhoMinimo(gerarGrafo(doc as never, id), d.desfecho, d.passaPor, d.evita)!;
  };

  // Decision of the owner (2026-12-25): the common path of a bug, not the hotfix; every equivalent option is shown.
  it('bug segue o caminho comum, com ambiente de testes e regressão', () => {
    const c = caminhoDe('bug');
    expect(c.tarefas).toBe(23);
    for (const id of ['com_pub_t2', 'com_val_t2', 'bug_tri_t7']) expect(c.nos).toContain(id);
    expect(c.nos).not.toContain('bug_tri_t6');
    expect(c.alternativas).toEqual(expect.arrayContaining(['bug_ent_t2', 'bug_ent_t3', 'bug_pre_t2', 'bug_pre_t6']));
  });

  // Reviewed by the owner on 2026-12-25; the exploratory session of `com_val` (spec lacunas-por-papel, QA1) added one to each demand that validates, and readiness and enrichment stopped being optional on 2026-12-29. The other demands have no button: the path is every task of them, or they are a cycle.
  it.each([
    ['feature', 41],
    ['incidente', 12],
    ['spike', 6],
    ['chore', 9],
    ['seguranca', 18],
    ['divida_tecnica', 18],
    ['infraestrutura', 14],
    ['teste_qa', 9],
    ['migracao', 17],
    ['descontinuacao', 13],
  ])('%s tem %i tarefas', (id, tarefas) => {
    expect(caminhoDe(id).tarefas).toBe(tarefas);
  });

  it('só as demandas revisadas declaram o caminho', () => {
    expect(problemasDoCaminho(doc).declaradas).toBe(11);
  });

  it('incidente exige o post-mortem e não mistura os ramos de SEV3 nem a escalada', () => {
    const { nos } = caminhoDe('incidente');
    for (const id of ['inc_pos_t1', 'inc_pos_t2', 'inc_pos_t3', 'inc_com_t1', 'inc_com_t2']) expect(nos).toContain(id);
    for (const id of ['inc_pos_t4', 'inc_cmd_t1', 'inc_com_t3', 'inc_con_t3', 'inc_esc_t1']) expect(nos).not.toContain(id);
  });

  it('spike passa pelo experimento, e segurança não supõe segredo exposto', () => {
    expect(caminhoDe('spike').nos).toEqual(expect.arrayContaining(['spk_poc_t1', 'spk_poc_t2']));
    expect(caminhoDe('seguranca').nos).toContain('sec_tri_g2');
  });

  it('o check aponta desfecho inexistente, fora da orquestradora e fora de alcance', () => {
    expect(problemasDoCaminho(doc).problemas).toEqual([]);
    const com = (mudanca: object): string[] =>
      problemasDoCaminho({ ...doc, demandas: demandas.map((d) => (d.id === 'bug' ? { ...d, ...mudanca } : d)) } as unknown as GuideDoc).problemas;
    expect(com({ desfecho_principal: 'bug_orq_e99' })[0]).toContain('does not exist');
    expect(com({ desfecho_principal: 'bug_rep_e1' })[0]).toContain('not an end of the orchestrating lane');
    expect(com({ caminho_passa_por: ['nada'] })[0]).toContain('missing nodes: nada');
    expect(com({ caminho_passa_por: ['bug_orq_e1'] })[0]).toContain('no path');
    expect(com({ desfecho_principal: undefined })[0]).toContain('without desfecho_principal');
  });
});
