// SPDX-License-Identifier: MIT
// Variantes na página da feature (spec variantes-e-fluxos-3d): contagem +N −N, passo apagado sem redesenhar, o que mudou, o painel do
// passo, a escolha de uma etapa, o link em outro navegador, o celular e a página sem JavaScript.
import { expect, test, type Page } from '@playwright/test';

const GERAL = '/pt-BR/flows/feature/#view=geral&persp=mermaid';
const pronto = (page: Page) => expect(page.locator('[data-flow-stage][data-rendered="true"]')).toBeVisible({ timeout: 30_000 });
const menu = (page: Page) => page.locator('[data-contexto]');
const abrir = async (page: Page, endereco = GERAL): Promise<void> => {
  await page.goto(endereco);
  await pronto(page);
};

test.describe('tela larga', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('escolher marca as etapas e apaga as que saíram, no mesmo desenho; Voltar desfaz', async ({ page }) => {
    await abrir(page);
    await page
      .locator('[data-flow-stage] svg')
      .first()
      .evaluate((s) => s.setAttribute('data-marca-do-teste', ''));
    await menu(page).getByRole('combobox', { name: 'Modo de trabalho com IA' }).selectOption('sem_agentes');
    await expect(page).toHaveURL(/var=modo_ia:sem_agentes/);
    await expect(menu(page).locator('[data-variantes-resumo]')).toHaveText('119 de 138 passos ficam no fluxo.');
    await expect(page.locator('[data-flow-stage] g[data-fora]').first()).toBeVisible();
    await expect(page.locator('[data-flow-stage] g.flow-contagem--variante').first()).toBeVisible();
    await expect(page.locator('svg[data-marca-do-teste]')).toHaveCount(1);
    await menu(page).getByRole('checkbox', { name: 'Back' }).check();
    await expect(page).toHaveURL(/var=modo_ia:sem_agentes,camada:back/);
    await page.goBack();
    await expect(menu(page).getByRole('checkbox', { name: 'Back' })).not.toBeChecked();
    await expect(page.locator('svg[data-marca-do-teste]')).toHaveCount(1);
  });

  test('no bug achado antes de publicar, saem o incidente, a volta e o hotfix, e a regra do encontro aparece', async ({ page }) => {
    await abrir(page, '/pt-BR/flows/bug/#view=raia:bug_tri&persp=mermaid&var=origem_do_defeito:antes_de_publicar,camada:mobile');
    await expect(menu(page).locator('[data-variantes-resumo]')).toHaveText('70 de 75 passos ficam no fluxo.');
    await expect(menu(page).locator('[data-conflito="corte"]').first()).toContainText('O passo sai');
    await page.goto('/en/flows/bug/#view=raia:bug_tri&persp=mermaid');
    await pronto(page);
    await expect(menu(page).getByRole('combobox', { name: 'Where the defect showed up' })).toBeVisible();
  });

  test('nenhum :has() observa um ancestral do desenho por causa do menu: cada peça do Mermaid o reavaliaria', async ({ page }) => {
    await abrir(page);
    const regras = await page.evaluate(() => {
      const achadas: string[] = [];
      const ler = (lista: CSSRuleList) => {
        for (const r of lista) {
          if (r instanceof CSSStyleRule && /:has\([^)]*\.contexto/.test(r.selectorText)) achadas.push(r.selectorText);
          if ('cssRules' in r) ler((r as CSSGroupingRule).cssRules);
        }
      };
      for (const folha of document.styleSheets) ler(folha.cssRules);
      return achadas;
    });
    expect(regras).toEqual([]);
    await expect(page.locator('.flow-corpo')).toHaveAttribute('data-menu', 'coluna');
    expect(await page.locator('.flow-corpo').evaluate((e) => getComputedStyle(e).display)).toBe('grid');
  });

  test('a etapa aberta lista o que mudou, e o painel do passo agrupa por variante', async ({ page }) => {
    await abrir(page, '/pt-BR/flows/feature/#view=raia:com_exp&persp=mermaid&var=modo_ia:agent_driven,camada:dados');
    const lista = menu(page).locator('[data-mudancas]');
    await expect(lista).toContainText('Os agentes executam, e engenharia de dados revisa');
    await expect(lista.locator('[data-conflito="papel"]')).toBeVisible();
    await page.locator('[data-flow-stage] [data-id="com_exp_t1"]').click();
    const bloco = page.locator('[data-flow-secao="variantes"]');
    await expect(bloco).toContainText('Os agentes executam, e engenharia de dados revisa');
    await expect(bloco.getByRole('link').first()).toBeVisible();
  });

  test('a decisão respondida ganha o selo em cima do losango dela', async ({ page }) => {
    await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_spc&persp=mermaid&var=ia_produto:sem_ia');
    const gate = page.locator('[data-flow-stage] g[data-id="feat_spc_g1"]');
    const selo = gate.locator('.flow-contagem');
    await expect(selo).toHaveText('respondida');
    const [losango, caixa] = [(await gate.locator('polygon').first().boundingBox())!, (await selo.boundingBox())!];
    expect(caixa.x).toBeGreaterThanOrEqual(losango.x - 1);
    expect(caixa.x).toBeLessThan(losango.x + losango.width);
    expect(Math.abs(caixa.y + caixa.height / 2 - losango.y)).toBeLessThan(caixa.height);
  });

  test('a etapa pode ter a sua própria escolha, e o link leva tudo a outro navegador', async ({ page, browser, baseURL }) => {
    await abrir(page, '/pt-BR/flows/feature/#view=raia:com_seg&persp=mermaid&var=modo_ia:agent_driven');
    await menu(page).getByText('Só na etapa').click();
    await menu(page).locator('[data-variantes-etapa] [data-eixo="modo_ia"] select').selectOption('sem_agentes');
    await expect(page).toHaveURL(/var=modo_ia:agent_driven,com_seg@modo_ia:sem_agentes/);
    const outro = await browser.newContext({ baseURL });
    const nova = await outro.newPage();
    await abrir(nova, page.url());
    await expect(nova.locator('[data-contexto-escolhas] button')).toHaveCount(2);
    await outro.close();
  });
});

test.describe('celular', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test('as opções cabem no painel, sem rolagem para o lado', async ({ page }) => {
    await abrir(page, `${GERAL}&var=modo_ia:assistida,camada:back.mobile`);
    await page.locator('.flow-zoom__menu').click();
    await expect(menu(page).getByRole('checkbox', { name: 'Mobile' })).toBeChecked();
    expect(await menu(page).evaluate((m) => m.scrollWidth <= m.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('as regras de cada variante aparecem em texto', async ({ page }) => {
    await page.goto('/pt-BR/flows/feature/');
    await expect(page.getByRole('heading', { name: 'Modo de trabalho com IA: Sem agentes' })).toBeVisible();
    await expect(page.locator('noscript li', { hasText: 'As pessoas executam todas as tarefas.' })).toBeVisible();
  });
});
