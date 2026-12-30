// SPDX-License-Identifier: MIT
// Página do MCP (spec servidor-mcp, tarefa 16). Antes da publicação do pacote nem o selo nem a página existem; com o pacote
// publicável (ou um build local com KIT_MCP_PAGINA=1, e o teste rodado com a mesma variável) o selo MCP fica ao lado do 3D
// e leva à página nos dois idiomas, com um bloco copiável por cliente.
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const publicado = (JSON.parse(readFileSync('mcp/package.json', 'utf8')) as { private?: boolean }).private !== true;
const noSite = publicado || process.env.KIT_MCP_PAGINA === '1';

test.describe('antes da publicação', () => {
  test.skip(noSite, 'o pacote é publicável ou o build é local com a página');
  test('não há selo MCP nem página', async ({ page }) => {
    await page.goto('/pt-BR/comece/');
    await expect(page.locator('a.selo-3d').first()).toBeVisible();
    await expect(page.locator('a.selo-mcp')).toHaveCount(0);
    await page.goto('/pt-BR/');
    await expect(page.locator('.hero-actions a[data-mcp]')).toHaveCount(0);
    const resposta = await page.goto('/pt-BR/mcp/');
    expect(resposta?.status()).toBe(404);
  });
});

test.describe('com a página', () => {
  test.skip(!noSite, 'o pacote ainda é privado; rode o build e o teste com KIT_MCP_PAGINA=1 para ver a página');

  test('o selo MCP fica ao lado do 3D e leva à página', async ({ page }) => {
    await page.goto('/pt-BR/comece/');
    const selo = page.locator('.marca-grupo a.selo-mcp');
    await expect(selo).toHaveText('MCP');
    await expect(page.locator('.marca-grupo a.selo-3d').first()).toBeVisible();
    await selo.click();
    await expect(page).toHaveURL(/\/pt-BR\/mcp\/$/);
    await expect(page.locator('a.selo-mcp')).toHaveAttribute('aria-current', 'page');
  });

  test('na home, o botão MCP fica ao lado do 3D', async ({ page }) => {
    await page.goto('/pt-BR/');
    const acoes = page.locator('.hero-actions');
    await expect(acoes.locator('a.glass-btn', { hasText: '3D' })).toBeVisible();
    const mcp = acoes.locator('a[data-mcp]');
    await expect(mcp).toHaveText('MCP');
    await expect(mcp).toHaveAttribute('href', '/pt-BR/mcp/');
    // Mesmas cores do selo MCP no cabeçalho das outras páginas.
    const corDaHome = await mcp.evaluate((e) => getComputedStyle(e).backgroundImage);
    await page.goto('/pt-BR/comece/');
    expect(await page.locator('a.selo-mcp').evaluate((e) => getComputedStyle(e).backgroundImage)).toBe(corDaHome);
  });

  test('em tela larga, o índice "Nesta página" fica ao lado e leva à seção', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1000 });
    await page.goto('/pt-BR/mcp/');
    const indice = page.locator('nav.nota-indice');
    await expect(indice).toBeVisible();
    await expect(indice.locator('a')).toHaveCount(9);
    await indice.getByRole('link', { name: 'Privacidade' }).click();
    await expect(page).toHaveURL(/#mcp-privacidade$/);
    await expect(page.locator('#mcp-privacidade')).toBeInViewport();
  });

  for (const [locale, titulo, copiar] of [
    ['pt-BR', 'O kit dentro do seu assistente', 'Copiar'],
    ['en', 'The kit inside your assistant', 'Copy'],
  ] as const) {
    test(`a página em ${locale} tem cada cliente, cada ferramenta, quem faz o quê e não estoura no celular`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 900 });
      await page.goto(`/${locale}/mcp/`);
      await expect(page.locator('h1')).toHaveText(titulo);
      await expect(page.locator('[data-cliente]')).toHaveCount(5);
      await expect(page.locator('[data-ferramenta]')).toHaveCount(11);
      await expect(page.locator('#mcp-papeis')).toBeVisible();
      await expect(page.locator('button[data-copiar]').first()).toHaveText(copiar);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }

  test('o botão copia o bloco do cliente', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/pt-BR/mcp/');
    const botao = page.locator('[data-cliente="claude-code"] button[data-copiar]');
    await botao.click();
    await expect(botao).toHaveText('Copiado');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('claude mcp add sek-mcp -- npx -y sek-mcp');
    const json = page.locator('[data-cliente="opencode"] button[data-copiar]');
    await json.click();
    const config = JSON.parse(await page.evaluate(() => navigator.clipboard.readText()));
    expect(config.mcp['sek-mcp'].command).toEqual(['npx', '-y', 'sek-mcp']);
  });
});
