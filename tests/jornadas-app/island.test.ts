// SPDX-License-Identifier: MIT
// @vitest-environment jsdom
// Island `data-island="jornadas"` of the Area Jornadas_e_Competencias (Requirements 12.5, 12.6, 12.8): the Filtros
// (texto, emissor, área) filter the server-rendered groups in place, the counters "N de M" update without reload,
// the "nenhum item" line appears per group, and the Fragmento_de_Estado reproduces the result (Back re-renders).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { criarControlador, type ControladorDasJornadas } from '../../site/src/journeys/client/island';

const esperar = (ms = 20): Promise<void> => new Promise((r) => setTimeout(r, ms));

/**
 * Static content of the page as the server renders it (render/layers.ts): the hidden island mount, three sections
 * with their counters, and the items with the `data-*` attributes the island reads. Hand-written fixture, no data.
 */
const PAGINA = `<article>
  <div data-island="jornadas" data-jornadas-root hidden></div>
  <section class="block" data-jornadas-secao="jornadas" data-jornadas-total="2">
    <h2>Jornadas <span class="count" data-jornadas-count>2 itens</span></h2>
    <article class="variant" data-jornadas-item data-tipo="jornada" data-q="jornada um dailies planning">J1</article>
    <article class="variant" data-jornadas-item data-tipo="jornada" data-q="jornada dois requisitos">J2</article>
  </section>
  <section class="block" data-jornadas-secao="competencias" data-jornadas-total="2">
    <h2>Competências <span class="count" data-jornadas-count>2 itens</span></h2>
    <article class="variant" data-jornadas-item data-tipo="competencia" data-area="Fundamentos" data-q="fundamentos logica algoritmos">C1</article>
    <article class="variant" data-jornadas-item data-tipo="competencia" data-area="Era IA" data-q="era ia agentes">C2</article>
  </section>
  <section class="block" data-jornadas-secao="certificacoes" data-jornadas-total="3">
    <h2>Certificações <span class="count" data-jornadas-count>3 itens</span></h2>
    <ul class="cards jornadas-certs">
      <li data-jornadas-item data-tipo="certificacao" data-emissor="AWS" data-q="aws cloud practitioner">A1</li>
      <li data-jornadas-item data-tipo="certificacao" data-emissor="AWS" data-q="aws solutions architect">A2</li>
      <li data-jornadas-item data-tipo="certificacao" data-emissor="Scrum.org" data-q="professional scrum master">A3</li>
    </ul>
  </section>
</article>`;

let controlador: ControladorDasJornadas | undefined;

beforeEach(() => {
  window.history.replaceState(null, '', '/pt-BR/journeys/');
  document.body.innerHTML = PAGINA;
});

afterEach(() => {
  controlador?.destruir();
  controlador = undefined;
});

async function montarIlha(): Promise<HTMLElement> {
  controlador?.destruir();
  const raiz = document.querySelector<HTMLElement>('[data-island="jornadas"]')!;
  controlador = criarControlador();
  await controlador.montar(raiz, { locale: 'pt-BR', base: '', atrasoDaBusca: 0 });
  return raiz;
}

const visiveis = (): string[] => [...document.querySelectorAll<HTMLElement>('[data-jornadas-item]')].filter((i) => !i.hidden).map((i) => i.textContent ?? '');

const contador = (secao: string): string => document.querySelector(`[data-jornadas-secao="${secao}"] [data-jornadas-count]`)!.textContent ?? '';
const vazioDa = (secao: string): HTMLElement => document.querySelector(`[data-jornadas-secao="${secao}"] [data-jornadas-vazio]`)!;

async function buscar(raiz: HTMLElement, texto: string): Promise<void> {
  const buscaEl = raiz.querySelector<HTMLInputElement>('[data-jornadas-search]')!;
  buscaEl.value = texto;
  buscaEl.dispatchEvent(new Event('input'));
  await esperar();
}

async function selecionar(_raiz: HTMLElement, campo: string, valor: string): Promise<void> {
  const s = document.querySelector<HTMLSelectElement>(`[data-jornadas-select="${campo}"]`)!;
  s.value = valor;
  s.dispatchEvent(new Event('change'));
}

describe('montagem', () => {
  it('mostra a ilha, os controles e os contadores "N de M" de cada grupo e o total', async () => {
    const raiz = await montarIlha();
    expect(raiz.hidden).toBe(false);
    expect(visiveis()).toHaveLength(7);
    expect(contador('jornadas')).toBe('2 de 2');
    expect(contador('competencias')).toBe('2 de 2');
    expect(contador('certificacoes')).toBe('3 de 3');
    expect(raiz.querySelector('[data-jornadas-count]')!.textContent).toBe('7 de 7');
    expect(document.querySelector<HTMLButtonElement>('[data-jornadas-clear]')!.hidden).toBe(true);
    for (const s of ['jornadas', 'competencias', 'certificacoes']) expect(vazioDa(s).hidden).toBe(true);
    // The two selects offer the values the page knows (Requirement 12.5).
    expect([...document.querySelectorAll('[data-jornadas-select="emissor"] option')].map((o) => o.textContent)).toEqual([
      'Todos os emissores',
      'AWS',
      'Scrum.org',
    ]);
    expect([...document.querySelectorAll('[data-jornadas-select="area"] option')].map((o) => o.textContent)).toEqual([
      'Todas as áreas',
      'Era IA',
      'Fundamentos',
    ]);
  });

  it('o hash da URL reproduz o resultado: abre já filtrado e canônico', async () => {
    window.history.replaceState(null, '', `/pt-BR/journeys/#q=aws&emissor=Desconhecido&lixo=1`);
    const raiz = await montarIlha();
    expect(window.location.hash).toBe('#q=aws'); // desconhecido caiu fora
    expect(visiveis()).toEqual(['A1', 'A2']);
    expect(raiz.querySelector('[data-jornadas-count]')!.textContent).toBe('2 de 7');
  });

  it('destruir devolve a página ao estado do servidor (ilha oculta, itens e contadores originais)', async () => {
    const raiz = await montarIlha();
    await buscar(raiz, 'aws');
    controlador?.destruir();
    expect(raiz.hidden).toBe(true);
    expect(raiz.children).toHaveLength(0);
    expect(document.querySelector('.atalho')).toBeNull();
    expect(visiveis()).toHaveLength(7);
    expect(contador('jornadas')).toBe('2 itens');
    expect(contador('certificacoes')).toBe('3 itens');
    for (const s of ['jornadas', 'competencias', 'certificacoes'])
      expect(document.querySelector(`[data-jornadas-secao="${s}"] [data-jornadas-vazio]`)).toBeNull();
  });
});

describe('Filtros (Requirement 12.5, 12.6)', () => {
  it('busca por substring sobre nome/descrição, sem caixa nem acentos, com debounce', async () => {
    const raiz = await montarIlha();
    await buscar(raiz, 'AWS');
    expect(window.location.hash).toBe('#q=AWS');
    expect(visiveis()).toEqual(['A1', 'A2']);
    expect(contador('jornadas')).toBe('0 de 2');
    expect(vazioDa('jornadas').hidden).toBe(false);
    expect(vazioDa('jornadas').textContent).toBe('Nenhum item atende aos filtros.');
    expect(contador('certificacoes')).toBe('2 de 3');
    await buscar(raiz, '');
    expect(window.location.hash).toBe('');
    expect(visiveis()).toHaveLength(7);
  });

  it('emissor filtra só as certificações: jornadas e competências seguem visíveis', async () => {
    const raiz = await montarIlha();
    await selecionar(raiz, 'emissor', 'AWS');
    expect(window.location.hash).toBe('#emissor=AWS');
    expect(visiveis()).toEqual(['J1', 'J2', 'C1', 'C2', 'A1', 'A2']);
    expect(contador('jornadas')).toBe('2 de 2');
    expect(contador('certificacoes')).toBe('2 de 3');
    expect(vazioDa('jornadas').hidden).toBe(true);
    expect(raiz.querySelector('[data-jornadas-count]')!.textContent).toBe('6 de 7');
  });

  it('área filtra só as competências', async () => {
    const raiz = await montarIlha();
    await selecionar(raiz, 'area', 'Era IA');
    expect(window.location.hash).toBe('#area=' + encodeURIComponent('Era IA'));
    expect(visiveis()).toEqual(['J1', 'J2', 'C2', 'A1', 'A2', 'A3']);
    expect(contador('competencias')).toBe('1 de 2');
  });

  it('nível, país e modalidade filtram só as formações, com mais de uma modalidade por item', async () => {
    document.querySelector('article')!.insertAdjacentHTML(
      'beforeend',
      `<section class="block" data-jornadas-secao="formacao" data-jornadas-total="2"><h2>Formação <span class="count" data-jornadas-count>2 itens</span></h2><ul>
        <li data-jornadas-item data-tipo="formacao" data-nivel="especializacao" data-pais="BR" data-modalidade="hibrido online_ao_vivo" data-q="mba">F1</li>
        <li data-jornadas-item data-tipo="formacao" data-nivel="mestrado" data-pais="US" data-modalidade="online" data-q="ms">F2</li></ul></section>`,
    );
    document.querySelector<HTMLElement>('[data-island="jornadas"]')!.dataset.formacaoOpcoes = JSON.stringify({
      nivel: [{ id: 'mestrado', nome: 'Mestrado' }],
      pais: [{ id: 'BR', nome: 'Brasil' }],
      modalidade: [{ id: 'online_ao_vivo', nome: 'Online ao vivo' }],
    });
    const raiz = await montarIlha();
    await selecionar(raiz, 'modalidade', 'online_ao_vivo');
    expect(window.location.hash).toBe('#modalidade=online_ao_vivo');
    expect(visiveis()).toEqual(['J1', 'J2', 'C1', 'C2', 'A1', 'A2', 'A3', 'F1']);
    await selecionar(raiz, 'nivel', 'mestrado');
    expect(contador('formacao')).toBe('0 de 2');
  });

  it('Filtros compõem com a busca (E) e o hash canônico traz q primeiro', async () => {
    const raiz = await montarIlha();
    await selecionar(raiz, 'emissor', 'AWS');
    await buscar(raiz, 'architect');
    expect(window.location.hash).toBe('#q=architect&emissor=AWS');
    // A busca alcança os três grupos: só a certificação que casa os dois Filtros fica visível.
    expect(visiveis()).toEqual(['A2']);
    expect(vazioDa('jornadas').hidden).toBe(false);
    expect(vazioDa('certificacoes').hidden).toBe(true);
  });

  it('refinar a busca reescreve a entrada em vez de empilhar no histórico', async () => {
    const raiz = await montarIlha();
    const empurra = vi.spyOn(window.history, 'pushState');
    await buscar(raiz, 'jornada');
    await buscar(raiz, 'jornada um');
    expect(empurra).toHaveBeenCalledTimes(1); // só começar a buscar empurra; refinar reescreve
    expect(window.location.hash).toBe('#q=' + encodeURIComponent('jornada um'));
    empurra.mockRestore();
  });

  it('Limpar filtros restaura tudo e empurra o vazio', async () => {
    const raiz = await montarIlha();
    await selecionar(raiz, 'emissor', 'AWS');
    await buscar(raiz, 'cloud');
    document.querySelector<HTMLButtonElement>('[data-jornadas-clear]')!.click();
    expect(window.location.hash).toBe('');
    expect(visiveis()).toHaveLength(7);
    expect(raiz.querySelector<HTMLInputElement>('[data-jornadas-search]')!.value).toBe('');
    expect(raiz.querySelector('[data-jornadas-count]')!.textContent).toBe('7 de 7');
    expect(document.querySelector<HTMLButtonElement>('[data-jornadas-clear]')!.hidden).toBe(true);
  });
});

describe('histórico', () => {
  it('voltar do navegador desfaz o Filtro e sincroniza os controles', async () => {
    const raiz = await montarIlha();
    await selecionar(raiz, 'emissor', 'AWS');
    expect(visiveis()).toEqual(['J1', 'J2', 'C1', 'C2', 'A1', 'A2']);
    window.history.back();
    await esperar(50);
    expect(window.location.hash).toBe('');
    expect(visiveis()).toHaveLength(7);
    expect(document.querySelector<HTMLSelectElement>('[data-jornadas-select="emissor"]')!.value).toBe('');
    expect(raiz.querySelector('[data-jornadas-count]')!.textContent).toBe('7 de 7');
  });

  it('cada mudança dispara jornadas:estado com os visíveis e o total', async () => {
    const raiz = await montarIlha();
    const eventos: Array<{ visiveis: number; total: number }> = [];
    raiz.addEventListener('jornadas:estado', (ev) => eventos.push((ev as CustomEvent).detail));
    await selecionar(raiz, 'area', 'Fundamentos');
    expect(eventos).toEqual([{ visiveis: 6, total: 7 }]);
  });
});
