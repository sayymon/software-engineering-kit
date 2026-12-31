// SPDX-License-Identifier: MIT
// Data center of the catalog as a list (spec catalogo-data-center-3d, phase 1).
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const URL_PT = '/pt-BR/datacenter/';
const pronta = (page: Page) => expect(page.locator('[data-island="datacenter"][data-pronto="true"]')).toBeVisible();
const titulo = (page: Page) => page.locator('.dc h2:visible');
const violacoes = async (page: Page) =>
  (await new AxeBuilder({ page }).include('.dc').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()).violations.map((v) => v.id);

test('da recepção até um produto em três escolhas, só com teclado, e de volta com Esc', async ({ page }) => {
  await page.goto(URL_PT);
  await pronta(page);
  await page.getByRole('link', { name: 'Armazenamento', exact: true }).press('Enter');
  await expect(titulo(page)).toHaveText('Armazenamento');
  await expect(titulo(page)).toBeFocused();
  await page.locator('[data-rack="banco_relacional"] a').press('Enter');
  await expect(titulo(page)).toHaveText('Banco relacional');
  await page.locator('#dc-painel').getByRole('link', { name: 'MySQL', exact: true }).press('Enter');
  await expect(titulo(page)).toHaveText('MySQL');
  await expect(page.getByRole('link', { name: 'Abrir o site oficial' })).toHaveAttribute('href', /^https:/);

  await page.keyboard.press('Escape');
  await expect(page.locator('#dc-painel').getByRole('link', { name: 'MySQL', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-rack="banco_relacional"] a')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-porta="armazenamento"] a')).toBeFocused();
  await expect(page).toHaveURL(/\/datacenter\/$/);
  await page.goBack();
  await expect(titulo(page)).toHaveText('Armazenamento');
});

test('link pronto abre o item nos dois idiomas, e a trilha volta', async ({ page }) => {
  await page.goto(`${URL_PT}#sala=armazenamento&rack=banco_relacional&item=postgresql`);
  await expect(titulo(page)).toHaveText('PostgreSQL');
  await page.locator('details.idioma > summary').click();
  await page.locator('details.idioma .lang-switch a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/en\/datacenter\/#sala=armazenamento&rack=banco_relacional&item=postgresql$/);
  await expect(titulo(page)).toHaveText('PostgreSQL');
  await page.locator('#dc-trilha').getByRole('link', { name: 'Storage' }).click();
  await expect(titulo(page)).toHaveText('Storage');
});

test('lugar que não existe mais abre o nível anterior e avisa', async ({ page }) => {
  await page.goto(`${URL_PT}#sala=armazenamento&rack=banco_relacional&item=sumiu`);
  await expect(titulo(page)).toHaveText('Banco relacional');
  await expect(page.locator('#dc-aviso')).toBeVisible();
  await expect(page).toHaveURL(/rack=banco_relacional$/);
});

test('os itens só são baixados ao abrir um rack, uma vez por sala, e a falha tem nova tentativa', async ({ page }) => {
  const pedidos: string[] = [];
  let falhar = true;
  await page.route('**/api/datacenter/*.json', (r) => {
    pedidos.push(r.request().url().split('/').at(-1)!);
    return falhar ? r.abort() : r.continue();
  });
  await page.goto(`${URL_PT}#sala=redes`);
  await pronta(page);
  expect(pedidos).toEqual([]);
  await page.locator('[data-rack="dns_dominios"] a').click();
  await expect(page.locator('#dc-painel')).toContainText('Não foi possível carregar');
  falhar = false;
  await page.getByRole('button', { name: 'Tentar de novo' }).click();
  await expect(titulo(page)).toHaveText('DNS e domínios');
  await page.goBack();
  await page.locator('[data-rack="cdn_distribuicao_conteudo"] a').click();
  await expect(titulo(page)).toHaveText('CDN');
  expect(pedidos).toEqual(['redes.json', 'redes.json']);
});

test('"Ver na lista do catálogo" abre o catálogo com o filtro', async ({ page }) => {
  await page.goto(`${URL_PT}#sala=armazenamento&rack=banco_relacional`);
  await page.getByRole('link', { name: 'Ver na lista do catálogo' }).click();
  await expect(page).toHaveURL(/\/catalog\/#.*categorias=banco_relacional/);
});

test('sem JavaScript, a página lista todas as salas e racks com links', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL })).newPage();
  await page.goto(URL_PT);
  await expect(page.locator('.dc-sala:visible')).toHaveCount(11);
  await page.getByRole('link', { name: 'Cofre', exact: true }).click();
  await expect(page).toHaveURL(/#sala=cofre$/);
  await page.locator('[data-rack="banco_relacional"] a').click();
  await expect(page.locator('h1')).toHaveText('Banco relacional');
});

for (const largura of [1280, 320])
  test(`axe e largura em ${largura} px, em todos os níveis`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    for (const hash of ['', '#sala=ia', '#sala=biblioteca&rack=tipo-algoritmo-1', '#sala=armazenamento&rack=banco_relacional&item=postgresql']) {
      await page.goto('about:blank');
      await page.goto(URL_PT + hash);
      await pronta(page);
      expect(await violacoes(page), hash).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), hash).toBeLessThanOrEqual(0);
    }
  });

test.describe('cena 3D', () => {
  const comCena = (page: Page) => expect(page.locator('#dc-tela[data-pronta="true"]')).toBeVisible({ timeout: 20_000 });

  test('pela porta se chega à sala, e o nome do rack abre o rack, com menos de 150 chamadas de desenho', async ({ page }) => {
    await page.goto(URL_PT);
    await comCena(page);
    await page.locator('#dc-rotulos [data-de="armazenamento"]').click();
    await expect(titulo(page)).toHaveText('Armazenamento');
    await expect(page.locator('#dc-tela')).toBeInViewport();
    await page.locator('#dc-rotulos [data-de="banco_relacional"]').click();
    await expect(titulo(page)).toHaveText('Banco relacional');
    await expect.poll(async () => Number(await page.locator('#dc-tela').getAttribute('data-desenhos'))).toBeGreaterThan(0);
    expect(Number(await page.locator('#dc-tela').getAttribute('data-desenhos'))).toBeLessThanOrEqual(150);
  });

  test('a escolha de ver só a lista fica guardada e não carrega a cena', async ({ page }) => {
    await page.goto(URL_PT);
    await comCena(page);
    await page.getByRole('button', { name: 'Ver só a lista' }).click();
    await expect(page.locator('#dc-palco')).toBeHidden();
    await page.reload();
    await pronta(page);
    await expect(page.locator('#dc-tela canvas')).toHaveCount(0);
    await page.getByRole('button', { name: 'Mostrar a cena 3D' }).click();
    await comCena(page);
  });

  test('sem WebGL a página avisa e a lista segue funcionando', async ({ page }) => {
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await page.goto(`${URL_PT}#sala=armazenamento&rack=banco_relacional`);
    await expect(page.locator('#dc-semcena')).toBeVisible();
    await expect(page.locator('#dc-palco')).toBeHidden();
    await expect(titulo(page)).toHaveText('Banco relacional');
  });

  test('com menos movimento não há o que pausar', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${URL_PT}#sala=coworking`);
    await comCena(page);
    await expect(page.getByRole('button', { name: 'Pausar o movimento' })).toBeHidden();
  });
});
