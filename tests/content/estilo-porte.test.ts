// SPDX-License-Identifier: MIT
import { expect, it } from 'vitest';
import { porteSemDistincao } from '../../tools/validate/checks/estilo';

const nota = (categoria: string, portes: string[], fim = '\n') =>
  ['---', 'tipo: ferramenta', 'categorias:', `  - "[[${categoria}|X]]"`, 'porte:', ...portes.map((p) => `  - ${p}`), 'tags: []', '---', '# X', ''].join(fim);
const todos = ['freelance', 'pequena', 'media', 'grande'];

it('avisa só a ferramenta de DevOps que declara todos os portes, com qualquer fim de linha', () => {
  expect(porteSemDistincao(nota('ci_cd_deploy', todos))).toBe(true);
  expect(porteSemDistincao(nota('ci_cd_deploy', todos, '\r\n'))).toBe(true);
  expect(porteSemDistincao(nota('ci_cd_deploy', todos.slice(1)))).toBe(false);
  expect(porteSemDistincao(nota('ide_ia', todos))).toBe(false);
});
