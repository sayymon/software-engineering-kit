// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { acima, ler, resolver, serializar, type RackDoEndereco } from '@lib/experience/datacenter/estado';

const racks: RackDoEndereco[] = [
  { id: 'banco_relacional', chave: 'banco_relacional', itens: ['postgresql', 'tabela:mysql'] },
  { id: 'busca-1', chave: 'busca', itens: ['a'] },
  { id: 'busca-2', chave: 'busca', itens: ['b'] },
];
const abrir = (hash: string, lista = racks) => resolver(ler(hash), (s) => (s === 'armazenamento' ? lista : []));
const semItens = racks.map(({ id, chave }) => ({ id, chave }));

describe('endereço do data center', () => {
  it('ida e volta, com dois pontos no id', () => {
    const lugar = { sala: 'armazenamento', rack: 'banco_relacional', item: 'tabela:mysql' } as const;
    expect(abrir(`#${serializar(lugar)}`)).toEqual({ lugar, perdido: false });
    expect(abrir('')).toEqual({ lugar: {}, perdido: false });
  });
  it('o que não existe cai no nível anterior e avisa', () => {
    expect(abrir('#sala=porao')).toEqual({ lugar: {}, perdido: true });
    expect(abrir('#rack=banco_relacional')).toEqual({ lugar: {}, perdido: true });
    expect(abrir('#sala=armazenamento&rack=sumiu&item=x')).toEqual({ lugar: { sala: 'armazenamento' }, perdido: true });
    expect(abrir('#sala=armazenamento&rack=banco_relacional&item=sumiu')).toEqual({
      lugar: { sala: 'armazenamento', rack: 'banco_relacional' },
      perdido: true,
    });
    expect(abrir('#sala=armazenamento&item=x')).toEqual({ lugar: { sala: 'armazenamento' }, perdido: true });
  });
  it('categoria que se dividiu, ou voltou a ser um rack só, ainda abre pelo link antigo', () => {
    expect(abrir('#sala=armazenamento&rack=busca').lugar.rack).toBe('busca-1');
    expect(abrir('#sala=armazenamento&rack=busca&item=b').lugar.rack).toBe('busca-2');
    expect(abrir('#sala=armazenamento&rack=busca-1&item=b')).toEqual({ lugar: { sala: 'armazenamento', rack: 'busca-2', item: 'b' }, perdido: false });
    expect(abrir('#sala=armazenamento&rack=banco_relacional-3').lugar.rack).toBe('banco_relacional');
  });
  it('antes de baixar os itens, o item pedido é mantido', () => {
    expect(abrir('#sala=armazenamento&rack=busca-1&item=b', semItens)).toEqual({
      lugar: { sala: 'armazenamento', rack: 'busca-1', item: 'b' },
      perdido: false,
    });
  });
  it('sobe um nível por vez', () => {
    const rack = acima({ sala: 'ia', rack: 'r', item: 'i' });
    expect(rack).toEqual({ sala: 'ia', rack: 'r' });
    expect(acima(rack)).toEqual({ sala: 'ia' });
    expect(acima(acima(rack))).toEqual({});
  });
});
