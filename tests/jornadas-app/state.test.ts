// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Fragmento_de_Estado of the Jornadas island (Requirements 12.5, 12.6, 15.10): the hash reproduces the Filtros,
// unknown emissor/area values fall out of the canonical form, and writing never reloads (only pushState/replaceState).
import { beforeEach, describe, expect, it } from 'vitest';
import {
  atualizarEstado,
  escreverEstado,
  estadoVazio,
  lerDaUrl,
  lerEstado,
  normalizarEstado,
  serializarEstado,
  type ModeloDoEstado,
} from '../../site/src/journeys/client/state';

const modelo: ModeloDoEstado = {
  emissores: ['Amazon Web Services', 'Microsoft', 'Scrum.org'],
  areas: ['Era IA: meia-vida ~6 meses', 'Fundamentos: meia-vida 10+ anos'],
};

beforeEach(() => {
  window.history.replaceState(null, '', '/pt-BR/journeys/');
});

describe('lerEstado', () => {
  it('lê a busca, o emissor e a área', () => {
    const e = lerEstado('#q=git&emissor=Microsoft&area=Fundamentos: meia-vida 10+ anos', modelo);
    expect(e.busca).toBe('git');
    expect(e.emissor).toBe('Microsoft');
    expect(e.area).toBe('Fundamentos: meia-vida 10+ anos');
  });

  it('ignora valores que a página não oferece e mantém o resto', () => {
    const e = lerEstado('#q=x&emissor=Desconhecido&area=Era IA: meia-vida ~6 meses', modelo);
    expect(e.busca).toBe('x');
    expect(e.emissor).toBeUndefined();
    expect(e.area).toBe('Era IA: meia-vida ~6 meses');
  });

  it('decodifica busca com espaços e acentos, e emissor com espaços', () => {
    const e = lerEstado(`#q=${encodeURIComponent('á é git')}&emissor=${encodeURIComponent('Amazon Web Services')}`, modelo);
    expect(e.busca).toBe('á é git');
    expect(e.emissor).toBe('Amazon Web Services');
  });

  it('chave sem valor, fragmento vazio e busca de espaços dão o estado vazio', () => {
    expect(lerEstado('', modelo)).toEqual(estadoVazio());
    expect(lerEstado('#', modelo)).toEqual(estadoVazio());
    expect(lerEstado('#q', modelo)).toEqual(estadoVazio());
    expect(lerEstado('#q=%20%20', modelo)).toEqual(estadoVazio());
  });

  it('lê e escreve os filtros de formação, e descarta o que a página não oferece', () => {
    const comFormacao: ModeloDoEstado = { ...modelo, formacao: { nivel: ['mestrado'], pais: ['US'], modalidade: ['online'] } };
    const e = lerEstado('#modalidade=online&nivel=mestrado&pais=ZZ', comFormacao);
    expect(e).toEqual({ nivel: 'mestrado', modalidade: 'online' });
    expect(serializarEstado(e, comFormacao)).toBe('nivel=mestrado&modalidade=online');
    expect(lerEstado('#nivel=mestrado', modelo)).toEqual({});
  });

  it('serializa na forma canônica (q, emissor, área) independente da ordem do hash', () => {
    const e = lerEstado('#area=Fundamentos: meia-vida 10+ anos&emissor=Scrum.org&q=aws', modelo);
    expect(serializarEstado(e, modelo)).toBe(`q=aws&emissor=${encodeURIComponent('Scrum.org')}&area=${encodeURIComponent('Fundamentos: meia-vida 10+ anos')}`);
  });

  it('faz round trip do estado', () => {
    const e = lerEstado(`#q=${encodeURIComponent('git hub')}&emissor=Microsoft`, modelo);
    expect(lerEstado(serializarEstado(e, modelo), modelo)).toEqual(e);
  });

  it('normalizar apaga espaços e valores desconhecidos', () => {
    const e = normalizarEstado({ busca: '   ', emissor: 'Ninguém', area: 'Fundamentos: meia-vida 10+ anos' }, modelo);
    expect(e.busca).toBeUndefined();
    expect(e.emissor).toBeUndefined();
    expect(e.area).toBe('Fundamentos: meia-vida 10+ anos');
  });
});

describe('escreverEstado / atualizarEstado', () => {
  it('escreve com replace e push sem recarregar', () => {
    escreverEstado(modelo, { busca: 'git' }, 'replace', window);
    expect(window.location.hash).toBe('#q=git');
    escreverEstado(modelo, { busca: 'git', emissor: 'Microsoft' }, 'push', window);
    expect(window.location.hash).toBe('#q=git&emissor=Microsoft');
  });

  it('nada a escrever quando o fragmento já é igual', () => {
    escreverEstado(modelo, { busca: 'git' }, 'replace', window);
    expect(escreverEstado(modelo, { busca: 'git' }, 'push', window)).toBe(false);
  });

  it('apaga o fragmento quando o estado volta ao vazio', () => {
    escreverEstado(modelo, { busca: 'git' }, 'replace', window);
    expect(escreverEstado(modelo, estadoVazio(), 'replace', window)).toBe(true);
    expect(window.location.hash).toBe('');
  });

  it('atualizarEstado mescla com o estado corrente e devolve o estado normalizado', () => {
    escreverEstado(modelo, { busca: 'git', emissor: 'Microsoft' }, 'replace', window);
    const e = atualizarEstado(modelo, { area: 'Era IA: meia-vida ~6 meses' }, 'push', window);
    expect(e.busca).toBe('git');
    expect(e.emissor).toBe('Microsoft');
    expect(e.area).toBe('Era IA: meia-vida ~6 meses');
    expect(window.location.hash).toBe(`#q=git&emissor=Microsoft&area=${encodeURIComponent('Era IA: meia-vida ~6 meses')}`);
  });

  it('atualizarEstado limpa um campo com undefined e mantém o resto', () => {
    escreverEstado(modelo, { busca: 'git', emissor: 'Microsoft' }, 'replace', window);
    const e = atualizarEstado(modelo, { busca: undefined }, 'replace', window);
    expect(e.busca).toBeUndefined();
    expect(e.emissor).toBe('Microsoft');
    expect(window.location.hash).toBe('#emissor=Microsoft');
  });

  it('lerDaUrl lê o estado corrente da janela', () => {
    window.history.replaceState(null, '', '/pt-BR/journeys/#emissor=Scrum.org');
    expect(lerDaUrl(modelo, window)).toEqual({ emissor: 'Scrum.org' });
  });
});
