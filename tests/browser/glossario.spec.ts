// SPDX-License-Identifier: MIT
// Glossary page and the "Definição" block of the search (spec glossario-de-engenharia).
import { expect, test } from '@playwright/test';

for (const [q, nome] of [
  ['RACI', 'Matriz RACI'],
  ['gate', 'Decisão'],
  ['SEV', 'Matriz de severidade'],
  ['IC', 'Incident Command'],
])
  test(`a busca por ${q} mostra a definição antes dos resultados`, async ({ page }) => {
    await page.goto(`/pt-BR/search/?q=${q}`);
    const bloco = page.getByRole('region', { name: 'Definição' });
    await expect(bloco.getByRole('link', { name: nome, exact: true })).toBeVisible();
    const lista = page.locator('#search-results');
    expect(await bloco.evaluate((b, l) => Boolean(b.compareDocumentPosition(l as Node) & Node.DOCUMENT_POSITION_FOLLOWING), await lista.elementHandle())).toBe(
      true,
    );
  });

test('busca sem termo do glossário não mostra o bloco', async ({ page }) => {
  await page.goto('/pt-BR/search/?q=Kubernetes');
  await expect(page.locator('#search-status')).toHaveAttribute('data-casamento', /.+/);
  await expect(page.locator('#search-definicao')).toBeHidden();
});

test('o termo abre a nota, e o rodapé leva ao glossário', async ({ page }) => {
  await page.goto('/pt-BR/');
  await page.locator('footer').getByRole('link', { name: 'Glossário' }).click();
  await page.locator('#termo-matriz_raci a').click();
  await expect(page.getByRole('heading', { level: 1, name: 'Matriz RACI' })).toBeVisible();
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a página lista os termos e o índice de letras funciona', async ({ page }) => {
    await page.goto('/pt-BR/glossario/');
    await page.getByRole('navigation', { name: 'Ir para a letra' }).getByRole('link', { name: 'R', exact: true }).click();
    await expect(page.locator('#letra-r')).toBeInViewport();
    await expect(page.locator('#termo-raia')).toBeVisible();
  });
});
