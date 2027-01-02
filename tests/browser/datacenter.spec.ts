// SPDX-License-Identifier: MIT
// Data center of the catalog (spec catalogo-data-center-3d): the list and the first person visit.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const URL_PT = '/pt-BR/datacenter/';
const pronta = (page: Page) => expect(page.locator('[data-island="datacenter"][data-pronto="true"]')).toBeVisible();
const comCena = (page: Page) => expect(page.locator('#dc-tela[data-pronta="true"]')).toBeVisible({ timeout: 20_000 });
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
  await pronta(page);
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

/** Status pages of the providers, answered here: the test never depends on the health of a real cloud. */
async function provedoresDeTeste(page: Page): Promise<string[]> {
  const pedidos: string[] = [];
  await page.route(
    (u) => u.hostname !== 'localhost' && u.hostname !== '127.0.0.1',
    (r) => {
      const { href, hostname, pathname } = new URL(r.request().url());
      pedidos.push(href);
      const json = (dados: unknown) => r.fulfill({ json: dados, headers: { 'access-control-allow-origin': '*' } });
      if (hostname === 'status.sentry.io') return r.abort();
      if (hostname === 'status.aws.amazon.com') return r.fulfill({ body: '<rss><channel></channel></rss>', headers: { 'access-control-allow-origin': '*' } });
      if (hostname === 'status.cloud.google.com') return json([]);
      if (pathname.endsWith('/incidents.json'))
        return json({
          incidents: [{ name: 'Falha de teste', status: 'investigating', impact: 'major', created_at: new Date().toISOString(), resolved_at: null }],
        });
      return json({ status: { indicator: hostname === 'www.githubstatus.com' ? 'major' : 'none' } });
    },
  );
  return pedidos;
}
const saude = (page: Page) => page.getByRole('region', { name: 'Saúde dos provedores' });

test('o painel de saúde abre pela lista, só com teclado, e só então lê os provedores', async ({ page }) => {
  const pedidos = await provedoresDeTeste(page);
  await page.addInitScript(() => localStorage.setItem('software-engineering-kit:datacenter-vista', 'lista'));
  await page.goto(URL_PT);
  await pronta(page);
  expect(pedidos).toEqual([]);
  const abrir = page.getByRole('button', { name: 'Saúde dos provedores' });
  await abrir.press('Enter');
  await expect(saude(page).locator('.sd-resumo')).toContainText('1 de 16 provedores com problema aberto');
  await expect(saude(page).locator('[data-provedor="github"]')).toContainText('Interrupção');
  await expect(saude(page).locator('[data-provedor="aws"]')).toContainText('Sem incidentes');
  await expect(saude(page).locator('.sd-lista li', { has: page.getByRole('link', { name: 'Sentry', exact: true }) })).toContainText('Sem resposta');
  await saude(page).locator('[data-provedor="github"]').press('Enter');
  await expect(saude(page).locator('.sd-incidentes')).toContainText('Falha de teste');
  expect(await violacoes(page)).toEqual([]);
  await saude(page).locator('[data-provedor="azure"]').press('Enter');
  await expect(saude(page).locator('.sd-detalhe')).toContainText('não permite que outros sites leiam');
  await expect(saude(page).getByRole('link', { name: 'Página oficial de status' })).toHaveAttribute('href', /azure\.status\.microsoft/);
  await saude(page).getByRole('button', { name: 'Status e monitoramento de disponibilidade' }).click();
  await saude(page).getByLabel('Filtrar ferramentas').fill('downdet');
  await expect(saude(page).locator('.sd-lista li:visible')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(saude(page)).toBeHidden();
  await expect(abrir).toBeFocused();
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
  await page.getByRole('link', { name: 'Segurança', exact: true }).click();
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
  const desenhos = async (page: Page) => Number(await page.locator('#dc-tela').getAttribute('data-desenhos'));

  test('o SEK Bot recebe, sugere um lugar e leva até o rack, com no máximo 150 chamadas de desenho', async ({ page }) => {
    await page.goto(URL_PT);
    await comCena(page);
    const fala = page.getByRole('region', { name: 'SEK Bot' });
    await expect(fala).toContainText('O que você procura no catálogo hoje?');
    expect(await desenhos(page)).toBeLessThanOrEqual(150);
    await fala.getByRole('searchbox').fill('banco para vetores');
    await fala.getByRole('searchbox').press('Enter');
    await fala.getByRole('button', { name: /^Vector store/ }).click();
    await expect(fala).toContainText('eu mostro o caminho');
    await expect(page).toHaveURL(/#sala=armazenamento&rack=vector_store$/);
    await page.getByRole('button', { name: 'Pular a caminhada' }).click();
    await expect(titulo(page)).toHaveText('Vector store');
    await expect(page.locator('#dc-tela #dc-painel')).toBeInViewport();
    await expect.poll(() => desenhos(page)).toBeGreaterThan(0);
    expect(await desenhos(page)).toBeLessThanOrEqual(150);
  });

  test('a procura acha um item pelo nome, e o que não existe tem saída', async ({ page }) => {
    await page.goto(URL_PT);
    await comCena(page);
    const campo = page.locator('#dc-campo');
    await campo.fill('xyzzy');
    await campo.press('Enter');
    await expect(page.locator('#dc-linha')).toContainText('Não achei “xyzzy”');
    await expect(page.getByRole('button', { name: 'Conversar com o SEK AI Bot' })).toBeVisible();
    await campo.fill('PostgreSQL');
    await campo.press('Enter');
    await page.getByRole('button', { name: /^PostgreSQL/ }).click();
    await expect(page).toHaveURL(/item=postgresql$/);
  });

  test('uma gaveta clicada na cena abre o item no painel', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${URL_PT}#sala=armazenamento&rack=banco_relacional`);
    await comCena(page);
    await expect(titulo(page)).toHaveText('Banco relacional');
    const caixa = (await page.locator('#dc-tela canvas').boundingBox())!;
    // The name shows under the pointer over a drawer: finds one and clicks it.
    let nome = '';
    for (let x = 0.4; x < 0.75 && !nome; x += 0.05) {
      await page.mouse.move(caixa.x + caixa.width * x, caixa.y + caixa.height * 0.45);
      const dica = page.locator('#dc-dica');
      const texto = (await dica.isVisible()) ? await dica.textContent() : '';
      if (texto && (await page.locator('#dc-painel [data-item] a').allTextContents()).includes(texto)) nome = texto;
    }
    expect(nome).not.toBe('');
    await page.mouse.down();
    await page.mouse.up();
    await expect(titulo(page)).toHaveText(nome);
  });

  /** Moves the pointer over the scene until it is over `tipo`, and clicks there. */
  async function clicarEm(page: Page, tipo: string, xs: number[], ys: number[]): Promise<void> {
    const tela = page.locator('#dc-tela');
    await tela.evaluate((e) => e.scrollIntoView({ block: 'end', behavior: 'instant' }));
    const caixa = (await tela.locator('canvas').boundingBox())!;
    for (const x of xs)
      for (const y of ys) {
        await page.mouse.move(caixa.x + caixa.width * x, caixa.y + caixa.height * y);
        if ((await tela.getAttribute('data-sob')) !== tipo) continue;
        await page.mouse.down();
        await page.mouse.up();
        return;
      }
    throw new Error(`nada do tipo ${tipo} sob o ponteiro`);
  }
  const faixa = (de: number, ate: number, passo: number) => Array.from({ length: Math.floor((ate - de) / passo) + 1 }, (_, i) => de + i * passo);

  test('clicar no SEK Bot abre o SEK AI Bot, e clicar na antena abre o ecossistema', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(URL_PT);
    await comCena(page);
    await expect.poll(() => desenhos(page)).toBeGreaterThan(10);
    await clicarEm(page, 'bot', [0.5], faixa(0.2, 0.6, 0.04));
    await expect(page.locator('.guia__abrir')).toHaveAttribute('aria-expanded', 'true');
    // The panel covers part of the scene.
    await page.keyboard.press('Escape');
    await expect(page.locator('.guia__abrir')).toHaveAttribute('aria-expanded', 'false');
    await clicarEm(page, 'segredo', [0.5, 0.49, 0.51, 0.48, 0.52], faixa(0.04, 0.4, 0.015));
    await expect(page.locator('#dc-linha')).toContainText('passagem secreta');
    await expect(page).toHaveURL(/\/pt-BR\/ecossistema\/$/);
  });

  test('uma rede neural na parede da sala abre o ecossistema', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${URL_PT}#sala=aprendizagem`);
    await comCena(page);
    await expect.poll(() => desenhos(page)).toBeGreaterThan(10);
    // The big screen is at the end of the room.
    for (let i = 0; i < 6; i++) await page.locator('#dc-avancar').click();
    await clicarEm(page, 'segredo', faixa(0.3, 0.7, 0.04), faixa(0.1, 0.5, 0.05));
    await expect(page).toHaveURL(/\/pt-BR\/ecossistema\/$/);
  });

  test('atrás da pessoa fica a página inicial pelo avesso, na recepção, e a porta de entrada, na sala', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${URL_PT}#sala=cofre`);
    await comCena(page);
    for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Olhar à esquerda' }).click();
    await expect.poll(() => desenhos(page)).toBeGreaterThan(5);
    await clicarEm(page, 'saida', faixa(0.4, 0.6, 0.05), faixa(0.15, 0.4, 0.05));
    await expect(page).toHaveURL(/\/pt-BR\/datacenter\/$/);
    await expect(page.locator('#dc-linha')).toContainText('De volta à recepção');
    await expect(page.getByRole('button', { name: 'Avançar' })).toBeHidden();
    for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Olhar à esquerda' }).click();
    await clicarEm(page, 'inicio', faixa(0.4, 0.6, 0.05), faixa(0.15, 0.4, 0.05));
    await expect(page).toHaveURL(/\/pt-BR\/$/);
  });

  test('um link direto para a sala já abre com ela desenhada', async ({ page }) => {
    await page.goto(`${URL_PT}#sala=cofre`);
    await comCena(page);
    await expect.poll(() => desenhos(page), { timeout: 15_000 }).toBeGreaterThan(10);
  });

  test('a visita guiada entra na primeira sala e para quando a pessoa pede', async ({ page }) => {
    await page.goto(URL_PT);
    await comCena(page);
    await page.locator('.guia__abrir').click();
    await page.getByRole('button', { name: 'Visita guiada' }).click();
    await expect(page).toHaveURL(/#sala=coworking$/);
    await page.getByRole('button', { name: 'Parar a visita' }).click();
    await expect(page.getByRole('button', { name: 'Parar a visita' })).toBeHidden();
  });

  test('de outra página, a visita guiada do SEK AI Bot começa no data center', async ({ page }) => {
    await page.goto('/pt-BR/flows/');
    await page.locator('.guia__abrir').click();
    await page.getByRole('button', { name: 'Visita guiada' }).click();
    await expect(page).toHaveURL(/\/datacenter\/#sala=coworking$/, { timeout: 20_000 });
  });

  test('o link direto de uma sala abre com a cena à vista', async ({ page }) => {
    await page.goto(`${URL_PT}#sala=servidores`);
    await comCena(page);
    await expect.poll(() => page.locator('#dc-tela').evaluate((e) => Math.abs(e.getBoundingClientRect().top))).toBeLessThan(200);
  });

  for (const [lugar, hash, xs, ys] of [
    ['da recepção', '', [0.14, 0.32], [0.2, 0.36]],
    ['do fundo da Sala de Servidores', '#sala=servidores', [0.54, 0.64], [0.32, 0.4]],
  ] as const)
    test(`o painel ${lugar} abre a saúde dos provedores, e Esc volta para a sala`, async ({ page }) => {
      await provedoresDeTeste(page);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${URL_PT}${hash}`);
      await comCena(page);
      await expect.poll(() => desenhos(page)).toBeGreaterThan(10);
      await clicarEm(page, 'painel', faixa(xs[0], xs[1], 0.015), faixa(ys[0], ys[1], 0.02));
      await expect(saude(page).locator('.sd-resumo')).toContainText('1 de 16');
      await expect(page.locator('#dc-fala')).toBeHidden();
      await page.keyboard.press('Escape');
      await expect(saude(page)).toBeHidden();
      await expect(page.locator('#dc-fala')).toBeVisible();
    });

  test('o cartaz "Leia o código" abre o repositório em outra aba', async ({ page, context }) => {
    await context.route('https://github.com/**', (r) => r.fulfill({ body: 'ok' }));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${URL_PT}#sala=servidores`);
    await comCena(page);
    await expect.poll(() => desenhos(page)).toBeGreaterThan(10);
    const aba = context.waitForEvent('page');
    // Beside the door, seen by who turns to it.
    for (let i = 0; i < 3; i++) await page.locator('#dc-direita').click();
    await clicarEm(page, 'segredo', faixa(0.05, 0.95, 0.03), faixa(0.2, 0.6, 0.04));
    expect((await aba).url()).toBe('https://github.com/sayymon/software-engineering-kit');
    await expect(page.locator('#dc-linha')).toContainText('estrela no GitHub');
  });

  test('um toque na campainha pergunta da visita guiada e só começa com o sim', async ({ page }) => {
    await page.goto(URL_PT);
    await comCena(page);
    await expect(page.locator('#dc-pular')).toBeHidden({ timeout: 15_000 });
    await clicarEm(page, 'campainha', faixa(0.36, 0.42, 0.01), faixa(0.4, 0.6, 0.02));
    await expect(page.locator('#dc-linha')).toContainText('visita guiada pelas salas?');
    // Longer than the bot used to wait before starting by itself.
    await page.waitForTimeout(3500);
    await expect(page).toHaveURL(/\/datacenter\/$/);
    await page.getByRole('button', { name: 'Agora não' }).click();
    await expect(page.locator('#dc-linha')).toContainText('O que você procura agora?');
    await clicarEm(page, 'campainha', faixa(0.36, 0.42, 0.01), faixa(0.4, 0.6, 0.02));
    await page.getByRole('button', { name: 'Sim, vamos' }).click();
    await expect(page).toHaveURL(/#sala=coworking$/);
  });

  test('a campainha tocada mais de três vezes chama o segurança, que leva à página inicial', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(URL_PT);
    await comCena(page);
    await expect.poll(() => desenhos(page)).toBeGreaterThan(10);
    await clicarEm(page, 'campainha', faixa(0.36, 0.42, 0.01), faixa(0.4, 0.6, 0.02));
    for (const fala of ['Eu ouvi da primeira vez', 'eu chamo a segurança']) {
      await page.mouse.down();
      await page.mouse.up();
      await expect(page.locator('#dc-linha')).toContainText(fala);
    }
    await page.mouse.down();
    await page.mouse.up();
    await expect(page.locator('.dc-fala__nome')).toHaveText('Segurança');
    await expect(page.locator('#dc-linha')).toContainText('A visita acabou');
    await expect(page).toHaveURL(/\/pt-BR\/$/, { timeout: 10_000 });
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
    await page.locator('.guia__abrir').click();
    await expect(page.getByRole('button', { name: 'Sobre mim' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Visita guiada' })).toHaveCount(0);
  });
});

test.describe('no celular', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const olhar = async (page: Page) => {
    const [giro, sobe, zoom] = ((await page.locator('#dc-tela').getAttribute('data-olhar')) ?? '0 0 1').split(' ').map(Number);
    return { giro: giro!, sobe: sobe!, zoom: zoom! };
  };
  /** Strokes of one or two fingers over the scene, as the browser sends them. */
  async function dedos(page: Page, de: Array<[number, number]>, ate: Array<[number, number]>): Promise<void> {
    const cdp = await page.context().newCDPSession(page);
    const em = (k: number) => de.map(([x, y], i) => ({ id: i, x: x + (ate[i]![0] - x) * k, y: y + (ate[i]![1] - y) * k }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: em(0) });
    for (let n = 1; n <= 8; n++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: em(n / 8) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  /** A point of the stage, in the window. */
  async function ponto(page: Page, x: number, y: number): Promise<[number, number]> {
    const c = (await page.locator('#dc-tela').boundingBox())!;
    return [c.x + c.width * x, c.y + c.height * y];
  }

  test('a pinça aproxima e afasta, e o dedo olha para cima e para baixo sem rolar a página', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${URL_PT}#sala=coworking`);
    await comCena(page);
    await page.locator('#dc-palco').scrollIntoViewIfNeeded();
    const rolagem = await page.evaluate(() => scrollY);
    const [x, y] = await ponto(page, 0.4, 0.5);

    await dedos(page, [[x, y]], [[x, y + 90]]);
    await expect.poll(async () => (await olhar(page)).sobe).toBeGreaterThan(0.2);
    await dedos(page, [[x, y + 90]], [[x, y - 90]]);
    await expect.poll(async () => (await olhar(page)).sobe).toBeLessThan(-0.2);
    expect(await page.evaluate(() => scrollY)).toBe(rolagem);

    const juntos: Array<[number, number]> = [
      [x - 30, y],
      [x + 30, y],
    ];
    const abertos: Array<[number, number]> = [
      [x - 75, y],
      [x + 75, y],
    ];
    await dedos(page, juntos, abertos);
    await expect.poll(async () => (await olhar(page)).zoom).toBeCloseTo(2.5, 1);
    await dedos(page, abertos, juntos);
    await expect.poll(async () => (await olhar(page)).zoom).toBeCloseTo(1, 1);
    // Two fingers never count as a tap on what is under them.
    await expect(page).toHaveURL(/#sala=coworking$/);
  });

  for (const [sala, rack] of [
    ['coworking', 'agente_codigo'],
    ['armazenamento', 'banco_relacional&item=postgresql'],
  ] as const)
    test(`na estante ${rack} o SEK Bot aparece na parte livre da tela`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${URL_PT}#sala=${sala}&rack=${rack}`);
      await comCena(page);
      await expect(page.locator('#dc-painel h2')).toBeVisible();
      const caixa = async (id: string) => (await page.locator(id).boundingBox())!;
      const tela = await caixa('#dc-tela');
      const painel = await caixa('#dc-painel');
      const hud = await caixa('#dc-hud');
      await expect
        .poll(async () => {
          const [x, y] = ((await page.locator('#dc-tela').getAttribute('data-robo')) ?? '0 0').split(' ').map(Number);
          return x! > tela.width / 2 && x! < tela.width - 30 && y! > hud.y + hud.height - tela.y && y! < painel.y - tela.y;
        })
        .toBe(true);
    });
});
