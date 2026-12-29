// SPDX-License-Identifier: MIT
// Variantes no cliente (spec variantes-e-fluxos-3d) com o guia real: o grafo da página dá o mesmo resultado que o guia, o endereço vai e
// volta, a variante de uma etapa não quebra o fluxo, e a lente e o caminho mínimo leem o fluxo que sobrou.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { caminhoMinimo, declaradoNaDemanda } from '@lib/flows/caminho';
import { gerarGrafo } from '@lib/flows/graph';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { aplicarVariantes, type EixoDeVariante, type FluxoBase, type Selecao } from '@lib/flows/variantes';
import { escreverVariantes, lerVariantes, variantesQueSeguem } from '../../site/src/flows/client/configuracao';
import { calcular, fluxoAjustado, fluxoDoGrafo, grafoQueFica, type DadosDeVariantes } from '../../site/src/flows/client/fluxo-com-variantes';
import type { FluxoJson } from '../../site/src/flows/client/loader';
import { root, type D } from '../guide/support/expected';

const doc = loadGuideDoc(guideDir(`${root}content`)) as D;
const feature = doc.demandas.find((d: D) => d.id === 'feature');
const eixos: EixoDeVariante[] = feature.eixos_aceitos.map((id: string) => doc.eixos_de_variante.find((e: D) => e.id === id));
const grafo = gerarGrafo(doc, 'feature');
const raias = grafo.raias.map((r) => r.id);
const indispensaveis: string[] = doc.decisoes.filter((n: D) => n.indispensavel).map((n: D) => n.id);
const dados: DadosDeVariantes = {
  eixos,
  regras: doc.conflitos_de_variantes,
  indispensaveis,
  fontes: {},
  subtarefas: { feat_spc_t2_st3: { todos: [{ var: 'usa_ia', igual: 'sim' }] } },
  caminho: declaradoNaDemanda(feature),
};
const fluxo = fluxoDoGrafo(grafo, indispensaveis);
const com = (demanda: Selecao['demanda'], etapas?: Selecao['etapas']) => calcular(grafo, fluxo, dados, { demanda, etapas })!;

describe('o grafo da página basta para o cálculo', () => {
  it.each<[string, Selecao['demanda']]>([
    ['uma opção por eixo', { modo_ia: ['sem_agentes'], camada: ['front'], ia_produto: ['com_ia'] }],
    ['opções que se encontram', { modo_ia: ['agent_driven'], camada: ['back', 'dados', 'front', 'infraestrutura', 'mobile'] }],
    ['assistida no serviço', { modo_ia: ['assistida'], camada: ['back'], ia_produto: ['sem_ia'] }],
  ])('%s: mesmo resultado do guia', (_nome, demanda) => {
    expect(com(demanda).resultado).toEqual(aplicarVariantes(doc as unknown as FluxoBase, 'feature', eixos, doc.conflitos_de_variantes, { demanda }));
  });
  it('sem escolha não há resultado', () => {
    expect(calcular(grafo, fluxo, dados, { demanda: {}, etapas: {} })).toBeUndefined();
  });
  it('todo passo que sai diz o motivo ou, ao menos, a opção', () => {
    for (const o of eixos.flatMap((e) => e.opcoes.map((op) => ({ [e.id]: [op.id] })))) {
      const { saem, razoes } = com(o).resultado;
      for (const [id, origens] of saem) expect([id, origens.length > 0, (razoes.get(id) ?? []).every((r) => r.motivo)]).toEqual([id, true, true]);
    }
  });
  it('a subtarefa que depende do que a opção preenche sai junto', () => {
    expect(com({ ia_produto: ['sem_ia'] }).fora.has('feat_spc_t2_st3')).toBe(true);
    expect(com({ ia_produto: ['com_ia'] }).fora.has('feat_spc_t2_st3')).toBe(false);
  });
});

describe('variante só numa etapa', () => {
  const casos = raias.flatMap((raia) => eixos.flatMap((e) => e.opcoes.map((o) => ({ raia, eixo: e.id, opcao: o.id }))));
  it('nenhuma combinação com a escolha geral perde o fim, um passo indispensável ou a regra de um conflito', () => {
    const problemas = casos.flatMap(({ raia, eixo, opcao }) =>
      eixos
        .find((e) => e.id === eixo)!
        .opcoes.flatMap((geral) => {
          const r = com({ [eixo]: [geral.id] }, { [raia]: { [eixo]: [opcao] } }).resultado;
          const falhas = [
            ...(r.fins.has(feature.desfecho_principal) ? [] : ['sem fim']),
            ...indispensaveis.filter((id) => r.base.has(id) && !r.ficam.has(id)),
            ...r.conflitos.filter((c) => c.regra === undefined).map((c) => c.passo),
          ];
          return falhas.map((f) => `${raia}@${eixo}:${opcao} sobre ${geral.id}: ${f}`);
        }),
    );
    expect(problemas).toEqual([]);
  });
});

describe('endereço', () => {
  const texto = 'modo_ia:assistida,camada:back.mobile,com_seg@modo_ia:sem_agentes';
  it('vai e volta, sempre na ordem dos eixos', () => {
    const lida = lerVariantes('com_seg@modo_ia:sem_agentes,camada:mobile.back,modo_ia:assistida', eixos, raias);
    expect(lida.ignoradas).toBe(0);
    expect(escreverVariantes(lida.selecao, eixos, raias)).toBe(texto);
  });
  it('conta e ignora o que não existe', () => {
    const lida = lerVariantes('modo_ia:assistida.sem_agentes,camada:lua.back,nada:x,raia_x@modo_ia:assistida,__proto__:y', eixos, raias);
    expect(lida.selecao).toEqual({ demanda: { modo_ia: ['sem_agentes'], camada: ['back'] }, etapas: {} });
    expect(lida.ignoradas).toBe(5);
  });
  it('só o modo de trabalho segue, e só para demanda que tem o eixo', () => {
    expect(variantesQueSeguem(texto, ['modo_ia'])).toBe('modo_ia:assistida');
    expect(variantesQueSeguem(texto, [])).toBeUndefined();
  });
});

describe('lente e caminho mínimo', () => {
  const raci = (R: string[]) => ({ R, A: ['tech_lead'], C: [], I: [] });
  const json = {
    nos: grafo.nos
      .filter((n) => n.tipo === 'tarefa')
      .map((n) => ({ id: n.id, raci: raci(['dev']), subtarefas: n.subtarefas.map((s) => ({ id: s.id, raci: raci(['dev']) })) })),
  } as unknown as FluxoJson;
  it('usa o papel que a variante troca, no passo e nas subtarefas', () => {
    const f = fluxoAjustado(json, grafo, dados, com({ camada: ['dados'] }), true);
    const passo = f.nos.find((n) => n.id === 'com_exp_t1')!;
    expect(passo.raci.R).toEqual(['engenheiro_de_dados']);
    expect(passo.raci.A).toEqual(['tech_lead']);
    for (const s of passo.subtarefas) expect(s.raci.R).toEqual(['engenheiro_de_dados']);
  });
  it('o passo que saiu some da lente, e continua no painel', () => {
    const c = com({ modo_ia: ['sem_agentes'] });
    const saiu = [...c.resultado.saem.keys()].find((id) => json.nos.some((n) => n.id === id))!;
    expect(fluxoAjustado(json, grafo, dados, c, true).nos.some((n) => n.id === saiu)).toBe(false);
    expect(fluxoAjustado(json, grafo, dados, c, false).nos.some((n) => n.id === saiu)).toBe(true);
  });
  it('o caminho mínimo existe com cada opção e só passa pelo que ficou', () => {
    const { desfecho, passaPor, evita } = dados.caminho!;
    for (const e of eixos)
      for (const o of e.opcoes) {
        const r = com({ [e.id]: [o.id] }).resultado;
        const caminho = caminhoMinimo(
          grafoQueFica(grafo, r),
          desfecho,
          passaPor.filter((id) => r.ficam.has(id)),
          evita,
        );
        expect(caminho, `${e.id}:${o.id}`).toBeDefined();
        expect(caminho!.nos.filter((id) => r.saem.has(id))).toEqual([]);
      }
  });
});

describe('nomes dos eixos e das opções na interface', () => {
  const textos = (l: string): Record<string, string> => JSON.parse(readFileSync(`${root}site/src/common/i18n/${l}.json`, 'utf8'));
  const nomes = eixos.flatMap((e) => [[`flow.eixo.${e.id}`, e.nome], ...e.opcoes.map((o) => [`flow.eixo.${e.id}.${o.id}`, o.nome])]) as Array<[string, string]>;
  it('em português são os do guia, e em inglês existem', () => {
    const [pt, en] = [textos('pt-BR'), textos('en')];
    for (const [chave, nome] of nomes) expect([chave, pt[chave], typeof en[chave]]).toEqual([chave, nome, 'string']);
  });
});
