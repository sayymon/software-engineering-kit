// SPDX-License-Identifier: MIT
// Measure of the price mechanisms (spec precos-revisao-dos-mecanismos, Requirement 1).
import { describe, expect, it } from 'vitest';
import { medidaDaObservacao, medirMecanismos } from '@lib/catalog/precos/mecanismos-de-preco';
import type { Plano } from '@lib/catalog/schema/planos';

const gratis = (fonte = 'https://a.dev/pricing'): Plano => ({ cobranca: 'gratuito', valorUSD: 0, fonte, data: '2026-12-01' });
const mensal = (valorUSD: number, observacao?: string, extra: Partial<Plano> = {}): Plano => ({
  cobranca: 'assinatura',
  valorUSD,
  unidade: 'mes',
  ...(observacao ? { observacao } : {}),
  fonte: 'https://a.dev/pricing',
  data: '2026-12-01',
  ...extra,
});

describe('medidaDaObservacao', () => {
  it.each([
    ['por host por mês, cobrança anual', 'host'],
    ['por recurso por mês', 'recurso'],
    ['por nó por hora', 'no'],
    ['por milhão de eventos', 'evento'],
    ['750 tarefas por mês', undefined],
    ['mais US$ 12 por usuário adicional', 'usuario'],
    ['cobrança anual', undefined],
    [undefined, undefined],
  ])('%s -> %s', (observacao, medida) => {
    expect(medidaDaObservacao(observacao)).toBe(medida);
  });
});

describe('medirMecanismos', () => {
  const planos = new Map<string, Plano[]>([
    ['a_host', [mensal(15, 'por host por mês')]],
    ['b_conta', [mensal(7)]],
    ['c_dbu', [mensal(0.07, 'armazenamento tem preço à parte', { unidade: 'dbu', cobranca: 'por-uso' })]],
    ['d_livre', [gratis('https://github.com/a/b')]],
    ['e_freemium', [gratis()]],
    ['f_misto', [mensal(5), mensal(50, undefined, { unidade: 'ano' })]],
  ]);
  const m = medirMecanismos({
    planos,
    ferramentas: [
      { id: 'd_livre', modeloContratacao: ['open-source'] },
      { id: 'e_freemium', modeloContratacao: ['free', 'subscription'] },
      { id: 'sem_plano', modeloContratacao: ['free'] },
    ],
    categorias: [
      { id: 'observabilidade', produtos: ['a_host', 'b_conta', 'd_livre'] },
      { id: 'dados', produtos: ['c_dbu'] },
    ],
  });

  it('counts the generic unit, with and without a measure in the note', () => {
    expect(m.unidadeGenerica).toMatchObject({ planos: 3, semObservacao: { planos: 2, produtos: ['b_conta', 'f_misto'] }, porMedida: { host: ['a_host'] } });
  });
  it('separates free licenses from paid hiring recorded as free', () => {
    expect(m.freemium).toEqual({
      soGratuitas: 2,
      comContratacaoPaga: ['e_freemium'],
      semPlanoMasGratuitoNaFaceta: ['sem_plano'],
      soGratuitoComFonteDeLicenca: 1,
    });
  });
  it('finds the rankings that compare different things', () => {
    expect(m.ranking.categoriasQueMisturamMedidas).toEqual([{ categoria: 'observabilidade', itens: ['b_conta (sem-medida)', 'a_host (host)'] }]);
    expect(m.ranking).toMatchObject({ gruposDeUmItem: 1, facetaSemPeriodo: ['c_dbu'], produtosComMaisDeUmaUnidade: ['f_misto'] });
  });
  it('lists what is charged apart and the products with a single paid plan', () => {
    expect(m.custoAParte).toEqual({ planos: 1, produtos: ['c_dbu'] });
    expect(m.planoUnico).toMatchObject({ produtos: 5, pago: ['a_host', 'b_conta', 'c_dbu'], pagoSemNome: ['a_host', 'b_conta', 'c_dbu'] });
  });
});
