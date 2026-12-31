// SPDX-License-Identifier: MIT
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadGuideDoc, type GuideDoc } from '@lib/flows/guide/load';
import { medirFluxos, passagensSemLigacao, somarMedicao } from '@lib/flows/medicao';

const doc: GuideDoc = {
  demandas: [{ id: 'a', status: 'publicado' }, { id: 'b' }],
  raias: [
    { id: 'a_r', demanda: 'a' },
    { id: 'b_r', demanda: 'b' },
  ],
  playbooks: [
    { id: 'pb1', resumo: 'Objetivo: entregar X.', fazer: ['f'], evitar: ['e'] },
    { id: 'pb2', resumo: 'Contexto sem objetivo.' },
  ],
  perguntas: [
    { id: 'q1', depende_de: ['t1'], registra_em: ['art_a'] },
    { id: 'q2', depende_de: ['t1_st1'], registra_em: ['art_fora'] },
    { id: 'q3', depende_de: ['t1'] },
  ],
  decisoes: [
    {
      id: 't1',
      raia: 'a_r',
      tipo: 'tarefa',
      playbook: 'pb1',
      saidas: ['art_a'],
      categorias_ferramenta: ['cf_x'],
      subtarefas: [{ id: 't1_st1', papel: 'dev', entradas: ['art_in'], saidas: ['art_b'], apoio: ['qa'] }],
    },
    { id: 'g1', raia: 'a_r', tipo: 'bifurcacao', apoio: ['pm'], entradas: ['art_a'], aprova: 'tech_lead' },
    { id: 't2', raia: 'b_r', tipo: 'tarefa', playbook: 'pb2', papel: 'pm' },
    { id: 's', raia: 'b_r', tipo: 'inicio' },
  ],
};

describe('medirFluxos', () => {
  const [a, b] = medirFluxos(doc);

  it('conta tarefas, gates e o texto do playbook por demanda', () => {
    expect(a).toMatchObject({ demanda: 'a', nos: 2, tarefas: 1, gates: 1, tarefasPublicadas: 1, comResumo: 1, comObjetivo: 1, comFazer: 1, comEvitar: 1 });
    expect(b).toMatchObject({ demanda: 'b', nos: 2, tarefas: 1, comResumo: 1, comObjetivo: 0, comFazer: 0 });
  });

  it('liga perguntas à tarefa pela subtarefa e confere onde a resposta fica', () => {
    expect(a).toMatchObject({
      perguntas: 3,
      tarefasSemPergunta: 0,
      tarefasPoucasPerguntas: 0,
      tarefasMuitasPerguntas: 0,
      perguntasSemRegistro: 1,
      perguntasRegistroForaDasSaidas: 1,
    });
    expect(b).toMatchObject({ perguntas: 0, tarefasSemPergunta: 1 });
  });

  it('junta artefatos, ferramentas e RACI da tarefa com os das subtarefas', () => {
    expect(a).toMatchObject({
      subtarefas: 1,
      tarefasComSubtarefas: 1,
      comEntrada: 1,
      comSaida: 1,
      comCategoriaDeFerramenta: 1,
      comPapel: 1,
      comApoio: 1,
      comConsultado: 0,
    });
    expect(b).toMatchObject({ subtarefas: 0, comEntrada: 0, comPapel: 1 });
  });

  it('mede os campos de decisão do gate', () => {
    expect(a).toMatchObject({ gatesComApoio: 1, gatesComConsultado: 0, gatesComEntrada: 1, gatesComSaida: 0, gatesComAprova: 1 });
  });

  it('soma as demandas', () => {
    expect(somarMedicao([a, b])).toMatchObject({ demanda: 'total', tarefas: 2, gates: 1, perguntas: 3 });
  });

  it('acha a passagem para outra demanda que só está no texto', () => {
    const raias = [{ id: 'x_tri', demanda: 'x' }];
    const no = (extra: object) =>
      ({ raias, decisoes: [{ id: 'x_t1', raia: 'x_tri', rotulo: 'Encaminhar como demanda de feature', ...extra }] }) as unknown as GuideDoc;
    expect(passagensSemLigacao(no({})).map((p) => [p.no, p.destino])).toEqual([['x_t1', 'feature']]);
    expect(passagensSemLigacao(no({ ligacoes: [{ demanda_destino: 'feature' }] }))).toEqual([]);
    expect(passagensSemLigacao(no({ rotulo: 'Encerrar a feature' }))).toEqual([]);
  });

  it('nenhuma passagem do guia real fica só no texto', () => {
    expect(passagensSemLigacao(loadGuideDoc(join(__dirname, '../../content/guide')))).toEqual([]);
  });

  it('lê o guia real sem falhar e acha as demandas conhecidas', () => {
    const linhas = medirFluxos(loadGuideDoc(join(__dirname, '../../content/guide')));
    expect(linhas.map((l) => l.demanda)).toEqual(expect.arrayContaining(['feature', 'bug', 'incidente', 'seguranca', 'spike']));
    for (const l of linhas) expect(l.comObjetivo).toBeLessThanOrEqual(l.tarefas);
  });
});
