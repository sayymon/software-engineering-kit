// SPDX-License-Identifier: MIT
// Pages of the references and the filter by kind in the catalog (spec referencias-e-concorrentes).
import { expect, test } from '@playwright/test';

test('a nota leva à referência, e a referência lista quem a cita', async ({ page }) => {
  await page.goto('/pt-BR/fundamentals/patterns/ssrf/');
  await page.getByRole('link', { name: 'OWASP Top 10', exact: true }).last().click();
  await expect(page).toHaveURL(/\/fundamentals\/fontes\/owasp_top10\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('OWASP Top 10');
  await expect(page.locator('main a[href$="/fundamentals/patterns/ssrf/"]').first()).toBeVisible();
  await expect(page.getByText('Referência de comparação')).toHaveCount(0);
});

test('referência de comparação diz que não é fonte de conteúdo', async ({ page }) => {
  await page.goto('/pt-BR/fundamentals/fontes/thoughtworks_radar/');
  await expect(page.getByText('Referência de comparação')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'O que ela faz melhor' })).toBeVisible();
});

test('a página em inglês mostra os textos traduzidos', async ({ page }) => {
  await page.goto('/en/fundamentals/fontes/thoughtworks_radar/');
  await expect(page.getByText('Clear opinion, with a short reason for each item.')).toBeVisible();
});

test('o catálogo filtra as referências pelo tipo', async ({ page }) => {
  await page.goto('/pt-BR/catalog/');
  await page.locator('[data-catalog-count]').waitFor();
  await page.locator('[data-catalog-filter-toggle]').click();
  await page.locator('[data-catalog-filter-field="fonte_tipo"]').check();
  await page.locator('details[data-campo="fonte_tipo"] summary').click();
  await page.locator('details[data-campo="fonte_tipo"]').getByText('Newsletter').click();
  await expect(page.locator('li[data-item-id]')).toHaveCount(2);
});
