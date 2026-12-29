// SPDX-License-Identifier: MIT
// Jornadas de engenharia no navegador.
// Requisito 8.9: ilha das jornadas e da base de conhecimento.
// Verifica que a ilha das jornadas monta, que a busca por linguagem/tecnica
// funciona e que o estado fica no hash da URL.
import { expect, test, type Page } from '@playwright/test';

async function abrir(page: Page, url = '/pt-BR/journeys/') {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') erros.push(m.text());
  });
  await page.goto(url);
  await page.locator('[data-jornadas-controls]').waitFor();
  return erros;
}

const visiveis = (page: Page) => page.locator('[data-jornadas-item]:not([hidden])');

test('abre a jornada e carrega a ilha', async ({ page }) => {
  const erros = await abrir(page);
  await expect(page.locator('[data-island="jornadas"]')).toBeVisible();
  await expect(page.locator('#jornadas-busca')).toBeVisible();
  expect(erros).toEqual([]);
});

test('busca por substring filtra as jornadas', async ({ page }) => {
  const erros = await abrir(page);
  const total = await visiveis(page).count();
  await page.locator('#jornadas-busca').fill('teste');
  await expect.poll(() => visiveis(page).count()).toBeLessThan(total);
  expect(await visiveis(page).count()).toBeGreaterThan(0);
  expect(erros).toEqual([]);
});

test('filtro por emissor reduz os resultados', async ({ page }) => {
  const erros = await abrir(page);
  const total = await visiveis(page).count();
  // O filtro fica no painel flutuante "Filtros" (pedido do dono, 2026-12-08).
  await page.getByRole('button', { name: 'Filtros', exact: true }).click();
  await page.locator('[data-jornadas-select="emissor"]').selectOption({ index: 1 });
  await expect.poll(() => visiveis(page).count()).toBeLessThan(total);
  await expect(page).toHaveURL(/#emissor=/);
  expect(erros).toEqual([]);
});

test('filtros de formação: nível e país ficam no endereço', async ({ page }) => {
  const erros = await abrir(page);
  const cursos = page.locator('[data-jornadas-secao="formacao"] [data-jornadas-item]:not([hidden])');
  const total = await cursos.count();
  await page.getByRole('button', { name: 'Filtros', exact: true }).click();
  await page.getByLabel('Nível da formação').selectOption('mestrado');
  await page.getByLabel('País da formação').selectOption('US');
  await expect(page).toHaveURL(/#nivel=mestrado&pais=US$/);
  expect(await cursos.count()).toBeGreaterThan(0);
  expect(await cursos.count()).toBeLessThan(total);
  expect(erros).toEqual([]);
});

test('estado no hash: abrir URL com busca preserva o filtro', async ({ page }) => {
  const erros = await abrir(page, '/pt-BR/journeys/#q=teste');
  await expect(page.locator('#jornadas-busca')).toHaveValue('teste');
  expect(erros).toEqual([]);
});

// spec palco-nas-paginas, Requisito 4: a Área Jornadas no padrão do Catálogo.
test('Jornadas no palco: cartões, etapas recolhidas e filtros funcionando', async ({ page }) => {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  await page.goto('/pt-BR/journeys/');
  await expect(page.locator('body')).toHaveClass(/palco-jornadas/);
  await expect(page.locator('.site-nav li[data-satelite="catalog"]')).toBeVisible();
  const card = page.locator('.jornada-card').first();
  await expect(card.locator('ol.steps')).toBeHidden();
  await card.locator('summary').click();
  await expect(card.locator('ol.steps')).toBeVisible();
  const busca = page.locator('[data-jornadas-search]');
  await busca.fill('kubernetes');
  await expect(page.locator('[data-jornadas-item]:visible').first()).toContainText(/kubernetes/i);
  expect(erros).toEqual([]);
});

test('Jornadas sem rolagem horizontal em 360 px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/pt-BR/journeys/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
