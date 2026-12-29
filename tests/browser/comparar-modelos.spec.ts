// SPDX-License-Identifier: MIT
// Model comparison page (spec lacunas-por-papel, area of AI, IA1).
import { expect, test } from '@playwright/test';

const ROTA = '/pt-BR/ai/models/compare/';

test('sem JavaScript, a tabela inteira aparece', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(ROTA);
  expect(await page.locator('tr[data-modelo]:visible').count()).toBeGreaterThan(50);
  await expect(page.locator('.cmp-filtros')).toBeHidden();
  await page.context().close();
});

test('o filtro e a escolha ficam no link, e o link refaz a mesma tela', async ({ page }) => {
  await page.goto(ROTA);
  const total = await page.locator('tr[data-modelo]').count();
  await page.getByLabel('Caso de uso').selectOption('raciocinio_complexo_e_matematica');
  await expect.poll(() => page.locator('tr[data-modelo]:visible').count()).toBeLessThan(total);
  await page.locator('[data-escolher="claude_opus_5_5"]').check();
  await page.locator('[data-escolher="gemini_3_1_pro"]').check();
  await expect(page).toHaveURL(/uso=raciocinio_complexo_e_matematica.*m=/);
  await page.goto(page.url());
  const lado = page.getByRole('region', { name: 'Lado a lado' });
  await expect(lado.getByRole('link', { name: 'Claude Opus 5.5' })).toBeVisible();
  await expect(lado.getByRole('link', { name: 'Gemini 3.1 Pro' })).toBeVisible();
  await expect(page.getByLabel('Caso de uso')).toHaveValue('raciocinio_complexo_e_matematica');
});

test('no máximo quatro modelos, e o custo sai dos tokens informados', async ({ page }) => {
  await page.goto(ROTA);
  const caixas = page.locator('[data-escolher]');
  for (let i = 0; i < 4; i++) await caixas.nth(i).check();
  await expect(caixas.nth(4)).toBeDisabled();
  await page.getByLabel('Tokens de entrada').fill('1000000');
  const linha = page.locator('tr[data-modelo="claude_sonnet_5_5"]');
  const preco = await linha.getAttribute('data-entrada');
  await expect(linha.locator('td[data-coluna="custo"]')).toHaveText(`US$ ${Number(preco).toLocaleString('pt-BR')}`);
  // No verified price: no cost, instead of zero.
  await expect(page.locator('tr[data-entrada=""] td[data-coluna="custo"]').first()).toHaveText('não verificado');
  await page.getByRole('button', { name: 'Limpar' }).click();
  await expect(page.locator('[data-escolher]:checked')).toHaveCount(0);
  await expect(page).toHaveURL(new RegExp(`${ROTA}$`));
});
