// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Role lens of the Catalogo island (spec experiencia-por-papel, Requirement 5): selector, stored role, group and reasons.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { type ControladorDoCatalogo, criarControlador } from '../../site/src/catalog/client/island';
import type { CatalogoApi, FacetasApi } from '../../site/src/catalog/render/catalog-api';
import { CHAVE_PAPEL } from '../../site/src/common/scripts/preferencias';
import textos from '../../site/src/common/i18n/pt-BR.json';

const item = (id: string, tipo: string, facetas: Record<string, string[]>, extra = {}): CatalogoApi['items'][number] => ({
  id,
  tipo,
  nome: id,
  descricao: '',
  url: `/x/${id}/`,
  facetas: { tipo: [tipo], ...facetas },
  ...extra,
});
const motivo = (passo: string, papeis: string[]) => ({ demanda: 'bug', nome: 'Bug', passo, rotulo: `Passo ${passo}`, url: '/flows/bug/', papeis });
const SEG = 'seguranca_papel';
const items = [
  item('semPapel', 'ferramenta', { categorias: ['outra'] }),
  item('umPasso', 'ferramenta', { categorias: ['logs'], papeis: ['dev'] }),
  item('doisPassos', 'ferramenta', { categorias: ['testes'], papeis: ['dev', SEG] }),
  item('skill1', 'skill', { papeis: ['dev'] }),
  item('testes', 'categoria', { papeis: ['dev', SEG] }, { motivosPapel: [motivo('t1', ['dev']), motivo('t2', ['dev', SEG])] }),
  item('logs', 'categoria', { papeis: ['dev'] }, { motivosPapel: [motivo('t1', ['dev'])] }),
];
const faceta = (campo: string, rotulos: Record<string, string> = {}): FacetasApi['facetas'][number] => {
  const valores = [...new Set(items.flatMap((i) => i.facetas[campo] ?? []))];
  return {
    campo,
    tipoValor: 'lista-de-ids',
    aplicavelA: ['ferramenta', 'skill', 'categoria'],
    rotuloChaveI18n: `facet.${campo}`,
    universo: items.length,
    valores: valores.map((valor) => ({ valor, contagem: 1, ...(rotulos[valor] ? { rotulo: rotulos[valor] } : {}) })),
  };
};
const deps = {
  carregarCatalogo: async (): Promise<CatalogoApi> => ({ locale: 'pt-BR', count: items.length, items }),
  carregarFacetas: async (): Promise<FacetasApi> => ({
    locale: 'pt-BR',
    total: items.length,
    campoDeTipo: 'tipo',
    descartadas: {},
    facetas: [faceta('tipo'), faceta('categorias'), faceta('papeis', { dev: 'Dev', [SEG]: 'Segurança' })],
  }),
};

let controlador: ControladorDoCatalogo;
const montar = async (hash = ''): Promise<HTMLElement> => {
  window.history.replaceState(null, '', `/pt-BR/catalog/${hash}`);
  document.body.innerHTML = '<article><div data-island="catalog" hidden></div></article>';
  const raiz = document.querySelector<HTMLElement>('[data-island="catalog"]')!;
  controlador = criarControlador(deps);
  await controlador.montar(raiz, { locale: 'pt-BR', base: '', textos, atrasoDaBusca: 0 });
  return raiz;
};
const seletor = (raiz: HTMLElement) => raiz.querySelector<HTMLSelectElement>('[data-catalog-papel]')!;
const escolher = (raiz: HTMLElement, papel: string): void => {
  seletor(raiz).value = papel;
  seletor(raiz).dispatchEvent(new Event('change'));
};
const ids = (raiz: HTMLElement, onde: string) => [...raiz.querySelectorAll<HTMLElement>(`${onde} li[data-item-id]`)].map((li) => li.dataset.itemId);
const grupo = (raiz: HTMLElement) => raiz.querySelector<HTMLElement>('[data-catalog-nos-passos]')!;

beforeEach(() => window.localStorage.clear());
afterEach(() => controlador.destruir());

describe('role lens of the catalog', () => {
  it('choosing a role filters by the facet and opens the group, tools first and then by number of steps', async () => {
    const raiz = await montar();
    expect(grupo(raiz).hidden).toBe(true);
    escolher(raiz, 'dev');
    expect(window.location.hash).toBe('#papeis=dev');
    expect(grupo(raiz).hidden).toBe(false);
    expect(ids(raiz, '[data-catalog-nos-passos]')).toEqual(['doisPassos', 'umPasso', 'testes', 'logs']);
    expect(ids(raiz, '.catalog-results')).toEqual(['skill1']);
    escolher(raiz, '');
    expect(window.location.hash).toBe('');
    expect(grupo(raiz).hidden).toBe(true);
    expect(ids(raiz, '.catalog-results')).toHaveLength(items.length);
  });

  it('the stored role opens the catalog filtered, with the entity id in the address, and can be cleared', async () => {
    window.localStorage.setItem(CHAVE_PAPEL, 'seguranca');
    const raiz = await montar();
    expect(window.location.hash).toBe(`#papeis=${SEG}`);
    expect(seletor(raiz).value).toBe(SEG);
    raiz.querySelector<HTMLButtonElement>('[data-catalog-clear]')!.click();
    expect(seletor(raiz).value).toBe('');
    expect(ids(raiz, '.catalog-results')).toHaveLength(items.length);
  });

  it('a link that already has a filter is not narrowed by the stored role', async () => {
    window.localStorage.setItem(CHAVE_PAPEL, 'seguranca');
    const raiz = await montar('#categorias=logs');
    expect(window.location.hash).toBe('#categorias=logs');
    expect(seletor(raiz).value).toBe('');
  });

  it('says how many roles are selected when the filter menu chose more than one', async () => {
    const raiz = await montar(`#papeis=dev,${SEG}`);
    expect(seletor(raiz).selectedOptions[0].textContent).toBe('2 papéis');
  });

  it('the summary of a tool says who uses it, in which step and through which category', async () => {
    const raiz = await montar(`#papeis=${SEG}`);
    raiz.querySelector<HTMLAnchorElement>('[data-catalog-open="doisPassos"]')!.click();
    const secao = raiz.querySelector<HTMLElement>('[data-catalog-usada-por]')!;
    expect([...secao.querySelectorAll('summary')].map((s) => s.textContent)).toEqual(['Segurança (1)', 'Dev (2)']);
    expect([...secao.querySelectorAll('details')].map((d) => d.open)).toEqual([true, false]);
    const passo = secao.querySelectorAll('details')[0].querySelector('li')!;
    expect(passo.textContent).toBe('Passo t2 (Bug, pela categoria testes)');
    expect(passo.querySelector('a')!.getAttribute('href')).toBe('/flows/bug/#no=t2&papel=seguranca');
  });

  it('a tool without role has no "used by" section', async () => {
    const raiz = await montar();
    raiz.querySelector<HTMLAnchorElement>('[data-catalog-open="semPapel"]')!.click();
    expect(raiz.querySelector('[data-catalog-usada-por]')).toBeNull();
  });
});
