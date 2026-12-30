// SPDX-License-Identifier: MIT
// Link da configuração (spec variantes-e-fluxos-3d): quem abre vê a mesma tela, sem depender do que o próprio navegador guardou.
import { escolherPerspectiva } from './helpers/perspectiva';
import { expect, test, type Page } from '@playwright/test';

const FLUXO = '/pt-BR/flows/chore/';
const pronto = (page: Page) => expect(page.locator('[data-flow-stage][data-rendered="true"]')).toBeVisible({ timeout: 30_000 });

test('o link copiado abre a mesma configuração em outro navegador', async ({ page, browser, context, baseURL }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(FLUXO);
  await pronto(page);
  await page.locator('[data-contexto]').getByRole('combobox', { name: 'Porte' }).selectOption('startup');
  await page.getByRole('button', { name: 'Copiar link' }).click();
  await expect(page.getByRole('button', { name: 'Link copiado' })).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toMatch(/#view=raia:cho_orq&persp=mermaid&ctx=porte:startup$/);

  // Somebody whose browser remembers another Perspectiva.
  const outro = await browser.newContext({ baseURL });
  const pagina = await outro.newPage();
  await pagina.goto(`${FLUXO}#persp=mermaid`);
  await pronto(pagina);
  await escolherPerspectiva(pagina, 'texto');
  await expect(pagina.locator('[data-flow-stage]')).toHaveAttribute('data-perspectiva', 'texto');
  await pagina.goto('about:blank');
  await pagina.goto(link);
  await pronto(pagina);
  await expect(pagina.locator('[data-flow-stage]')).toHaveAttribute('data-perspectiva', 'mermaid');
  await expect(pagina.locator('[data-contexto]').getByRole('combobox', { name: 'Porte' })).toHaveValue('startup');
  await outro.close();
});

test('uma opção que não existe mais é ignorada com aviso, e o resto vale', async ({ page }) => {
  await page.goto(`${FLUXO}#ctx=porte:gigante,impacto:baixo`);
  await pronto(page);
  await expect(page.locator('[data-contexto-aviso]')).toHaveText('O link tinha uma opção que não existe mais. O resto foi aplicado.');
  await expect(page.locator('[data-contexto]').getByRole('combobox', { name: 'Impacto se der errado' })).toHaveValue('baixo');
  await expect(page).toHaveURL(/ctx=impacto:baixo/);
});

test('trocar de demanda leva o porte e deixa o impacto', async ({ page }) => {
  await page.goto(`${FLUXO}#ctx=porte:startup,impacto:baixo`);
  await pronto(page);
  await page.locator('[data-flow-select]').selectOption({ label: 'Bug' });
  await expect(page).toHaveURL(/\/flows\/bug\//);
  await pronto(page);
  await expect(page.locator('[data-contexto]').getByRole('combobox', { name: 'Porte' })).toHaveValue('startup');
  await expect(page.locator('[data-contexto]').getByRole('combobox', { name: 'Impacto se der errado' })).toHaveValue('');
});
