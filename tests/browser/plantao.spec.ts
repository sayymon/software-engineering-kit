// SPDX-License-Identifier: MIT
// On-call page of the incident (spec lacunas-por-papel, area of SRE, R1).
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROTA = '/pt-BR/flows/incidente/plantao/';

test('sem JavaScript, a lista inteira aparece, com a matriz de severidade', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(ROTA);
  await expect(page.locator('section[data-fase]')).toHaveCount(11);
  await expect(page.getByRole('row', { name: /SEV1/ }).first()).toBeVisible();
  await expect(page.getByText('Não faça:').first()).toBeVisible();
  await page.context().close();
});

test('imprime em até duas folhas A4', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'page.pdf only exists in Chromium');
  await page.goto(ROTA);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.site-header')).toBeHidden();
  await expect(page.locator('.som')).toBeHidden();
  const pdf = (await page.pdf({ preferCSSPageSize: true })).toString('latin1');
  expect(pdf.match(/\/Type\s*\/Page(?!s)/g)?.length).toBeLessThanOrEqual(2);
});

test('no celular não rola para o lado e passa no axe', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(ROTA);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const { violations } = await new AxeBuilder({ page }).include('.plantao').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test('o fluxo do incidente leva ao modo plantão', async ({ page }) => {
  await page.goto('/pt-BR/flows/incidente/');
  await page.getByRole('link', { name: 'Modo plantão' }).click();
  await expect(page).toHaveURL(/plantao/);
});
