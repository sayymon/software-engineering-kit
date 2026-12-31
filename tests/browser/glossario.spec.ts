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

test('no painel da tarefa, a letra do RACI abre a dica por teclado e por toque, e Esc fecha só a dica', async ({ page }) => {
  await page.goto('/pt-BR/flows/feature/#no=feat_ent_t1');
  const painel = page.locator('dialog[data-flow-modal]');
  const letra = painel.locator('[data-flow-secao="papeis"] button[data-raci="R"]').first();
  await expect(letra).toHaveAttribute('aria-expanded', 'false', { timeout: 90_000 });
  const dica = page.locator(`#${await letra.getAttribute('aria-controls')}`);
  await expect(dica).toBeHidden();
  await letra.focus();
  await page.keyboard.press('Enter');
  await expect(dica).toContainText('faz o trabalho');
  await expect(dica.getByRole('link', { name: 'Ver a matriz RACI' })).toHaveAttribute('href', /matriz_raci/);
  await page.keyboard.press('Escape');
  await expect(dica).toBeHidden();
  await expect(letra).toBeFocused();
  await expect(painel).toBeVisible();
  await letra.dispatchEvent('click');
  await expect(dica).toBeVisible();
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

test('o link do glossário no meio do texto aparece, no lugar dele', async ({ page }) => {
  await page.goto('/pt-BR/stacks/api_transacional_eventos/');
  const link = page.locator('td a.termo', { hasText: 'Pipeline de entrega' });
  await expect(link).toBeVisible();
  // `toBeVisible` accepts opacity 0: the flying terms once hid these links by sharing their class.
  const estilo = await link.evaluate((a) => {
    const c = getComputedStyle(a);
    return { opacidade: c.opacity, posicao: c.position };
  });
  expect(estilo).toEqual({ opacidade: '1', posicao: 'static' });
});
