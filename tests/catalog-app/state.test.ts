// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Fragmento_de_Estado of the Catalogo island (Requirements 11.8, 11.9, 15.10): the hash reproduces the Filters,
// unknown Campos/valores fall out of the canonical form, and writing never reloads (only pushState/replaceState).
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
} from '../../site/src/catalog/client/state';

const modelo: ModeloDoEstado = {
  campoDeTipo: 'tipo',
  facetas: [
    { campo: 'tipo', valores: ['ferramenta', 'padrao', 'licenca'] },
    { campo: 'categorias', valores: ['teste', 'devops'] },
    { campo: 'linguagens', valores: ['ts', 'py'] },
    { campo: 'mantenedor', valores: ['a,b', 'c'] },
  ],
};

beforeEach(() => {
  window.history.replaceState(null, '', '/pt-BR/catalog/');
});

describe('lerEstado', () => {
  it('lê q e as facetas com OU interno (vírgula)', () => {
    const e = lerEstado('#q=git&tipo=ferramenta,padrao&categorias=devops', modelo);
    expect(e.busca).toBe('git');
    expect(e.facetas).toEqual({ tipo: ['ferramenta', 'padrao'], categorias: ['devops'] });
  });

  it('ignora Campos e valores desconhecidos e mantém o resto', () => {
    const e = lerEstado('#q=x&desconhecido=1&tipo=zzz,ferramenta', modelo);
    expect(e.busca).toBe('x');
    expect(e.facetas).toEqual({ tipo: ['ferramenta'] });
  });

  it('decodifica q com espaços e acentos', () => {
    expect(lerEstado(`#q=${encodeURIComponent('á é git')}`, modelo).busca).toBe('á é git');
  });

  it('decodifica vírgula dentro de um valor (ficou %2C no fragmento)', () => {
    const e = lerEstado(`#mantenedor=${encodeURIComponent('a,b')},c`, modelo);
    expect(e.facetas).toEqual({ mantenedor: ['a,b', 'c'] });
  });

  it('chave sem valor e fragmento vazio dão o estado vazio', () => {
    expect(lerEstado('', modelo)).toEqual(estadoVazio());
    expect(lerEstado('#', modelo)).toEqual(estadoVazio());
    expect(lerEstado('#tipo', modelo)).toEqual(estadoVazio());
    expect(lerEstado('#q=%20%20', modelo)).toEqual(estadoVazio());
  });

  it('serializa na forma canônica (ordem publicada) independente da ordem do hash', () => {
    const e = lerEstado('#categorias=devops,teste&tipo=padrao,ferramenta', modelo);
    expect(serializarEstado(e, modelo)).toBe('tipo=ferramenta,padrao&categorias=teste,devops');
  });

  it('faz round trip de busca e facetas', () => {
    const e = lerEstado(`#q=${encodeURIComponent('git hub')}&tipo=ferramenta`, modelo);
    expect(lerEstado(serializarEstado(e, modelo), modelo)).toEqual(e);
  });

  it('normalizar deduplica, ordena pela publicação e apaga listas vazias', () => {
    const e = normalizarEstado({ busca: '   ', facetas: { tipo: ['padrao', 'ferramenta', 'padrao'], linguagens: [] } }, modelo);
    expect(e.busca).toBeUndefined();
    expect(e.facetas).toEqual({ tipo: ['ferramenta', 'padrao'] });
  });
});

describe('escreverEstado / atualizarEstado', () => {
  it('escreve com replace e push sem recarregar', () => {
    escreverEstado(modelo, { busca: 'git' }, 'replace', window);
    expect(window.location.hash).toBe('#q=git');
    escreverEstado(modelo, { busca: 'git', facetas: { tipo: ['ferramenta'] } }, 'push', window);
    expect(window.location.hash).toBe('#q=git&tipo=ferramenta');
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
    escreverEstado(modelo, { busca: 'git', facetas: { tipo: ['ferramenta'] } }, 'replace', window);
    const e = atualizarEstado(modelo, { facetas: { tipo: ['ferramenta'], categorias: ['teste'] } }, 'push', window);
    expect(e.busca).toBe('git');
    expect(e.facetas).toEqual({ tipo: ['ferramenta'], categorias: ['teste'] });
    expect(window.location.hash).toBe('#q=git&tipo=ferramenta&categorias=teste');
  });

  it('atualizarEstado limpa a busca com undefined e mantém as facetas', () => {
    escreverEstado(modelo, { busca: 'git', facetas: { tipo: ['ferramenta'] } }, 'replace', window);
    const e = atualizarEstado(modelo, { busca: undefined }, 'replace', window);
    expect(e.busca).toBeUndefined();
    expect(e.facetas).toEqual({ tipo: ['ferramenta'] });
    expect(window.location.hash).toBe('#tipo=ferramenta');
  });

  it('atualizarEstado com facetas vazias limpa todos os Filtros', () => {
    escreverEstado(modelo, { facetas: { tipo: ['ferramenta'], categorias: ['teste'] } }, 'replace', window);
    expect(atualizarEstado(modelo, { facetas: {} }, 'push', window)).toEqual(estadoVazio());
    expect(window.location.hash).toBe('');
  });

  it('lerDaUrl lê o estado corrente da janela', () => {
    window.history.replaceState(null, '', '/pt-BR/catalog/#tipo=ferramenta');
    expect(lerDaUrl(modelo, window)).toEqual({ facetas: { tipo: ['ferramenta'] } });
  });
});

describe('valores de porte que mudaram de nome', () => {
  const modelo = { campoDeTipo: 'tipo', facetas: [{ campo: 'porte', valores: ['freelance', 'pequena', 'media', 'grande'] }] };
  it('um link salvo com o nome antigo, ou com startup, continua filtrando', () => {
    expect(lerEstado('#porte=pessoa-fisica,grande', modelo).facetas).toEqual({ porte: ['freelance', 'grande'] });
    expect(lerEstado('#porte=startup', modelo).facetas).toEqual({ porte: ['pequena'] });
    expect(lerEstado('#porte=startup,pequena', modelo).facetas).toEqual({ porte: ['pequena'] });
  });
});
