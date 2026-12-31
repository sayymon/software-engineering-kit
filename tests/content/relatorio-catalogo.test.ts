// SPDX-License-Identifier: MIT
import { expect, it } from 'vitest';
import { PORTES_DO_CATALOGO } from '@lib/catalog/schema/porte';
import type { TabelaRow } from '@lib/catalog/schema/tabela';
import { linhasDeNaoUtilizar, medirCatalogo } from '../../tools/relatorio-catalogo/medir';

const nota = (id: string, texto: string, porte: string[] = []) => ({ id, texto, porte });
const linha = (id: string, url: string, extra: Partial<TabelaRow> = {}): TabelaRow => ({
  id,
  nome: id,
  categorias: ['C'],
  url,
  plataformas: [],
  linguagens: [],
  porte: [],
  segmentos: [],
  ...extra,
});

it('lê só as linhas da seção, até o próximo título', () => {
  expect(linhasDeNaoUtilizar('## A\n- x\n### Quando NÃO utilizar\n- um\n- dois\n## B\n- fora')).toEqual(['um', 'dois']);
  expect(linhasDeNaoUtilizar('## A\n- x')).toBeNull();
});

it('conta porte sem distinção, texto repetido, página repetida e repositórios', () => {
  const secao = (t: string) => `### Quando NÃO utilizar\n- ${t}\n`;
  const m = medirCatalogo(
    [nota('a', secao('modelo'), [...PORTES_DO_CATALOGO]), nota('b', secao('modelo')), nota('c', secao('motivo próprio')), nota('d', 'sem seção')],
    [linha('r1', 'https://www.x.dev/'), linha('r2', 'http://x.dev', { porte: [...PORTES_DO_CATALOGO] }), linha('r3', 'https://y.dev')],
    (id) => (id === 'r2' ? 'repositorios-github' : 'outros'),
    2,
  );
  expect(m).toEqual({
    notas: 4,
    linhas: 3,
    todosOsPortes: { notas: 1, linhas: 1 },
    naoUtilizar: { comSecao: 3, textosDistintos: 2, repetidas: [{ linha: 'modelo', vezes: 2 }] },
    mesmaUrl: [['r1', 'r2']],
    repositorios: 1,
  });
});
