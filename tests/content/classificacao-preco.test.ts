// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { agruparPorPreco, classificar, compararPreco } from '@lib/catalog/precos/classificacao-preco';
import { Plano as PlanoSchema, type Plano } from '@lib/catalog/schema/planos';
import { itensDaCategoria } from '../../site/src/catalog/render/preco';

const base = { fonte: 'https://exemplo.dev/precos', data: '2026-11-30' };
const pago = (valorUSD: number, unidade: Plano['unidade'], cobranca: Plano['cobranca'] = 'assinatura'): Plano => ({ cobranca, valorUSD, unidade, ...base });
const gratis: Plano = { cobranca: 'gratuito', valorUSD: 0, ...base };

describe('classificacao por preco', () => {
  it('distingue gratuito, pago e nao verificado', () => {
    expect(classificar([gratis]).classe).toBe('gratuito');
    expect(classificar([pago(20, 'usuario-mes')]).classe).toBe('pago');
    expect(classificar(undefined).classe).toBe('nao-verificado');
    expect(classificar([]).classe).toBe('nao-verificado');
  });

  it('separa gratuito com camada paga e guarda o menor plano pago', () => {
    const c = classificar([gratis, pago(20, 'usuario-mes'), pago(10, 'usuario-mes')]);
    expect(c).toEqual({ classe: 'gratuito-com-pago', menor: { valorUSD: 10, unidade: 'usuario-mes' } });
    expect(classificar([gratis, { ...gratis, nome: 'outro' }]).classe).toBe('gratuito');
    const g = agruparPorPreco([{ item: 'x', preco: c }, { item: 'f', preco: classificar([gratis]) }], (v) => v);
    expect(g.gratuito.map((i) => i.item)).toEqual(['f']);
    expect(g.gratuitoComPago.map((i) => i.item)).toEqual(['x']);
  });

  it('ignora plano pago com valor 0 ao escolher o menor plano pago', () => {
    expect(classificar([gratis, pago(0, '1m-tokens', 'por-uso')])).toEqual({ classe: 'gratuito' });
  });

  it('usa o menor plano pago da mesma unidade', () => {
    expect(classificar([pago(30, 'mes'), pago(10, 'mes'), pago(1, 'ano')]).menor).toEqual({ valorUSD: 10, unidade: 'mes' });
  });

  it('sem plano, o produto fica nao verificado', () => {
    expect(classificar(undefined).classe).toBe('nao-verificado');
    expect(classificar([]).classe).toBe('nao-verificado');
  });

  it('nao compara valores de unidades diferentes', () => {
    expect(compararPreco(classificar([pago(5, 'mes')]), classificar([pago(1, 'hora', 'por-uso')]))).toBeNull();
    expect(compararPreco(classificar([pago(5, 'mes')]), classificar([pago(8, 'mes')]))).toBeLessThan(0);
    expect(compararPreco(classificar([gratis]), classificar([pago(8, 'mes')]))).toBeNull();
  });

  it('agrupa e ordena do mais barato dentro da unidade', () => {
    const itens = [
      { item: 'c', preco: classificar([pago(30, 'mes')]) },
      { item: 'a', preco: classificar([pago(9, 'mes')]) },
      { item: 'h', preco: classificar([pago(2, 'hora', 'por-uso')]) },
      { item: 'f', preco: classificar([gratis]) },
      { item: 'n', preco: classificar(undefined) },
    ];
    const g = agruparPorPreco(itens, (x) => x);
    expect(g.gratuito.map((i) => i.item)).toEqual(['f']);
    expect(g.naoVerificado.map((i) => i.item)).toEqual(['n']);
    expect(g.pago.map((u) => [u.unidade, u.itens.map((i) => i.item)])).toEqual([['mes', ['a', 'c']], ['hora', ['h']]]);
  });

  it('aceita inclui como lista de chave e valor e recusa item incompleto', () => {
    const ok = PlanoSchema.safeParse({ ...gratis, inclui: [{ chave: 'requisicoes', valor: '50 por mês' }] });
    expect(ok.success).toBe(true);
    expect(PlanoSchema.safeParse({ ...gratis, inclui: [{ chave: 'requisicoes' }] }).success).toBe(false);
    expect(PlanoSchema.safeParse({ ...gratis, inclui: [] }).success).toBe(false);
  });
});

describe('itens da categoria (spec lacunas-por-papel, DO3)', () => {
  it('lista quem declara a categoria, e não quem só cita no corpo', () => {
    const nota = (id: string, categorias: string[]) => ({ page: { id, tipo: 'ferramenta', nome: id, route: `tools/catalog/${id}`, entity: { data: { categorias } } } });
    const ctx = {
      locale: 'pt-BR',
      href: (r: string) => `/${r}/`,
      index: { inbound: () => [nota('declara', ['[[iac|IaC]]']), nota('so_cita', ['[[ide_ia|IDE]]'])] },
      rowsByCategory: new Map([['IaC', [{ id: 'linha', nome: 'Linha' }]]]),
    };
    const refs = itensDaCategoria(ctx as never, { id: 'iac' } as never, ['IaC']).map((i) => i.item.ref);
    expect(refs).toEqual(['[[declara]]', 'tabela:linha']);
  });
});
