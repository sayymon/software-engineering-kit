// SPDX-License-Identifier: MIT
// Experiência do fluxo (donos: as melhorias de design do Diagrama): o cursor sobre um Nó pede clique (não arraste), a tela expandida
// cobre a viewport e sai com Esc, o Modal_de_Playbook segue legível no visual "vidro" (fundo opaco, artefatos como chips coloridos por
// tipo, "Retornos possíveis" ao lado das "Saídas") e a Perspectiva "Fluxo em texto" desenha o mesmo estado como texto clicável.
// O fluxo abre pela raia orquestradora (a regra do dono). Requires a built site: npm run build.
import { escolherPerspectiva } from './helpers/perspectiva';
import { expect, test, type Page } from '@playwright/test';
import { coletarErros, palco, pronto } from './helpers/demandas';

const URL_FEATURE = '/pt-BR/flows/feature/';
const palcoNo = (page: Page) => palco(page).locator('svg g.node[data-id]:not([data-id^="cluster:"])').first();
const modal = (page: Page) => page.locator('dialog.flow-modal');
const secao = (page: Page, chave: string) => modal(page).locator(`[data-flow-secao="${chave}"]`);

test('o Nó pede clique: cursor pointer sobre o nó, grab no resto do palco', async ({ page }) => {
  const erros = coletarErros(page);
  await page.goto(`${URL_FEATURE}#view=geral&exp=feat_ent`);
  await page.reload();
  await pronto(page);
  await expect(palco(page)).toHaveCSS('cursor', 'grab');
  await expect(palcoNo(page)).toHaveCSS('cursor', 'pointer');
  // The label of an expanded lane also invites the click, and so does a collapsed cluster.
  await expect(palco(page).locator('svg .cluster-label').first()).toHaveCSS('cursor', 'pointer');
  await expect(palco(page).locator('svg g.node[data-id^="cluster:"]').first()).toHaveCSS('cursor', 'pointer');
  expect(erros).toEqual([]);
});

test('tela expandida: cobre a viewport, controles flutuam, Esc devolve o palco à página', async ({ page }) => {
  const erros = coletarErros(page);
  await page.goto(URL_FEATURE);
  await page.reload();
  await pronto(page);
  const expandir = page.locator('[data-flow-expandir]');
  await expect(expandir).toHaveText('Tela expandida');
  await expect(expandir).toHaveAttribute('aria-pressed', 'false');

  await expandir.click();
  await expect(palco(page)).toHaveCSS('position', 'fixed');
  await expect(palco(page)).toHaveCSS('cursor', 'grab'); // o arraste continua funcionando
  await expect(page.locator('.flow-zoom--flutuante')).toBeVisible();
  await expect(expandir).toHaveText('Sair da tela expandida');
  await expect(expandir).toHaveAttribute('aria-pressed', 'true');
  await expect(palco(page)).toBeFocused(); // o palco fica com o teclado: Esc sai

  await page.keyboard.press('Escape');
  await expect(palco(page)).toHaveCSS('position', 'relative'); // de volta ao lugar na página
  await expect(expandir).toHaveAttribute('aria-pressed', 'false');
  await expect(expandir).toBeFocused(); // o foco volta ao botão

  // The button also leaves the mode, and the redraw (a tab change) keeps the stage in the page.
  await expandir.click();
  await expect(palco(page)).toHaveCSS('position', 'fixed');
  await expandir.click();
  await expect(palco(page)).toHaveCSS('position', 'relative');
  expect(erros).toEqual([]);
});

test('o Modal segue legível no visual vidro: fundo opaco, artefatos em chips coloridos e retornos junto das saídas', async ({ page }) => {
  const erros = coletarErros(page);
  await page.goto(`${URL_FEATURE}#view=raia:feat_orq`);
  await page.reload();
  await pronto(page);
  expect(await page.evaluate(() => document.documentElement.dataset.visual)).toBe('glass');

  // feat_orq_c1 é uma chamada com entradas e saídas: abre o playbook dela.
  await palco(page).locator('svg g.node[data-id="feat_orq_c1"]').click();
  await expect(modal(page)).toBeVisible();
  const fundo = await modal(page).evaluate((d) => getComputedStyle(d).backgroundColor);
  const alfa = Number(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*([\d.]+))?\)/.exec(fundo)?.[1] ?? '1');
  expect(alfa, `fundo do modal quase opaco (${fundo})`).toBeGreaterThanOrEqual(0.85);

  // Artefacts are chips with the color of the type: the dot follows data-artefato-tipo.
  const chip = secao(page, 'saidas').locator('.flow-modal__dado').first();
  await expect(chip).toHaveAttribute('data-tipo-dado', 'artefato');
  await expect(chip.locator('button[data-flow-item="artefato"]')).toBeVisible();
  await expect(chip.locator('.flow-modal__dado-dot')).toBeVisible();
  const corDoPonto = await chip.locator('.flow-modal__dado-dot').evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(corDoPonto).not.toBe('rgba(0, 0, 0, 0)');

  // The chip is clickable: it pushes the detail and "Voltar" returns to the Nó.
  await chip.locator('button').click();
  await expect(modal(page).locator('[data-flow-modal-voltar]')).toBeVisible();
  await modal(page).locator('[data-flow-modal-voltar]').click();
  await expect(secao(page, 'saidas')).toBeVisible();

  // "Retornos possíveis" right beside the "Saídas".
  const ordem = await modal(page)
    .locator('[data-flow-secao]')
    .evaluateAll((ss) => ss.map((s) => s.getAttribute('data-flow-secao')));
  const posRetornos = ordem.indexOf('retornos');
  expect(posRetornos).toBeGreaterThan(-1);
  expect(ordem[posRetornos - 1]).toBe('saidas');
  expect(erros).toEqual([]);
});

test('a Perspectiva "Fluxo em texto" desenha o mesmo estado como texto clicável', async ({ page }) => {
  const erros = coletarErros(page);
  await page.goto(`${URL_FEATURE}#view=geral&exp=feat_ent`);
  await page.reload();
  await pronto(page);
  await escolherPerspectiva(page, 'texto');
  await pronto(page);

  // The Visão geral shows the expanded lane as text and a summary with "Expandir" per collapsed lane (26 raias no grafo da feature).
  await expect(palco(page).locator('[data-flow-texto-expandir]')).toHaveCount(25);
  const secoes = palco(page).locator('.flow-texto__raia');
  await expect(secoes).toHaveCount(26);
  await expect(palco(page).locator('[data-flow-raia="feat_ent"] [data-id]').first()).toBeVisible();
  await expect(page.locator('.flow-zoom__botoes')).toBeHidden(); // no svg to scale

  // A Nó of the text opens the Modal_de_Playbook, the same event the diagram uses.
  await palco(page).locator('[data-flow-raia="feat_ent"] [data-id]').first().click();
  await expect(modal(page)).toBeVisible();
  await modal(page).locator('[data-flow-modal-fechar]').click();
  await expect(modal(page)).toBeHidden();

  // The collapsed summary expands the lane in place, like a cluster click.
  await palco(page).locator('[data-flow-texto-expandir="feat_lev"]').click();
  await pronto(page);
  await expect.poll(() => new URL(page.url()).hash).toBe('#view=geral&exp=feat_ent,feat_lev&persp=texto');
  await expect(palco(page).locator('[data-flow-raia="feat_lev"] ol .flow-texto__item').first()).toBeVisible();

  // One lane View shows only that lane, and Back returns to the Visão geral.
  await page.locator('[role="tab"][data-view="raia:feat_ent"]').click();
  await pronto(page);
  await expect(palco(page).locator('.flow-texto__raia')).toHaveCount(1);
  expect(erros).toEqual([]);
});
