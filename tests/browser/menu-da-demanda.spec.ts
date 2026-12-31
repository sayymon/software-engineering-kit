// SPDX-License-Identifier: MIT
// Menu da demanda (spec variantes-e-fluxos-3d): coluna à direita, painel no celular e gaveta na tela expandida, sem perder o zoom.
import { expect, test, type Page } from '@playwright/test';

const FLUXO = '/pt-BR/flows/feature/#view=geral&persp=mermaid';
const pronto = (page: Page) => expect(page.locator('[data-flow-stage][data-rendered="true"]')).toBeVisible({ timeout: 30_000 });
const menu = (page: Page) => page.locator('[data-contexto]');
const abrir = async (page: Page, endereco = FLUXO): Promise<void> => {
  await page.goto(endereco);
  await pronto(page);
};

test.describe('tela larga', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('o menu fica à direita do diagrama, e recolher dá a largura toda a ele', async ({ page }) => {
    await abrir(page);
    const palco = page.locator('[data-flow-stage]');
    const antes = (await palco.boundingBox())!;
    const caixa = (await menu(page).boundingBox())!;
    expect(caixa.x).toBeGreaterThan(antes.x + antes.width);
    expect(caixa.y).toBeLessThan(antes.y + antes.height);
    await page.getByRole('button', { name: 'Recolher menu' }).click();
    await expect(menu(page)).toBeHidden();
    expect((await palco.boundingBox())!.width).toBeGreaterThan(antes.width + 200);
    // The choice is of the browser, not of the link.
    await expect(page).not.toHaveURL(/menu/);
    await page.reload();
    await pronto(page);
    await expect(menu(page)).toBeHidden();
    await page.getByRole('button', { name: 'Configurar' }).click();
    await expect(menu(page)).toBeVisible();
  });

  test('responder não redesenha: o desenho, o zoom e a posição ficam', async ({ page }) => {
    await abrir(page);
    await page.locator('[data-flow-zoom="mais"]').click();
    await page.locator('[data-flow-zoom="mais"]').click();
    const estado = () =>
      page.locator('[data-flow-stage]').evaluate((p) => ({
        mesmo: p.querySelector('svg')?.hasAttribute('data-marca-do-teste'),
        zoom: p.querySelector('svg')?.style.width,
        esq: p.scrollLeft,
        topo: p.scrollTop,
      }));
    await page.locator('[data-flow-stage]').evaluate((p) => {
      p.querySelector('svg')?.setAttribute('data-marca-do-teste', '');
      p.scrollLeft = 80;
      p.scrollTop = 40;
    });
    const antes = await estado();
    expect(antes.mesmo).toBe(true);
    await menu(page).getByRole('combobox', { name: 'Porte' }).selectOption('startup');
    await menu(page).getByRole('combobox', { name: 'Relação com o cliente' }).selectOption('produto_proprio');
    await menu(page).getByRole('combobox', { name: 'Complexidade da demanda' }).selectOption('baixa');
    await menu(page).getByRole('combobox', { name: 'Impacto se der errado' }).selectOption('baixo');
    await expect(page.locator('g.flow-contagem').first()).toBeVisible();
    expect(await estado()).toEqual(antes);
    await page.goBack();
    await expect(menu(page).getByRole('combobox', { name: 'Impacto se der errado' })).toHaveValue('');
    expect(await estado()).toEqual(antes);
  });

  test('na tela expandida o menu é uma gaveta: o primeiro Esc fecha a gaveta, o segundo sai', async ({ page }) => {
    await abrir(page);
    await page.locator('[data-flow-expandir]').click();
    await expect(menu(page)).toBeHidden();
    const botao = page.locator('.flow-zoom__menu');
    await botao.click();
    await expect(menu(page)).toHaveAttribute('data-forma', 'gaveta');
    await menu(page).getByRole('combobox', { name: 'Porte' }).selectOption('startup');
    await expect(botao).toHaveText('Configurar (1)');
    await page.keyboard.press('Escape');
    await expect(menu(page)).toBeHidden();
    await expect(botao).toBeFocused();
    await expect(page.locator('.flow-stage--expandido')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.flow-stage--expandido')).toHaveCount(0);
    await expect(menu(page)).toBeVisible();
  });
});

test.describe('celular', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('o menu abre por um botão, sobe de baixo e devolve o foco ao fechar', async ({ page }) => {
    await abrir(page);
    await expect(menu(page)).toBeHidden();
    const botao = page.locator('.flow-zoom__menu');
    await expect(botao).toHaveText('Configurar');
    await botao.click();
    await expect(menu(page).getByRole('heading', { level: 2 })).toBeFocused();
    const caixa = (await menu(page).boundingBox())!;
    expect(Math.round(caixa.y + caixa.height)).toBe(844);
    // The drawing stays in view above the panel.
    expect((await page.locator('[data-flow-stage]').boundingBox())!.y).toBeLessThan(caixa.y - 200);
    await menu(page).getByRole('combobox', { name: 'Porte' }).selectOption('startup');
    await menu(page).getByRole('button', { name: 'Ver o fluxo' }).click();
    await expect(menu(page)).toBeHidden();
    await expect(botao).toBeFocused();
    await expect(botao).toHaveText('Configurar (1)');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});

test('o menu não usa :has() num ancestral do desenho: cada peça do Mermaid o reavaliaria', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/pt-BR/flows/feature/#view=raia:feat_ent&persp=mermaid');
  await expect(page.locator('.flow-corpo')).toHaveAttribute('data-menu', 'coluna');
  expect(await page.locator('.flow-corpo').evaluate((e) => getComputedStyle(e).display)).toBe('grid');
  const regras = await page.evaluate(() => {
    const achadas: string[] = [];
    const ler = (lista: CSSRuleList) => {
      for (const r of lista) {
        if (r instanceof CSSStyleRule && /:has\([^)]*\.contexto/.test(r.selectorText)) achadas.push(r.selectorText);
        if ('cssRules' in r) ler((r as CSSGroupingRule).cssRules);
      }
    };
    for (const folha of document.styleSheets) ler(folha.cssRules);
    return achadas;
  });
  expect(regras).toEqual([]);
});
