// SPDX-License-Identifier: MIT
// The smoke check of the static API (tools/preview/api.ts) against planted builds: a valid file passes, and an
// undeclared field, a wrong type, a missing field and a path no endpoint declares each fail (ADR 0005, Requirement 6).
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { validarApi } from '../../tools/preview/api';

const schemaDir = join(__dirname, '..', '..', 'schema', 'api');
const index = {
  locale: 'pt-BR',
  count: 1,
  items: [{ id: 'a', tipo: 'ferramenta', layer: 'tools', nome: 'A', descricao: '', url: '/pt-BR/tools/a/', fallback: false }],
};
let pasta: string | undefined;

function build(arquivos: Record<string, unknown>): string {
  pasta = mkdtempSync(join(tmpdir(), 'kit-api-'));
  for (const [caminho, json] of Object.entries(arquivos)) {
    const alvo = join(pasta, 'pt-BR', 'api', caminho);
    mkdirSync(dirname(alvo), { recursive: true });
    writeFileSync(alvo, typeof json === 'string' ? json : JSON.stringify(json));
  }
  return pasta;
}

afterEach(() => {
  if (pasta) rmSync(pasta, { recursive: true, force: true });
  pasta = undefined;
});

describe('contrato da API estática no smoke', () => {
  it('arquivo dentro do schema passa', () => {
    const r = validarApi(build({ 'index.json': index }), ['pt-BR'], schemaDir);
    expect(r.erros).toEqual([]);
    expect(r.validados.get('index')).toBe(1);
  });

  it('campo que o contrato não declara falha (schema fechado)', () => {
    const r = validarApi(build({ 'index.json': { ...index, novo: 1 } }), ['pt-BR'], schemaDir);
    expect(r.erros.join()).toMatch(/index\.json: fora do schema index v1: .*\(novo\)/);
  });

  it('tipo errado e campo ausente falham', () => {
    const { count: _sem, ...semCount } = index;
    expect(validarApi(build({ 'index.json': { ...index, count: '1' } }), ['pt-BR'], schemaDir).erros).toHaveLength(1);
    expect(validarApi(build({ 'index.json': semCount }), ['pt-BR'], schemaDir).erros).toHaveLength(1);
  });

  it('caminho que nenhum endpoint declara falha', () => {
    const r = validarApi(build({ 'index.json': index, 'novo/endpoint.json': {} }), ['pt-BR'], schemaDir);
    expect(r.erros).toEqual(['pt-BR api/novo/endpoint.json: nenhum endpoint declara este caminho (tools/schema/api.ts)']);
  });

  it('JSON inválido falha', () => {
    expect(validarApi(build({ 'index.json': '{' }), ['pt-BR'], schemaDir).erros.join()).toMatch(/não é JSON/);
  });

  describe('fluxo: partes do guia seguem schema/flows.schema.json, o resto é fechado aqui', () => {
    // The smallest valid flow: one lane, nothing computed. Built from the published shape, not from the build.
    const raia = {
      id: 'x_orq',
      nome: 'Orquestração',
      demanda: 'x',
      responsabilidade: 'Conduzir',
      cor: '#607D8B',
      orquestradora: true,
    };
    const fluxo = {
      id: 'x',
      tipo: 'demanda',
      locale: 'pt-BR',
      nome: 'X',
      sigla: null,
      biblioteca: false,
      nivel: 'execucao',
      filhas: [],
      pais: [],
      raias: [raia],
      decisoes: [],
      playbooks: [],
      fallback: false,
      perguntas: {},
      comuns: { decisoes: [], playbooks: [] },
      diagrams: {},
      papeis: [],
      nos: [],
      dados: {},
      ritos: {},
      externos: {},
      skills: {},
    };
    const erros = (json: unknown) => validarApi(build({ 'flows/x.json': json }), ['pt-BR'], schemaDir).erros;

    it('fluxo dentro do contrato passa', () => {
      expect(erros(fluxo)).toEqual([]);
    });

    it('campo que o guia não declara numa raia falha pelo $ref ao schema do guia', () => {
      expect(erros({ ...fluxo, raias: [{ ...raia, inventado: 1 }] }).join()).toMatch(/flows\/x\.json: fora do schema flow v1: \/raias\/0/);
    });

    it('campo novo numa parte calculada pelo site falha (fechada em lib/flows/api.ts)', () => {
      expect(erros({ ...fluxo, comuns: { ...fluxo.comuns, extra: [] } }).join()).toMatch(/\(extra\)/);
    });

    it('o schema publicado aponta para o $id do schema do guia', () => {
      const guia = JSON.parse(readFileSync(join(schemaDir, '..', 'flows.schema.json'), 'utf8')) as { $id: string };
      expect(readFileSync(join(schemaDir, 'flow.v1.json'), 'utf8')).toContain(`"$ref": "${guia.$id}#/$defs/Raia"`);
    });
  });
});
