// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { compor } from '../../site/src/experience/datacenter/composicao';
import type { Estado } from '../../site/src/experience/datacenter/renderer';

const sala = (extra: Partial<Extract<Estado, { nivel: 'sala' }>> = {}): Estado => ({
  nivel: 'sala',
  sala: 'armazenamento',
  racks: [
    { id: 'a', nome: 'A', href: '#a', itens: 3 },
    { id: 'b', nome: 'B', href: '#b', itens: 40 },
  ],
  ...extra,
});

describe('composição da cena', () => {
  it('tem um nome para cada porta e cada rack, com o mesmo endereço da lista', () => {
    const portas = [{ id: 'redes', nome: 'Redes', href: '#sala=redes' }];
    expect(compor({ nivel: 'recepcao', portas }).ancoras.map((a) => [a.id, a.href])).toEqual([['redes', '#sala=redes']]);
    expect(compor(sala()).ancoras.map((a) => a.id)).toEqual(['a', 'b']);
  });

  it('desenha uma unidade por item, e cada unidade do rack aberto leva ao seu item', () => {
    const unidades = [1, 2, 3].map((n) => ({ id: `i${n}`, nome: `Item ${n}`, href: `#i${n}` }));
    const c = compor(sala({ rack: 'a', unidades, item: 'i2' }));
    expect(c.pecas.filter((p) => p.de?.startsWith('i')).map((p) => p.alvo)).toEqual(['#i1', '#i2', '#i3']);
    expect(c.pecas.filter((p) => p.de === 'b' && p.cor === 0x6fd0c0)).toHaveLength(40);
    expect(c.ancoras.map((a) => a.id)).toEqual(expect.arrayContaining(['a', 'i2']));
    expect(c.ancoras).toHaveLength(2);
  });
});
