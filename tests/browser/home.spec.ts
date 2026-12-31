// SPDX-License-Identifier: MIT
// Immersive Home: four scenes over one WebGL stage. Chromium runs WebGL through SwiftShader (software), so only behavior is
// checked here. Frames per second are measured locally with ?fps.
import { expect, test, type Page } from '@playwright/test';

test.use({
  launchOptions: { args: ['--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] },
  viewport: { width: 1440, height: 900 },
});

const CENAS = ['apresentacao', 'fluxos', 'catalogo', 'jornadas'] as const;

async function abrir(page: Page) {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  await page.goto('/pt-BR/');
  await page.waitForSelector('[data-home][data-palco="pronto"]', { timeout: 60_000 });
  return erros;
}

test('quatro cenas em ordem, um único palco e nenhum menu no topo', async ({ page }) => {
  const erros = await abrir(page);
  expect(await page.locator('[data-cena]').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.cena))).toEqual([...CENAS]);
  await expect(page.locator('canvas#palco')).toHaveCount(1);
  await expect(page.locator('nav.atalhos')).toHaveCount(0);
  await expect(page.locator('header.site-header')).toHaveCount(0);
  await expect(page.locator('nav.home-lang a')).toHaveCount(2);
  await expect(page.locator('.hero-actions a.glass-btn:not([data-mcp])')).toHaveText('3D');
  await expect(page.locator('.hero-actions a.glass-btn:not([data-mcp])')).toHaveAccessibleName('Explorar o Kit em 3D');
  await expect(page.locator('.cena[data-cena="apresentacao"] .lede')).toContainText('Seu mapa para engenharia de software');
  expect(erros).toEqual([]);
});

test('o indicador acompanha a rolagem e leva à cena escolhida', async ({ page }) => {
  await abrir(page);
  await expect(page.locator('[data-home]')).toHaveAttribute('data-cena-ativa', 'apresentacao');
  await page.locator('[data-cena-link="catalogo"]').click();
  await expect(page.locator('[data-home]')).toHaveAttribute('data-cena-ativa', 'catalogo');
  await expect(page.locator('[data-cena-link="catalogo"]')).toHaveAttribute('aria-current', 'true');
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('[data-home]')).toHaveAttribute('data-cena-ativa', 'apresentacao');
});

test('a rolagem continua do navegador e a faixa de cada cena vira progresso de 0 a 1', async ({ page }) => {
  await abrir(page);
  await page.locator('[data-cena="fluxos"]').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const s = document.querySelector('[data-cena="fluxos"]') as HTMLElement;
    window.scrollTo(0, s.offsetTop + s.offsetHeight * 0.4);
  });
  await expect
    .poll(async () => Number(await page.locator('[data-cena="fluxos"]').evaluate((e) => (e as HTMLElement).style.getPropertyValue('--p'))))
    .toBeGreaterThan(0.1);
  const p = Number(await page.locator('[data-cena="fluxos"]').evaluate((e) => (e as HTMLElement).style.getPropertyValue('--p')));
  expect(p).toBeLessThanOrEqual(1);
});

// spec home-cenas-e-mapas: the pointer or the focus on a chip draws its icon and shows its caption; the click follows the link.
test('na cena de fluxos o foco num chip mostra a legenda e o clique abre o fluxo, sem dica nem botão', async ({ page }) => {
  await abrir(page);
  await expect(page.locator('[data-cena="apresentacao"] .lede')).toContainText('Decida com segurança, construa com método');
  await page.locator('[data-cena-link="fluxos"]').click();
  await expect(page.locator('[data-cena="fluxos"] .eyebrow')).toHaveText('Software & AI');
  await expect(page.locator('[data-cena="fluxos"] .flow-dica, [data-cena="fluxos"] .cena-acao')).toHaveCount(0);
  await expect(page.locator('[data-cena="fluxos"] .flow-legenda')).toBeHidden();
  expect(await page.locator('[data-cena="fluxos"] .home-chips a svg').count()).toBe(20);
  const bug = page.locator('[data-demanda="bug"]');
  await bug.hover();
  await expect(bug).toHaveClass(/em-foco/);
  await expect(page.locator('[data-cena="fluxos"] .flow-nome')).toHaveText('Bug');
  await expect(page.locator('[data-cena="fluxos"] .flow-desc')).toContainText('defeito');
  await page.locator('[data-demanda="feature"]').focus();
  await expect(page.locator('[data-cena="fluxos"] .flow-nome')).toHaveText('Feature');
  await bug.click();
  await expect(page).toHaveURL(/\/pt-BR\/flows\/bug\/$/);
});

test('catálogo: chips levam às listas, sem "Ver em lista", e o 3D explica a perspectiva', async ({ page }) => {
  await abrir(page);
  await expect(page.locator('.home-count')).toHaveCount(0);
  await page.locator('[data-cena-link="catalogo"]').click();
  await expect(page.locator('[data-cena="catalogo"] [data-acao="lista"]')).toHaveCount(0);
  await expect(page.locator('[data-cena="catalogo"] [data-grupo="catalogo"]')).toHaveText('Ferramentas');
  await expect(page.locator('[data-cena="catalogo"] [data-grupo="artefatos"]')).toHaveText('Artefatos');
  for (const tipo of ['caso-de-uso', 'funcionalidade', 'empresa', 'benchmark']) {
    await expect(page.locator(`[data-cena="catalogo"] [data-tipo-home="${tipo}"]`)).toHaveAttribute('href', new RegExp(`/pt-BR/catalog/#tipo=${tipo}$`));
  }
  await page.locator('[data-cena="catalogo"] [data-grupo="fundamentos"]').hover();
  await expect(page.locator('[data-cena="catalogo"] .flow-nome')).toHaveText('Fundamentos');
  const tres = page.locator('[data-cena="catalogo"] [data-acao="3d"]');
  await expect(tres).toHaveAttribute('href', /\/pt-BR\/ecossistema\/$/);
  await tres.hover();
  await expect(page.locator('[data-cena="catalogo"] .flow-desc')).toContainText('perspectiva em 3D do Kit');
  await page.locator('[data-cena="catalogo"] [data-grupo="fundamentos"]').click();
  await expect(page).toHaveURL(/\/pt-BR\/fundamentals\/$/);
});

test('jornadas: rótulo de carreira, sem botões, foco muda a legenda e o clique abre a página', async ({ page }) => {
  await abrir(page);
  await page.locator('[data-cena-link="jornadas"]').click();
  await expect(page.locator('[data-cena="jornadas"] .eyebrow')).toHaveText('Carreira e Aprendizado');
  await expect(page.locator('[data-cena="jornadas"] [data-acao]')).toHaveCount(0);
  await expect(page.locator('[data-cena="jornadas"] [data-tipo-home="cargo"]')).toHaveAttribute('href', /\/pt-BR\/journeys\/cargos\/$/);
  await expect(page.locator('[data-cena="jornadas"] [data-tipo-home="etapa_de_selecao"]')).toHaveAttribute('href', /\/pt-BR\/journeys\/selecao\/$/);
  await page.locator('[data-cena="jornadas"] [data-tipo-home="certificacao"]').hover();
  await expect(page.locator('[data-cena="jornadas"] .flow-nome')).toHaveText('Certificações');
  await page.locator('[data-cena="jornadas"] [data-tipo-home="certificacao"]').click();
  await expect(page).toHaveURL(/\/pt-BR\/certifications\/$/);
});

test('mapas do kit: um chip por mapa, legenda no foco e destinos que existem', async ({ page, request }) => {
  await abrir(page);
  await expect(page.locator('#titulo-fim')).toHaveText('Mapas do kit');
  const mapas = page.locator('#fim [data-mapa]');
  await expect(mapas).toHaveCount(13);
  await expect(mapas.first()).toHaveAttribute('data-mapa', 'comece');
  for (const href of await mapas.evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))) expect((await request.get(href)).status()).toBe(200);
  await expect(page.locator('#fim a', { hasText: 'Todos os mapas' })).toHaveAttribute('href', '/pt-BR/hubs/');
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.locator('[data-mapa="skills"]').hover();
  await expect(page.locator('#fim .flow-nome')).toHaveText('Skills de agentes');
  await expect(page.locator('[data-cena="jornadas"] .flow-legenda')).toBeHidden();
});

test('termos aleatórios do catálogo flutuam na primeira cena, são links e mudam a cada visita', async ({ page, browser }) => {
  await abrir(page);
  await expect.poll(() => page.locator('#termos .termo-voador').count(), { timeout: 20_000 }).toBeGreaterThan(10);
  const termos = await page
    .locator('#termos .termo-voador')
    .evaluateAll((els) => els.map((e) => ({ t: e.textContent, h: (e as HTMLAnchorElement).getAttribute('href') })));
  for (const t of termos) {
    expect(t.t).toBeTruthy();
    expect(t.h).toMatch(/^\/pt-BR\/.+\/$/);
  }
  expect(new Set(termos.map((t) => t.t)).size).toBe(termos.length);
  const tipos = new Set(await page.locator('#termos .termo-voador').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.tipo)));
  expect(tipos.size).toBeGreaterThan(4);
  // A second visit draws a different set.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const outra = await ctx.newPage();
  await outra.goto('/pt-BR/');
  await expect.poll(() => outra.locator('#termos .termo-voador').count(), { timeout: 20_000 }).toBeGreaterThan(10);
  const segundos = await outra.locator('#termos .termo-voador').evaluateAll((els) => els.map((e) => e.textContent));
  expect(segundos.join('|')).not.toBe(termos.map((t) => t.t).join('|'));
  await ctx.close();
});

test('os termos nunca passam atrás do texto nem da busca, e nas outras cenas aparecem em menor número', async ({ page }) => {
  await abrir(page);
  await expect.poll(() => page.locator('#termos .termo-voador').count(), { timeout: 20_000 }).toBeGreaterThan(10);
  const medir = () =>
    page.evaluate(() => {
      const texto = document.querySelector('.cena[data-ativa="true"] .cena-texto')!.getBoundingClientRect();
      const busca = document.querySelector('.cena[data-ativa="true"] input[type="search"]')?.getBoundingClientRect();
      const cruza = (a: DOMRect, b: DOMRect) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      let visiveis = 0;
      let atrasDoTexto = 0;
      for (const el of document.querySelectorAll<HTMLElement>('#termos .termo-voador')) {
        if (Number(el.style.getPropertyValue('--o')) < 0.05) continue;
        visiveis++;
        const r = el.getBoundingClientRect();
        if (cruza(r, texto) || (busca && cruza(r, busca))) atrasDoTexto++;
      }
      return { visiveis, atrasDoTexto };
    });
  await page.waitForTimeout(800);
  const inicial = await medir();
  expect(inicial.visiveis).toBeGreaterThan(10);
  expect(inicial.atrasDoTexto).toBe(0);
  await page.locator('[data-cena-link="catalogo"]').click();
  await page.waitForTimeout(1500);
  const noCatalogo = await medir();
  expect(noCatalogo.visiveis).toBeGreaterThan(2);
  expect(noCatalogo.visiveis).toBeLessThan(inicial.visiveis);
  expect(noCatalogo.atrasDoTexto).toBe(0);
});

test('clicar em um termo abre a página dele', async ({ page }) => {
  await abrir(page);
  await expect.poll(() => page.locator('#termos .termo-voador').count(), { timeout: 20_000 }).toBeGreaterThan(10);
  // The terms move every frame and one of them is renamed every 2.2 s, so a locator click (which waits for a stable
  // element) can land on a term renamed in between. Click a point like a person does, and record the href of the term
  // under the pointer at the moment of the click: sessionStorage survives the same-origin navigation.
  await page.evaluate(() =>
    document.addEventListener(
      'click',
      (e) => {
        const termo = (e.target as Element | null)?.closest<HTMLAnchorElement>('#termos .termo-voador');
        sessionStorage.setItem('termo-clicado', termo?.getAttribute('href') ?? '');
      },
      { capture: true },
    ),
  );
  // Pick a term that is actually on top at its center (some sit behind the scene text) and is not being renamed, then
  // hover and click it; hovering holds the renewal of that term (termos.ts skips a hovered term), as it does for a person.
  // Under load the term can drift off the point before the click, so the whole step is retried, like a second click.
  const inicio = new URL(page.url()).pathname;
  await expect(async () => {
    // A previous attempt that already navigated is not repeated.
    if (new URL(page.url()).pathname !== inicio) return;
    const alvo = await page.evaluate(() => {
      for (const el of document.querySelectorAll<HTMLAnchorElement>('#termos .termo-voador')) {
        if (el.classList.contains('trocando')) continue;
        const r = el.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        if (x < 5 || y < 5 || x > innerWidth - 5 || y > innerHeight - 5) continue;
        if (document.elementFromPoint(x, y) === el) return { x, y };
      }
      return null;
    });
    expect(alvo).toBeTruthy();
    await page.mouse.move(alvo!.x, alvo!.y);
    await page.mouse.click(alvo!.x, alvo!.y);
    await page.waitForURL((u) => u.pathname !== inicio, { timeout: 5_000, waitUntil: 'commit' });
  }).toPass({ timeout: 40_000 });
  await page.waitForLoadState('domcontentloaded');
  const href = await page.evaluate(() => sessionStorage.getItem('termo-clicado'));
  expect(href).toMatch(/^\/.+/);
  expect(new URL(page.url()).pathname).toBe(href);
});

test('a cena ativa fica legível logo depois de pular pelo indicador, sem rolar mais', async ({ page }) => {
  await abrir(page);
  for (const id of ['fluxos', 'catalogo', 'jornadas']) {
    await page.locator(`[data-cena-link="${id}"]`).click();
    await expect
      .poll(async () => Number(await page.locator(`[data-cena="${id}"] .cena-texto`).evaluate((e) => getComputedStyle(e).opacity)))
      .toBeGreaterThan(0.95);
  }
});

test('uma rolagem completa não gera exceções nem cria um segundo canvas', async ({ page }) => {
  const erros = await abrir(page);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(60);
  }
  await expect(page.locator('canvas#palco')).toHaveCount(1);
  expect(erros).toEqual([]);
});

test('com movimento reduzido a home vira seções estáticas com os mesmos links', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/pt-BR/');
  await expect(page.locator('html.home-imersiva')).toHaveCount(0);
  await expect(page.locator('canvas#palco')).toHaveCount(0);
  for (const id of CENAS) await expect(page.locator(`[data-cena="${id}"]`)).toBeVisible();
  const links = await page.locator('main a[href]').evaluateAll((as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute('href')))]);
  for (const l of ['/pt-BR/tools/', '/pt-BR/flows/', '/pt-BR/journeys/', '/pt-BR/certifications/', '/pt-BR/ecossistema/', '/pt-BR/hubs/'])
    expect(links).toContain(l);
  await expect(page.locator('#fim [data-mapa]')).toHaveCount(13);
  await ctx.close();
});

test('sem WebGL a home mostra as seções estáticas', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, tipo: string, ...resto: unknown[]) {
      if (/webgl/i.test(tipo)) return null;
      return (original as (...a: unknown[]) => unknown).call(this, tipo, ...resto);
    } as typeof original;
  });
  await page.goto('/pt-BR/');
  await expect(page.locator('html.home-imersiva')).toHaveCount(0);
  await expect(page.locator('[data-cena="jornadas"]')).toBeVisible();
});

test('o link para pular a apresentação leva ao fim da página', async ({ page }) => {
  await abrir(page);
  await page.locator('a.pular').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#fim')).toBeInViewport();
});

// correcoes-da-avaliacao, D18: no celular, os termos não passam sob o seletor de idioma nem se sobrepõem entre si.
test.describe('no celular', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test('os termos ficam livres do seletor de idioma e uns dos outros', async ({ page }) => {
    await abrir(page);
    await expect.poll(() => page.locator('#termos .termo-voador').count(), { timeout: 20_000 }).toBeGreaterThan(4);
    const conflitos: string[] = [];
    for (let i = 0; i < 5; i++) {
      await page.waitForTimeout(600);
      conflitos.push(
        ...(await page.evaluate(() => {
          const cruza = (a: DOMRect, b: DOMRect) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          const idioma = document.querySelector('.home-lang')!.getBoundingClientRect();
          const visiveis = [...document.querySelectorAll<HTMLElement>('#termos .termo-voador')]
            .filter((el) => Number(el.style.getPropertyValue('--o')) >= 0.05)
            .map((el) => ({ nome: el.textContent ?? '', r: el.getBoundingClientRect() }));
          const achados = visiveis.filter((t) => cruza(t.r, idioma)).map((t) => `idioma: ${t.nome}`);
          for (let a = 0; a < visiveis.length; a++)
            for (let b = a + 1; b < visiveis.length; b++) if (cruza(visiveis[a].r, visiveis[b].r)) achados.push(`${visiveis[a].nome} x ${visiveis[b].nome}`);
          return achados;
        })),
      );
    }
    expect(conflitos).toEqual([]);
  });
});
