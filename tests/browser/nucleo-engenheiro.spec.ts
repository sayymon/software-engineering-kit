// SPDX-License-Identifier: MIT
// Spec nucleo-do-engenheiro, task 6.1 (Requirement 8.4): setup task links, key question destinations and skills of a technique.
// Requires a built site: npm run build.
import { expect, test, type Page } from '@playwright/test';
import { existsSync } from 'node:fs';

if (!existsSync('site/dist/pt-BR/flows/feature/index.html')) throw new Error('site/dist ausente: rode npm run build');

const dialogo = (page: Page) => page.locator('dialog[data-flow-modal]');
const secao = (page: Page, chave: string) => dialogo(page).locator(`[data-flow-secao="${chave}"]`);

async function abrirTarefa(page: Page) {
  await page.goto('/pt-BR/flows/feature/#no=com_set_t1&exp=com_set');
  await expect(dialogo(page)).toBeVisible({ timeout: 90_000 });
  await expect(dialogo(page).locator('[data-flow-conteudo]')).not.toHaveAttribute('aria-busy', 'true');
}

test('com_set_t1 shows tool categories and practical guides as links, on an opaque modal', async ({ page }) => {
  await abrirTarefa(page);
  // In the task map (spec fluxo-de-demanda, 3) or, when the map does not show it, in the categories list.
  await expect(dialogo(page).locator('a', { hasText: 'IDE e editor' }).first()).toHaveAttribute('href', /cf_ide_e_editor/);
  await expect(secao(page, 'guias').locator('a[href*="configurar_ide"]')).toBeVisible();
  await expect(dialogo(page)).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('a key question shows how to answer it and where to record it', async ({ page }) => {
  await abrirTarefa(page);
  await secao(page, 'mapa').locator('button[data-flow-item="pergunta"]', { hasText: 'só o acesso' }).click();
  await expect(secao(page, 'como-responder').locator('a[href*="least_privilege"]')).toBeVisible();
  await expect(secao(page, 'onde-registrar').locator('a[href*="ambiente_de_desenvolvimento"]')).toBeVisible();
});

test('the TDD technique page lists the tdd skill', async ({ page }) => {
  await page.goto('/pt-BR/fundamentals/techniques/tec_tdd/');
  await expect(page.locator('a[href$="/ai/skills/tdd/"]').first()).toBeVisible();
});
