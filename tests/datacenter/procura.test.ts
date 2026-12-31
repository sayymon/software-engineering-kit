// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { procurar, type RackProcurado } from '@lib/experience/datacenter/procura';
import type { ItemDoGuia } from '@lib/common/guia/busca';

const rack = (sala: RackProcurado['sala'], chave: string, nome: string, id = chave, descricao = ''): RackProcurado => ({ sala, id, chave, nome, descricao });
const racks = [
  rack('armazenamento', 'vector_store', 'Vector store'),
  rack('armazenamento', 'banco_relacional', 'Banco relacional'),
  rack('redes', 'mensageria_streaming', 'Mensageria e streaming'),
  rack('cofre', 'gerenciamento_de_segredos', 'Gerenciamento de segredos'),
  rack('biblioteca', 'tipo-padrao', 'Padrões (A a F)', 'tipo-padrao-1'),
  rack('biblioteca', 'tipo-padrao', 'Padrões (G a Z)', 'tipo-padrao-2'),
];
const item = (id: string, tipo: string, nome: string, categorias: string[] = []): ItemDoGuia => ({
  id,
  tipo,
  nome,
  categorias,
  url: '',
  resumo: '',
  papeis: [],
  grupos: [],
  ref: 0,
});
const itens = [item('postgresql', 'ferramenta', 'PostgreSQL', ['banco_relacional']), item('saga', 'padrao', 'Saga'), item('bug', 'demanda', 'Bug')];

describe('procura da recepção', () => {
  it('entende o jeito comum de pedir, mesmo quando a categoria só tem nome em inglês', () => {
    expect(procurar('banco para vetores', racks)[0]).toMatchObject({ rack: 'vector_store' });
    expect(procurar('preciso de uma fila de mensagens', racks)[0]).toMatchObject({ sala: 'redes' });
    expect(procurar('guardar senhas e tokens', racks)[0]).toMatchObject({ sala: 'cofre' });
  });

  it('acha o item pelo nome e diz em que rack ele está, pela chave da categoria', () => {
    expect(procurar('onde fica o PostgreSQL?', racks, itens)[0]).toEqual({
      sala: 'armazenamento',
      rack: 'banco_relacional',
      item: 'postgresql',
      nome: 'PostgreSQL',
    });
    expect(procurar('saga', racks, itens)[0]).toMatchObject({ sala: 'biblioteca', rack: 'tipo-padrao', item: 'saga' });
  });

  it('responde uma vez por categoria e não inventa lugar', () => {
    expect(procurar('padrões', racks)).toHaveLength(1);
    expect(procurar('bug', racks, itens)).toEqual([]);
    expect(procurar('xyzzy', racks, itens)).toEqual([]);
    expect(procurar('', racks, itens)).toEqual([]);
  });
});
