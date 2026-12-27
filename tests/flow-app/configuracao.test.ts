// SPDX-License-Identifier: MIT
// Configuração da demanda no endereço (spec variantes-e-fluxos-3d): leitura, escrita, contagem por etapa e link.
import { describe, expect, it } from 'vitest';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { contarPorRaia, contextoQueSegue, escreverConfiguracao, lerConfiguracao, linkDaConfiguracao } from '../../site/src/flows/client/configuracao';
import { estadoVazio, lerEstado, serializarEstado } from '../../site/src/flows/client/state';

const PERGUNTAS = [
  { id: 'porte', valores: ['freelance', 'startup'] },
  { id: 'impacto', valores: ['baixo', 'alto'] },
];
const grafo = {
  raias: [{ id: 'r1', orquestradora: true }, { id: 'r2' }],
  nos: [
    { id: 'a', raia: 'r1', subtarefas: [] },
    { id: 'b', raia: 'r2', subtarefas: [] },
    { id: 'c', raia: 'r2', subtarefas: [] },
  ],
} as unknown as ModeloDeGrafo;

describe('respostas no endereço', () => {
  it('a mesma configuração gera o mesmo texto em qualquer ordem', () => {
    expect(escreverConfiguracao({ impacto: 'baixo', porte: 'startup' })).toBe('porte:startup,impacto:baixo');
    expect(escreverConfiguracao({ porte: 'startup', impacto: 'baixo' })).toBe('porte:startup,impacto:baixo');
    expect(escreverConfiguracao({ porte: '' })).toBeUndefined();
  });
  it('lê o que escreveu', () => {
    const respostas = { porte: 'startup', impacto: 'baixo' };
    expect(lerConfiguracao(escreverConfiguracao(respostas), PERGUNTAS)).toEqual({ respostas, guardadas: {}, ignoradas: 0 });
    expect(lerConfiguracao(undefined, PERGUNTAS)).toEqual({ respostas: {}, guardadas: {}, ignoradas: 0 });
  });
  it('ignora só a opção que não existe mais', () => {
    const lida = lerConfiguracao('porte:gigante,impacto:alto,clima:frio,__proto__:x,solto', PERGUNTAS);
    expect(lida.respostas).toEqual({ impacto: 'alto' });
    expect(lida.ignoradas).toBe(4);
  });
  it('guarda sem aviso a resposta que esta demanda não pergunta', () => {
    expect(lerConfiguracao('estrutura_do_time:uma_pessoa,impacto:alto', PERGUNTAS)).toEqual({
      respostas: { impacto: 'alto' },
      guardadas: { estrutura_do_time: 'uma_pessoa' },
      ignoradas: 0,
    });
    expect(lerConfiguracao('estrutura_do_time:<b>', PERGUNTAS).guardadas).toEqual({});
  });
  it('só o contexto de quem faz segue para outra demanda', () => {
    expect(contextoQueSegue('porte:startup,complexidade_do_fluxo:alta,impacto:baixo')).toBe('porte:startup');
    expect(contextoQueSegue('impacto:baixo')).toBeUndefined();
    expect(contextoQueSegue(undefined)).toBeUndefined();
  });
  it('o fragmento guarda as respostas junto do resto do estado', () => {
    const hash = 'view=raia:r2&persp=texto&ctx=porte:startup,impacto:baixo';
    expect(serializarEstado(lerEstado(`#${hash}`, grafo))).toBe(hash);
  });
});

describe('contagem por etapa', () => {
  it('soma os passos dispensáveis de cada etapa e deixa de fora as que não têm', () => {
    expect([...contarPorRaia(new Set(['b', 'c', 'inexistente']), grafo)]).toEqual([['r2', 2]]);
    expect(contarPorRaia(new Set(), grafo).size).toBe(0);
  });
});

describe('link da configuração', () => {
  const emVigor = { view: 'raia:r1', persp: 'texto' };
  it('traz sempre a visão e a perspectiva', () => {
    expect(linkDaConfiguracao('https://exemplo.test/pt-BR/flows/chore/#x', { ...estadoVazio(), ctx: 'porte:startup' }, emVigor)).toBe(
      'https://exemplo.test/pt-BR/flows/chore/#view=raia:r1&persp=texto&ctx=porte:startup',
    );
  });
  it('mantém o que já estava escolhido', () => {
    const estado = { ...estadoVazio(), view: 'geral', papel: 'dev,qa' };
    expect(linkDaConfiguracao('https://exemplo.test/a/', estado, emVigor)).toBe('https://exemplo.test/a/#view=geral&persp=texto&papel=dev,qa');
  });
});
