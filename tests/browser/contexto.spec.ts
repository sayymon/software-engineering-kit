// SPDX-License-Identifier: MIT
// Menu "O que cabe no seu contexto" (specs passos-por-contexto e variantes-e-fluxos-3d): as respostas marcam a lista, o diagrama e a
// contagem por etapa, e nada some.
import { expect, test, type Page } from '@playwright/test';

const FLUXO = '/pt-BR/flows/chore/';
const PEQUENO = 'ctx=porte:freelance,estrutura_do_time:uma_pessoa,complexidade_do_fluxo:baixa,impacto:baixo';
const pronto = (page: Page) => expect(page.locator('[data-flow-stage][data-rendered="true"]')).toBeVisible({ timeout: 30_000 });

test('as respostas marcam o passo dispensado na lista e no diagrama, e trocar uma desfaz', async ({ page }) => {
  await page.goto(FLUXO);
  await pronto(page);
  const menu = page.locator('[data-contexto]');
  const review = menu.locator('[data-contexto-no="cho_orq_c4"]');
  await expect(review).toHaveAttribute('data-estado', 'depende');
  await menu.getByRole('combobox', { name: 'Porte' }).selectOption('freelance');
  await menu.getByRole('combobox', { name: 'Estrutura do time' }).selectOption('uma_pessoa');
  await menu.getByRole('combobox', { name: 'Complexidade da demanda' }).selectOption('baixa');
  await menu.getByRole('combobox', { name: 'Impacto se der errado' }).selectOption('baixo');
  await expect(review).toHaveAttribute('data-estado', 'dispensado');
  await expect(menu.locator('[data-contexto-aplicaveis]')).toContainText('O que dá para dispensar');
  // Each rule starts closed: the name stays in view, the reason and the risk open on demand.
  await expect(review.getByText('Um erro passa sem um segundo olhar.')).toBeHidden();
  await review.locator('summary').press('Enter');
  await expect(review.getByText('Um erro passa sem um segundo olhar.')).toBeVisible();
  await expect(menu.locator('[data-contexto-resumo]')).toHaveText('1 passo dispensável no seu contexto.');
  const no = page.locator('[data-flow-stage] [data-id="cho_orq_c4"]').first();
  await expect(no).toHaveAttribute('data-dispensado', '');
  await expect(no).toBeVisible();
  await menu.getByRole('combobox', { name: 'Impacto se der errado' }).selectOption('alto');
  await expect(review).toHaveAttribute('data-estado', 'faca');
  await expect(no).not.toHaveAttribute('data-dispensado', '');
  // The chip takes its answer out, and "Limpar" takes them all.
  await menu.getByRole('button', { name: 'Tirar Impacto se der errado: alto' }).click();
  await expect(menu.getByRole('combobox', { name: 'Impacto se der errado' })).toBeFocused();
  await expect(review).toHaveAttribute('data-estado', 'depende');
  await menu.getByRole('button', { name: 'Limpar' }).click();
  await expect(page).not.toHaveURL(/ctx=/);
});

test('a contagem aparece na aba, no diagrama e no texto da etapa', async ({ page }) => {
  await page.goto(`${FLUXO}#view=geral&persp=mermaid&${PEQUENO}`);
  await pronto(page);
  await expect(page.getByRole('tab', { name: /1 passo dispensável no seu contexto/ })).toHaveCount(1);
  await expect(page.locator('[data-flow-stage] svg g.flow-contagem')).toHaveCount(1);
  await expect(page.locator('[data-flow-stage] svg g.flow-contagem text')).toHaveText('1 dispensável');
  await page.goto(`${FLUXO}#view=geral&persp=texto&${PEQUENO}`);
  await page.reload();
  await pronto(page);
  await expect(page.locator('[data-flow-raia="cho_orq"] h3')).toContainText('1 dispensável');
  // No answer, no count and no mark.
  await page.locator('[data-contexto-limpar]').click();
  await expect(page.locator('.flow-contagem')).toHaveCount(0);
});

test('"Ver no fluxo" destaca o passo no diagrama', async ({ page }) => {
  await page.goto(`${FLUXO}#view=geral&${PEQUENO}`);
  await pronto(page);
  const review = page.locator('[data-contexto-no="cho_orq_c4"]');
  await review.locator('summary').click();
  await review.getByRole('button', { name: 'Ver no fluxo' }).click();
  await expect(page.locator('[data-flow-stage] [data-id="cho_orq_c4"][data-destacado]')).toBeVisible({ timeout: 30_000 });
});

test('demanda sem regra não tem menu, mas tem "Copiar link"', async ({ page }) => {
  await page.goto('/pt-BR/flows/incidente/');
  await pronto(page);
  await expect(page.locator('[data-contexto]')).toHaveCount(0);
  await expect(page.locator('[data-menu-botao]')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Copiar link' })).toBeVisible();
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('as regras continuam na página, com risco e alternativa', async ({ page }) => {
    await page.goto(FLUXO);
    const review = page.locator('[data-contexto-no="cho_orq_c4"]');
    await expect(review).toBeVisible();
    await expect(review).toContainText('Um erro passa sem um segundo olhar.');
    await expect(review).toContainText('checklist de revisão');
  });
});
