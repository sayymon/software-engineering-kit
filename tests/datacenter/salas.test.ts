// SPDX-License-Identifier: MIT
import { describe, expect, it } from 'vitest';
import { EXCECOES, lugarDoItem, problemasDoMapa, SALA_DO_GRUPO, salaDaCategoria } from '@lib/experience/datacenter/salas';

const excecoes = Object.values(EXCECOES).flat();
const base = excecoes.map((id) => ({ id, grupo: 'Bibliotecas' }));

describe('mapa das salas', () => {
  it('a sala vem do grupo, e a exceção vence o grupo', () => {
    expect(salaDaCategoria('banco_relacional', 'Dados e bancos')).toBe('armazenamento');
    expect(salaDaCategoria('vector_store', 'IA aplicada (modelos, RAG, evals)')).toBe('armazenamento');
    expect(salaDaCategoria('nova', 'Grupo novo')).toBeUndefined();
    expect(salaDaCategoria('nova', 'constructor')).toBeUndefined();
  });

  it('aponta grupo sem sala e exceção sem categoria', () => {
    expect(problemasDoMapa(base)).toEqual([]);
    expect(problemasDoMapa([...base, { id: 'nova', grupo: 'Grupo novo' }])).toEqual([expect.stringContaining('"Grupo novo" não tem sala')]);
    expect(problemasDoMapa(base.slice(1))).toEqual([expect.stringContaining(`"${excecoes[0]}" não é uma categoria`)]);
  });
});

describe('lugar de um item', () => {
  const grupos: Record<string, string> = { banco_relacional: 'Dados e bancos', agente_codigo: 'Desenvolvimento e entrega' };
  const lugar = (tipo: string, categorias: string[] = []) => lugarDoItem(tipo, categorias, (c) => grupos[c]);

  it('ferramenta vai para o rack da primeira categoria', () => {
    expect(lugar('ferramenta', ['agente_codigo', 'banco_relacional'])).toEqual({ sala: 'coworking', chave: 'agente_codigo' });
    expect(lugar('ferramenta', ['sumiu', 'banco_relacional'])).toEqual({ sala: 'armazenamento', chave: 'banco_relacional' });
  });
  it('conceito, guia e stack vão pelo tipo, mesmo com categoria', () => {
    expect(lugar('padrao', ['banco_relacional'])).toEqual({ sala: 'biblioteca', chave: 'tipo-padrao' });
    expect(lugar('guia-pratico', ['banco_relacional'])?.sala).toBe('aprendizagem');
    expect(lugar('stack', ['banco_relacional'])?.sala).toBe('coworking');
  });
  it('modelo sem categoria fica na estante do tipo, e empresa não tem lugar', () => {
    expect(lugar('modelo')).toEqual({ sala: 'ia', chave: 'tipo-modelo' });
    for (const tipo of ['empresa', 'caso-de-uso', 'funcionalidade', 'hub', 'fonte-guia', 'demanda']) expect(lugar(tipo, ['banco_relacional'])).toBeUndefined();
  });
  it('todo grupo do mapa tem uma sala conhecida', () => {
    for (const [grupo, sala] of Object.entries(SALA_DO_GRUPO)) expect(salaDaCategoria('x', grupo)).toBe(sala);
  });
});
