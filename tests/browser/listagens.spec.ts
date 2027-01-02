// SPDX-License-Identifier: MIT
// spec palco-nas-paginas no navegador: listagens no palco com filtro local, índice de mapas e 404.
import { expect, test, type Page } from '@playwright/test';

function errosDe(page: Page): string[] {
  const erros: string[] = [];
  // On a busy machine the browser skips the animation between two pages and reports it as an error. The navigation goes on.
  page.on('pageerror', (e) => {
    if (!e.message.startsWith('Transition was aborted')) erros.push(e.message);
  });
  page.on('console', (m) => {
    if (m.type() === 'error' && !/404/.test(m.text())) erros.push(m.text());
  });
  return erros;
}
const semRolagemX = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test('listagem usa o palco, filtra localmente e volta ao todo', async ({ page }) => {
  const erros = errosDe(page);
  await page.goto('/pt-BR/ai/skills/');
  await expect(page.locator('body')).toHaveClass(/palco-escuro palco-lista/);
  const cartoes = page.locator('main ul.cards > li');
  const total = await cartoes.count();
  expect(total).toBeGreaterThan(10);
  const busca = page.locator('[data-lista-busca] input');
  await expect(busca).toBeVisible();
  await busca.fill('grilling');
  await expect(page.locator('main ul.cards > li:visible')).not.toHaveCount(total);
  await expect(page.locator('main ul.cards > li:visible').first()).toContainText(/grilling/i);
  await busca.fill('zzzz-nada');
  await expect(page.locator('[data-lista-vazia]')).toBeVisible();
  await busca.fill('');
  await expect(page.locator('main ul.cards > li:visible')).toHaveCount(total);
  await expect(page.getByRole('link', { name: 'Abrir no Catálogo' })).toHaveAttribute('href', /catalog\/#tipo=skill$/);
  expect(erros).toEqual([]);
});

test('o cartão inteiro leva à nota', async ({ page }) => {
  await page.goto('/pt-BR/ai/skills/');
  const cartao = page.locator('main ul.cards > li').first();
  const href = await cartao.locator('a').getAttribute('href');
  const caixa = (await cartao.boundingBox())!;
  await page.mouse.click(caixa.x + caixa.width - 8, caixa.y + caixa.height - 8);
  await expect(page).toHaveURL(new RegExp(`${href}$`));
});

test('índice de mapas existe e lista os mapas no palco', async ({ page }) => {
  const resposta = await page.goto('/pt-BR/hubs/');
  expect(resposta?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('Mapas');
  await expect(page.locator('body')).toHaveClass(/palco-lista/);
  await expect(page.locator('main ul.cards > li')).not.toHaveCount(0);
});

test('rota inexistente mostra a 404 com o título e o link para o índice', async ({ page }) => {
  const resposta = await page.goto('/pt-BR/nao-existe/');
  expect(resposta?.status()).toBe(404);
  await expect(page.locator('[data-hero-title]')).toContainText('Software Engineering Kit');
  await expect(page.getByRole('link', { name: 'Ir para o índice' })).toHaveAttribute('href', '/pt-BR/');
});

test('a 404 em inglês pelo endereço', async ({ page }) => {
  await page.goto('/en/missing/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: 'Go to the index' })).toHaveAttribute('href', '/en/');
});

test('com movimento reduzido a 404 fica estática e sem canvas de partículas', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/pt-BR/nao-existe/');
  await expect(page.getByRole('link', { name: 'Ir para o índice' })).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page.locator('#palco-erro')).toHaveCount(0);
  await ctx.close();
});

for (const url of ['/pt-BR/ai/skills/', '/pt-BR/hubs/', '/pt-BR/nao-existe/']) {
  test(`sem rolagem horizontal em 360 px: ${url}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(url);
    expect(await semRolagemX(page)).toBe(true);
  });
}

// spec temas-de-fundamentos
test('Fundamentos leva do tema ao item, e a busca do tema esconde os grupos vazios', async ({ page }) => {
  const erros = errosDe(page);
  await page.goto('/pt-BR/fundamentals/');
  await page.getByRole('link', { name: 'Arquitetura e sistemas distribuídos' }).click();
  await expect(page).toHaveURL(/fundamentals\/temas\/arquitetura\/$/);
  await expect(page.locator('.tema-comece li')).toHaveCount(3);
  // The click does not wait for the script of the filter: typing before it loads filters nothing.
  await page.waitForLoadState('load');
  await page.locator('[data-lista-busca] input').fill('multi-tenancy');
  await expect(page.locator('main h3:visible')).toHaveText([/Isolamento de clientes/]);
  await page.getByRole('link', { name: 'Multi-tenancy', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Multi-tenancy');
  await page.locator('.eyebrow').getByRole('link', { name: 'Arquitetura e sistemas distribuídos' }).click();
  await expect(page).toHaveURL(/temas\/arquitetura\/#g-clientes$/);
  expect(erros).toEqual([]);
});

test('as páginas de tema cabem no celular', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const rota of ['fundamentals', 'fundamentals/temas/trabalho', 'fundamentals/temas/seguranca', 'fundamentals/temas/licencas']) {
    await page.goto(`/pt-BR/${rota}/`);
    expect(await semRolagemX(page), rota).toBe(true);
  }
});
