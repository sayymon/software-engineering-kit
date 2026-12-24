// SPDX-License-Identifier: MIT
// Catálogo de ferramentas no navegador.
// Requisito 8.8: ilha do catálogo — busca por substring, facetas, "N de M", "Limpar filtros", estado no hash.
import { expect, test, type Page } from '@playwright/test';

async function abrir(page: Page, url = '/pt-BR/catalog/') {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') erros.push(m.text());
  });
  await page.goto(url);
  await page.locator('[data-catalog-count]').waitFor();
  return erros;
}

const itens = (page: Page) => page.locator('li[data-item-id]');
const contagem = (page: Page) => page.locator('[data-catalog-count]');

test('abre o catálogo e carrega a ilha', async ({ page }) => {
  const erros = await abrir(page);
  await expect(page.locator('[data-island="catalog"]')).toBeVisible();
  await expect(page.locator('#catalog-busca')).toBeVisible();
  expect(erros).toEqual([]);
});

test('busca por substring filtra os itens', async ({ page }) => {
  const erros = await abrir(page);
  const antes = await contagem(page).textContent();
  await page.locator('#catalog-busca').fill('Spring');
  await expect(contagem(page)).not.toHaveText(antes ?? '');
  await expect(itens(page).first()).toContainText(/spring/i);
  expect(erros).toEqual([]);
});

test('filtro por tipo reduz o resultado e vai para o hash', async ({ page }) => {
  const erros = await abrir(page);
  await page.locator('[data-catalog-filter-toggle]').click();
  await page.locator('[data-catalog-filter-field="tipo"]').check();
  await page.locator('details[data-campo="tipo"] summary').click();
  await page.locator('input[data-campo="tipo"][data-valor="skill"]').check();
  await expect(page).toHaveURL(/#tipo=skill/);
  await expect(page.locator('li[data-item-id="tdd"]')).toBeVisible();
  expect(erros).toEqual([]);
});

test('estado no hash: abrir URL com busca preserva o filtro', async ({ page }) => {
  const erros = await abrir(page, '/pt-BR/catalog/#q=Spring');
  await expect(page.locator('#catalog-busca')).toHaveValue('Spring');
  await expect(itens(page).first()).toContainText(/spring/i);
  expect(erros).toEqual([]);
});

// correcoes-da-avaliacao, D17: no meio da rolagem, o entorno dos botões flutuantes é a faixa, não o texto de um cartão.
for (const largura of [1400, 390]) {
  test(`botões flutuantes ficam numa faixa, fora dos cartões (${largura} px)`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    const erros = await abrir(page);
    await expect(itens(page).first()).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(100);
    const sobreCartao = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.catalog-filter-toggle, .catalog-category-toggle')]
        .filter((b) => b.checkVisibility())
        .flatMap((b) => {
          const r = b.getBoundingClientRect();
          const meio = (r.top + r.bottom) / 2;
          return [
            [r.left - 8, meio],
            [r.right + 8, meio],
            [(r.left + r.right) / 2, r.top - 6],
          ];
        })
        .filter(([x, y]) => document.elementFromPoint(x, y)?.closest('li[data-item-id]'))
        .map(([x, y]) => `${Math.round(x)},${Math.round(y)}`),
    );
    expect(sobreCartao).toEqual([]);
    expect(erros).toEqual([]);
  });
}

// correcoes-da-avaliacao, D21: "Filtros" aponta o menu que abre.
test('botão Filtros tem aria-controls para o menu', async ({ page }) => {
  await abrir(page);
  const botao = page.locator('[data-catalog-filter-toggle]');
  const alvo = await botao.getAttribute('aria-controls');
  expect(alvo).toBeTruthy();
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator(`#${alvo}`)).toBeVisible();
});

test('papel escolhido abre o grupo "Usadas nos seus passos" e o resumo diz por quê', async ({ page }) => {
  const erros = await abrir(page);
  await page.getByRole('combobox', { name: 'Papel', exact: true }).selectOption('dev');
  await expect(page).toHaveURL(/#papeis=dev$/);
  const grupo = page.locator('[data-catalog-nos-passos]');
  await expect(grupo.getByRole('heading', { name: /Usadas nos seus passos/ })).toBeVisible();
  await grupo.locator('a[data-catalog-open]').first().click();
  const motivo = page.locator('[data-catalog-usada-por] details').first();
  await expect(motivo.locator('summary')).toContainText('Dev');
  await expect(motivo.locator('a').first()).toHaveAttribute('href', /\/flows\/.+#no=.+&papel=/);
  expect(erros).toEqual([]);
});
