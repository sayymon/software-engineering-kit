// SPDX-License-Identifier: MIT
// Fluxo em 3D (spec variantes-e-fluxos-3d, design-3d.md): os mesmos passos do 2D, abrir por clique e por teclado, variante, papel,
// volta ao 2D sem WebGL, download só quando a pessoa escolhe e acessibilidade.
import AxeBuilder from '@axe-core/playwright';
import { escolherPerspectiva } from './helpers/perspectiva';
import { expect, test, type Page } from '@playwright/test';

const FLUXO = '/pt-BR/flows/feature/';
const palco = (page: Page) => page.locator('[data-flow-stage]');
const passo = (page: Page, id: string) => page.locator(`.flow-3d [data-id="${id}"]`);
async function abrir(page: Page, hash: string): Promise<void> {
  await page.goto(FLUXO + hash);
  await expect(palco(page)).toHaveAttribute('data-rendered', 'true', { timeout: 60_000 });
}
const ids = (page: Page, seletor: string) => page.locator(seletor).evaluateAll((nos) => nos.map((n) => n.getAttribute('data-id')).sort());

test('desenha os mesmos passos do 2D, e o Three.js só chega quando a pessoa escolhe', async ({ page }) => {
  const pedidos: string[] = [];
  page.on('request', (r) => pedidos.push(r.url()));
  await abrir(page, '#view=raia:feat_spc&persp=mermaid');
  const plano = await ids(page, '.flow-diagrama g.node[data-id]');
  expect(pedidos.filter((u) => /cena-3d/.test(u))).toEqual([]);
  await escolherPerspectiva(page, '3d');
  await expect(palco(page)).toHaveAttribute('data-perspectiva', '3d');
  await expect(page.locator('.flow-3d canvas')).toBeVisible();
  await expect.poll(() => ids(page, '.flow-3d [data-id]')).toEqual(plano); // the cards come after the canvas, with the roles and the artifacts
  expect(pedidos.some((u) => /cena-3d/.test(u))).toBe(true);
  expect(page.url()).toContain('persp=3d');
});

test('abre o passo por clique e por teclado, e a raia recolhida se expande', async ({ page }) => {
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  await passo(page, 'feat_spc_g1').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await passo(page, 'feat_spc_g3').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await abrir(page, '#view=geral&persp=3d');
  await passo(page, 'cluster:feat_ent').click();
  await expect(passo(page, 'feat_ent_t1')).toBeVisible();
});

test('Tab leva a câmera ao passo que estava fora da tela', async ({ page }) => {
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  const ultimo = passo(page, 'feat_spc_t5');
  await page.keyboard.press('Tab');
  await ultimo.focus();
  await expect
    .poll(async () => {
      const [a, b] = [await ultimo.boundingBox(), await palco(page).boundingBox()];
      return !!a && !!b && a.x >= b.x && a.x + a.width <= b.x + b.width;
    })
    .toBe(true);
});

test('arrastar anda pelo fluxo sem abrir o passo', async ({ page }) => {
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  await palco(page).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  const antes = (await passo(page, 'feat_spc_g1').boundingBox())!;
  await page.mouse.move(antes.x + 20, antes.y + 10);
  await page.mouse.down();
  await page.mouse.move(antes.x - 180, antes.y + 10, { steps: 6 });
  await page.mouse.up();
  await expect.poll(async () => (await passo(page, 'feat_spc_g1').boundingBox())!.x).toBeLessThan(antes.x - 80);
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('variante e papel marcam os cartões', async ({ page }) => {
  await abrir(page, '#view=raia:feat_spc&persp=3d&var=camada:back&papel=arquiteto');
  await expect(passo(page, 'feat_spc_t6')).toHaveAttribute('data-fora', /.*/);
  await expect(passo(page, 'feat_spc_t4')).not.toHaveAttribute('data-fora', /.*/);
  await expect(page.locator('.flow-3d .flow-selos-texto').first()).toBeVisible();
});

test('sem WebGL, avisa e mostra o fluxo em 2D', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  await expect(page.locator('.flow-3d__aviso')).toContainText('2D');
  await expect(page.locator('.flow-diagrama [data-id="feat_spc_g1"]')).toBeVisible();
});

test('axe não acha problema com o 3D aberto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  const r = await new AxeBuilder({ page }).include('[data-flow-stage]').analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('cada passo e cada etapa mostram quem faz e os artefatos, e o resto da lista abre no passo ativo', async ({ page }) => {
  await abrir(page, '#persp=3d');
  const etapa = page
    .locator('.flow-3d__cartao')
    .filter({ has: page.locator('.flow-3d__papeis') })
    .first();
  await expect(etapa.locator('.flow-3d__papeis li').first()).not.toBeEmpty();
  await expect(page.locator('.flow-3d__sai li').first()).not.toBeEmpty();
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  const cartao = page
    .locator('.flow-3d__cartao')
    .filter({ has: page.locator('.flow-3d__dados .flow-3d__mais') })
    .first();
  const resto = cartao.locator('.flow-3d__dados .flow-3d__resto').first();
  const largura = async (): Promise<number> => (await resto.boundingBox())?.width ?? 0;
  expect(await largura()).toBeLessThan(3);
  await cartao.locator('.flow-3d__passo').focus();
  await expect(cartao).toHaveAttribute('data-ativo', '');
  expect(await largura()).toBeGreaterThan(20);
});

test('no celular, o toque abre o passo e o dedo na vertical rola a página', async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 412, height: 839 }, hasTouch: true, isMobile: true });
  const page = await contexto.newPage();
  await abrir(page, '#view=raia:feat_spc&persp=3d');
  const gesto = () => page.locator('.flow-3d').evaluate((e) => getComputedStyle(e).touchAction);
  expect(await gesto()).toBe('pan-y');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(412);
  await page.locator('.flow-3d__passo').first().tap();
  await expect(page.getByRole('dialog')).toBeVisible();
  await contexto.close();
});

test('o mouse sobre a seta mostra a condição e os passos que ela une, e o toque faz o mesmo', async ({ page, browser }) => {
  // Middle of the gap between a step and the next one, where their link passes.
  const naSeta = async (p: Page): Promise<{ x: number; y: number }> => {
    await palco(p).evaluate((e) => e.scrollIntoView({ block: 'center' }));
    const caixa = async (nome: string) => (await p.locator('.flow-3d__passo', { hasText: nome }).first().boundingBox())!;
    let antes = await caixa('Entender a necessidade');
    await expect
      .poll(async () => {
        const agora = await caixa('Entender a necessidade');
        const parado = Math.abs(agora.x - antes.x) < 0.5;
        antes = agora;
        return parado;
      })
      .toBe(true);
    const para = await caixa('Levantar e enriquecer');
    return { x: (antes.x + antes.width + para.x) / 2, y: (antes.y + antes.height / 2 + para.y + para.height / 2) / 2 };
  };
  const dica = (p: Page) => p.locator('.flow-3d__dica');
  await abrir(page, '#view=raia:feat_orq&persp=3d');
  await expect(dica(page)).toBeHidden();
  const m = await naSeta(page);
  await page.mouse.move(m.x, m.y);
  await expect(dica(page)).toContainText('Necessidade e contexto entendidos');
  await expect(dica(page)).toContainText('Levantar e enriquecer os requisitos');
  await page.locator('.flow-3d__passo').first().hover();
  await expect(dica(page)).toBeHidden();
  const contexto = await browser.newContext({ viewport: { width: 1000, height: 900 }, hasTouch: true });
  const toque = await contexto.newPage();
  await abrir(toque, '#view=raia:feat_orq&persp=3d');
  const d = await naSeta(toque);
  await toque.touchscreen.tap(d.x, d.y);
  await expect(dica(toque)).toContainText('Necessidade e contexto entendidos');
  await contexto.close();
});

test('o artefato abre no painel, a contagem só existe a partir de 3 e passar o mouse nela abre a lista', async ({ page }) => {
  await abrir(page, '#view=raia:feat_orq&persp=3d');
  const contagens = await page.locator('.flow-3d__mais').allTextContents();
  expect(contagens.length).toBeGreaterThan(0);
  expect(contagens.map((c) => Number(c.slice(1))).filter((n) => n < 3)).toEqual([]);
  await palco(page).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  const cartao = page.locator('.flow-3d__cartao').filter({ has: page.locator('[data-id="feat_orq_c1"]') });
  // The count gives its place to the names as soon as the pointer is on it, so `hover()` would wait for it forever.
  const contagem = (await cartao.locator('.flow-3d__sai .flow-3d__mais').boundingBox())!;
  await page.mouse.move(contagem.x + contagem.width / 2, contagem.y + contagem.height / 2);
  await expect(cartao).toHaveAttribute('data-ativo', '');
  const ultimo = cartao.locator('.flow-3d__sai button').last();
  const nome = (await ultimo.textContent())!;
  await ultimo.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('heading', { level: 2 })).toHaveText(nome);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(ultimo).toBeFocused();
});

test('o passo que chama uma etapa mostra no painel os papéis e os artefatos dela', async ({ page }) => {
  await abrir(page, '#view=raia:feat_orq&persp=3d&no=feat_orq_c12');
  const painel = page.getByRole('dialog');
  for (const secao of ['papeis', 'entradas', 'saidas']) await expect(painel.locator(`[data-flow-secao="${secao}"] li`).first()).toBeVisible();
});

test('o nome da raia abre o painel de quem a chama, e quem chama fica à esquerda e leva à raia dele', async ({ page }) => {
  await abrir(page, '#view=raia:feat_ent&persp=3d');
  await page.locator('button.flow-3d__placa', { hasText: 'Entendimento da necessidade' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { level: 2 })).toHaveText('Entender a necessidade e o contexto');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  const quemChama = page.locator('[data-vai-para="feat_orq"]');
  const primeiro = page.locator('.flow-3d__passo[data-tipo="inicio"]');
  expect((await quemChama.boundingBox())!.x).toBeLessThan((await primeiro.boundingBox())!.x);
  await quemChama.click();
  await expect(passo(page, 'feat_orq_c1')).toBeVisible();
  await expect(page.locator('button.flow-3d__placa')).toHaveCount(0);
});

test.describe('primeira visita', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('abre em 3D no mesmo enquadramento do Ajustar, e o passo sob o mouse cresce para ser lido', async ({ page }) => {
    await abrir(page, '');
    await expect(palco(page)).toHaveAttribute('data-perspectiva', '3d');
    const zoom = page.locator('[data-flow-zoom="reset"]');
    const aoAbrir = await zoom.textContent();
    await page.locator('[data-flow-zoom="ajustar"]').click();
    await expect(zoom).toHaveText(aoAbrir!);
    await palco(page).evaluate((e) => e.scrollIntoView({ block: 'center' }));
    const alvo = passo(page, 'feat_orq_c1');
    const antes = (await alvo.boundingBox())!;
    await page.mouse.move(antes.x + antes.width / 2, antes.y + antes.height / 2);
    await expect.poll(async () => (await alvo.boundingBox())!.width).toBeGreaterThan(antes.width * 1.5);
  });

  test('quem pede menos movimento começa no 2D', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await abrir(page, '');
    await expect(palco(page)).toHaveAttribute('data-perspectiva', 'mermaid');
  });
});
