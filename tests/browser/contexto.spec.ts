// SPDX-License-Identifier: MIT
// Seção "O que cabe no seu contexto" (spec passos-por-contexto): as respostas marcam a lista e o diagrama, e nada some.
import { expect, test } from '@playwright/test';

const FLUXO = '/pt-BR/flows/chore/';

test('as respostas marcam o passo dispensado na lista e no diagrama, e trocar uma desfaz', async ({ page }) => {
  await page.goto(FLUXO);
  const secao = page.locator('[data-contexto]');
  const review = secao.locator('[data-contexto-no="cho_orq_c4"]');
  await expect(review).toHaveAttribute('data-estado', 'depende');
  await secao.getByLabel('Porte').selectOption('freelance');
  await secao.getByLabel('Estrutura do time').selectOption('uma_pessoa');
  await secao.getByLabel('Complexidade da demanda').selectOption('baixa');
  await secao.getByLabel('Impacto se der errado').selectOption('baixo');
  await expect(review).toHaveAttribute('data-estado', 'dispensado');
  await expect(review.getByText('Dispensável no seu contexto')).toBeVisible();
  // Each rule starts closed: the name and the badge stay in view, the reason and the risk open on demand.
  await expect(review.getByText('Um erro passa sem um segundo olhar.')).toBeHidden();
  await review.locator('summary').press('Enter');
  await expect(review.getByText('Um erro passa sem um segundo olhar.')).toBeVisible();
  await expect(secao.getByRole('status')).toHaveText(/Dispensáveis no seu contexto: 1 de \d+\./);
  const no = page.locator('[data-flow-stage] [data-id="cho_orq_c4"]').first();
  await expect(no).toHaveAttribute('data-dispensado', '');
  await expect(no).toBeVisible();
  await secao.getByLabel('Impacto se der errado').selectOption('alto');
  await expect(review).toHaveAttribute('data-estado', 'faca');
  await expect(no).not.toHaveAttribute('data-dispensado', '');
});

test('a seção vem logo abaixo do diagrama, antes das vistas da visão geral', async ({ page }) => {
  await page.goto(`${FLUXO}#view=geral`);
  await expect(page.locator('[data-flow-vista]')).toBeVisible();
  await expect(page.locator('[data-flow-controls] + .contexto + [data-flow-vista]')).toHaveCount(1);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('as regras continuam na página, com risco e alternativa', async ({ page }) => {
    await page.goto(FLUXO);
    const review = page.locator('[data-contexto-no="cho_orq_c4"]');
    await expect(review).toContainText('Um erro passa sem um segundo olhar.');
    await expect(review).toContainText('checklist de revisão');
  });
});
