// SPDX-License-Identifier: MIT
// Seletor de Perspectiva (Requirements 19.1, 19.3, 19.4, 19.5, 19.11) no site construído: visível com `mermaid` e `texto` (Fluxo em
// texto), `3d` como padrão, precedência URL > localStorage > padrão, `localStorage` bloqueado, Perspectiva desconhecida na URL,
// View/Conjunto/Subtarefas/Nó preservados na troca real de Perspectiva e rótulos em pt-BR e en. Requires a built site: npm run build.
import { expect, test, type Page } from '@playwright/test';
import { escolherPerspectiva, perspectivaEscolhida, perspectivas } from './helpers/perspectiva';
import { abrir, coletarErros, grafoDe, palco, pronto } from './helpers/demandas';

const CHAVE = 'software-engineering-kit:flow:perspectiva';
const URL_FEATURE = '/pt-BR/flows/feature/';
const grafo = grafoDe('feature');
const seletor = perspectivaEscolhida;
const nomes = (page: Page) => perspectivas(page).evaluateAll((os) => os.map((o) => (o as HTMLInputElement).labels![0]!.textContent));
/** With the panel open the rest of the page is inert: the choice is made on the element. */
const escolherComPainelAberto = (page: Page, id: string) =>
  page.locator(`[data-flow-persp] input[value="${id}"]`).evaluate((o: HTMLInputElement) => {
    o.checked = true;
    o.dispatchEvent(new Event('change', { bubbles: true }));
  });
const guardada = (page: Page) => page.evaluate((k) => window.localStorage.getItem(k), CHAVE);
const hash = (page: Page) => new URL(page.url()).hash;
const selecionado = (page: Page) => palco(page).locator('[data-selecionado="true"]');

test.use({ storageState: { cookies: [], origins: [] } });

test('seletor visível com uma opção, rotulado, focável por teclado, e 3D é o padrão (19.1, 19.3)', async ({ page }) => {
  const erros = coletarErros(page);
  await abrir(page, URL_FEATURE);
  await expect(page.getByRole('group', { name: 'Perspectiva' })).toBeVisible();
  await expect(page.getByRole('radio', { name: '3D' })).toBeChecked();
  expect(await nomes(page)).toEqual(['3D', 'Mermaid', 'Meus passos', 'Fluxo em texto']);
  await expect(palco(page).locator('[data-perspectiva="3d"]')).toHaveCount(1);
  expect(hash(page), 'sem escolha, a URL não ganha persp').toBe('');
  expect(await guardada(page), 'sem escolha, nada é guardado').toBeNull();

  await seletor(page).focus();
  await expect(seletor(page)).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(seletor(page)).toBeFocused();
  expect(await seletor(page).evaluate((e) => getComputedStyle(e.parentElement!).outlineStyle)).not.toBe('none');
  expect(erros).toEqual([]);
});

test('escolher a Perspectiva guarda no localStorage e mantém View, Subtarefas e Nó (19.4)', async ({ page }) => {
  const no = grafo.nos.find((n) => n.raia === 'feat_ent' && n.tipo === 'tarefa')!.id;
  const erros = coletarErros(page);
  await abrir(page, `${URL_FEATURE}#view=completo&sub=1&no=${no}&persp=mermaid`);
  await expect(selecionado(page)).toHaveAttribute('data-id', no);

  // A URL with `no=` opens the Modal_de_Playbook (task 7.2), which makes the rest of the page inert: the choice is driven past the
  // actionability check because this test is about the merged state, not about the gesture. The switch is REAL: `texto` draws the
  // same View as an ordered text, keeps the Nó selected and hides the zoom buttons (there is no svg to scale).
  await escolherComPainelAberto(page, 'texto');
  await pronto(page);
  await expect(palco(page)).toHaveAttribute('data-view', 'completo');
  await expect(palco(page).locator('[data-perspectiva="texto"]')).toHaveCount(1);
  await expect(page.locator('.flow-zoom__botoes')).toBeHidden();
  for (const parte of ['view=completo', 'sub=1', `no=${no}`, 'persp=texto']) expect(hash(page)).toContain(parte);
  expect(await guardada(page)).toBe('texto');
  await expect(selecionado(page)).toHaveAttribute('data-id', no);
  await escolherComPainelAberto(page, 'mermaid');
  await pronto(page);
  await expect(page.locator('.flow-zoom__botoes')).toBeVisible();
  expect(await guardada(page)).toBe('mermaid');

  // Same with a Conjunto_Expandido (the explicit Visão geral: the bare URL opens the orchestration lane now).
  await abrir(page, `${URL_FEATURE}#view=geral&exp=feat_ent,feat_lev&sub=1&no=${no}&persp=texto`);
  await expect(palco(page).locator('.flow-texto__raia')).toHaveCount(26); // todo o fluxo em texto (26 raias no grafo da feature)
  await escolherComPainelAberto(page, 'mermaid');
  await pronto(page);
  await expect(palco(page)).toHaveAttribute('data-view', 'geral');
  for (const parte of ['view=geral', 'exp=feat_ent,feat_lev', 'sub=1', `no=${no}`, 'persp=mermaid']) expect(hash(page)).toContain(parte);
  await expect(palco(page).locator('svg g.node[data-id="cluster:feat_ent"]')).toHaveCount(0);
  await expect(selecionado(page)).toHaveAttribute('data-id', no);
  expect(erros).toEqual([]);
});

test('precedência: persp da URL, depois o localStorage, depois o padrão (19.5)', async ({ page }) => {
  const erros = coletarErros(page);
  // Stored choice, no persp in the URL: it applies and the URL stays clean.
  await page.addInitScript((c) => window.localStorage.setItem(c, 'texto'), CHAVE);
  await abrir(page, `${URL_FEATURE}#view=completo`);
  await expect(seletor(page)).toHaveValue('texto');
  await expect(palco(page).locator('[data-perspectiva="texto"]')).toHaveCount(1);
  expect(hash(page)).toBe('#view=completo');

  // Persp in the URL: applies, and does not erase the stored choice.
  await abrir(page, `${URL_FEATURE}#persp=mermaid`);
  await expect(seletor(page)).toHaveValue('mermaid');
  expect(hash(page)).toBe('#persp=mermaid');
  expect(await guardada(page)).toBe('texto');
  expect(erros).toEqual([]);
});

test('escolha guardada que o site não conhece é ignorada e o padrão vale (19.3, 19.5)', async ({ page }) => {
  const erros = coletarErros(page);
  await page.addInitScript((c) => window.localStorage.setItem(c, 'nao-existe'), CHAVE);
  await abrir(page, URL_FEATURE);
  await expect(seletor(page)).toHaveValue('3d');
  await expect(palco(page).locator('[data-perspectiva="3d"]')).toHaveCount(1);
  expect(await palco(page).locator('.flow-3d__passo[data-id]').count()).toBeGreaterThan(0);
  expect(erros).toEqual([]);
});

test('localStorage bloqueado: a página abre, o seletor funciona e a escolha fica só na URL (19.5)', async ({ page }) => {
  const erros = coletarErros(page);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('The operation is insecure.', 'SecurityError');
      },
    });
  });
  await abrir(page, `${URL_FEATURE}#view=completo&persp=mermaid`);
  await expect(seletor(page)).toHaveValue('mermaid');
  await escolherPerspectiva(page, 'texto');
  await pronto(page);
  await expect(palco(page)).toHaveAttribute('data-view', 'completo');
  expect(hash(page)).toContain('persp=texto');
  expect(await palco(page).locator('[data-perspectiva="texto"] [data-id]').count()).toBeGreaterThan(0);

  // Opening with no Perspectiva anywhere falls to the default.
  await abrir(page, URL_FEATURE);
  await expect(seletor(page)).toHaveValue('3d');
  expect(erros).toEqual([]);
});

test('Perspectiva desconhecida na URL cai no padrão sem erro e preserva o resto do estado (19.3)', async ({ page }) => {
  const erros = coletarErros(page);
  await page.addInitScript((c) => window.localStorage.setItem(c, 'mermaid'), CHAVE);
  await abrir(page, `${URL_FEATURE}#persp=nao-existe&view=completo`);
  await expect(seletor(page)).toHaveValue('3d');
  await expect(palco(page)).toHaveAttribute('data-view', 'completo');
  await expect(palco(page).locator('[data-perspectiva="3d"]')).toHaveCount(1);
  expect(await palco(page).locator('.flow-3d__passo[data-id]').count()).toBeGreaterThan(0);
  expect(hash(page)).not.toContain('nao-existe');
  expect(erros).toEqual([]);
});

test('rótulos do seletor em pt-BR e en (19.11)', async ({ page }) => {
  await abrir(page, URL_FEATURE);
  await expect(page.getByRole('group', { name: 'Perspectiva' })).toBeVisible();
  await abrir(page, '/en/flows/feature/');
  await expect(page.getByRole('group', { name: 'Perspective' })).toBeVisible();
  expect(await nomes(page)).toEqual(['3D', 'Mermaid', 'My steps', 'Text flow']);
});
