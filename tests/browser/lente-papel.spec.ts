// SPDX-License-Identifier: MIT
// Role lens on a demand diagram (spec experiencia-por-papel, Requirements 3 and 14).
import { escolherPerspectiva } from './helpers/perspectiva';
import { expect, test } from '@playwright/test';

const pronto = '[data-flow-stage][data-rendered="true"]';

test('a lente marca os nós do papel, explica na legenda e "Ver tudo" desliga', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/#papel=dev');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.flow-lente__status')).toContainText('Vendo como Dev');
  await expect(page.locator('.flow-lente__legenda:not(.flow-lente__cores)')).toContainText('Dev faz');
  await expect(page.locator('[data-flow-stage] [data-papel-letra="R"]').first()).toBeVisible();
  await expect(page.locator('[data-flow-stage] .flow-selo').first()).toBeVisible();
  await expect(page.locator('[data-flow-stage] [data-papel-letra="R"]').first()).toHaveAttribute('aria-label', /Dev faz$/);
  await expect(page).toHaveURL(/papel=dev/);
  await expect(page.locator('[data-flow-stage] + .flow-lente + .flow-legend')).toBeVisible();
  await page.getByRole('button', { name: 'Ver tudo' }).click();
  await expect(page.locator('.flow-lente')).toBeHidden();
  await expect(page.locator('[data-flow-stage] .flow-selo')).toHaveCount(0);
  await expect(page).not.toHaveURL(/papel=/);
});

test('o papel guardado vale sem URL, muda pela caixa de preferências e segue na troca de demanda', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('software-engineering-kit:papel', 'qa'));
  await page.goto('/pt-BR/flows/bug/');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.flow-lente__status')).toContainText('QA');
  await expect(page).toHaveURL(/papel=qa/);
  await page.getByRole('button', { name: 'Escolher papéis' }).click();
  await page.locator('[data-prefs] input[value="dev"]').check();
  await expect(page.locator('.flow-lente__status')).toContainText('Dev, QA');
  await page.locator('[data-prefs-fechar]').click();
  await page.locator('[data-flow-select]').selectOption({ label: 'Incidente' });
  await expect(page).toHaveURL(/incidente\/.*papel=dev,qa/);
  await expect(page.locator('.flow-lente__status')).toContainText('Dev, QA');
});

test('dois papéis têm um selo de cada cor, na legenda e na visão em texto', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/#papel=dev,qa');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('[data-flow-stage] .flow-selo[data-papel="dev"]').first()).toBeVisible();
  await expect(page.locator('[data-flow-stage] .flow-selo[data-papel="qa"]').first()).toBeVisible();
  await expect(page.locator('.flow-lente__cores li')).toHaveCount(2);
  await page.goto('about:blank');
  await page.goto('/pt-BR/flows/bug/#persp=texto&papel=dev,qa');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.flow-texto .flow-selos-texto').first()).toBeVisible();
  const fundo = await page.locator('[data-flow-stage]').evaluate((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e).color]);
  expect(fundo[0]).not.toBe('rgb(238, 241, 247)');
});

test('"Meus passos" lista em ordem, abre o painel, mostra no diagrama e o Voltar sai', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/#papel=dev');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await escolherPerspectiva(page, 'passos');
  await expect(page).toHaveURL(/vista=passos/);
  await expect(page.locator('[data-flow-stage]')).toBeHidden();
  await expect(page.locator('.flow-legend')).toBeHidden();
  await expect(page.locator('.flow-passos__item').first()).toContainText(/Dev (faz|aprova|decide)/);
  await page
    .getByRole('button', { name: /^Abrir:/ })
    .first()
    .click();
  await expect(page.getByRole('dialog').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await page
    .getByRole('button', { name: /^Ver no diagrama:/ })
    .first()
    .click();
  await expect(page.locator('[data-flow-stage] [data-destacado]').first()).toBeVisible({ timeout: 60_000 });
  await expect(page).not.toHaveURL(/vista=/);
  await page.goto('about:blank');
  await page.goto('/pt-BR/flows/bug/#papel=dev&vista=passos');
  await expect(page.locator('.flow-passos__item').first()).toBeVisible({ timeout: 60_000 });
});

test('sem papel a opção fica desabilitada e vem antes de Texto', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page.getByRole('radio', { name: 'Meus passos' })).toBeDisabled();
  await expect(page.locator('[data-flow-persp] label')).toHaveText(['3D', 'Mermaid', 'Meus passos', 'Fluxo em texto']);
});

test('a página do papel lista os passos por demanda e leva ao passo com a lente', async ({ page }) => {
  await page.goto('/pt-BR/flows/papeis/qa/');
  await expect(page.getByRole('heading', { name: 'O que este papel faz, por demanda' })).toBeVisible();
  await expect(page.locator('.papel-passos details[open]')).toHaveCount(3);
  const passo = page.locator('.papel-passos details[open] li a').first();
  await expect(passo).toHaveAttribute('href', /#no=\w+&papel=qa$/);
  await passo.click();
  await expect(page.getByRole('dialog').first()).toBeVisible({ timeout: 60_000 });
});

test('as ferramentas do papel vêm depois das skills e filtram por categoria', async ({ page }) => {
  await page.goto('/pt-BR/flows/papeis/qa/');
  const secao = page.locator('[data-ferramentas-do-papel]');
  await expect(secao.getByRole('heading', { name: 'Ferramentas que uso' })).toBeVisible();
  const grupos = secao.locator('[data-categoria]');
  expect(await grupos.count()).toBeGreaterThan(1);
  const valor = await secao.locator('select option').nth(1).getAttribute('value');
  await secao.getByLabel('Categoria').selectOption(valor!);
  await expect(secao.locator('[data-categoria]:visible')).toHaveCount(1);
  await secao.getByLabel('Categoria').selectOption('');
  await expect(secao.locator('[data-categoria]:visible')).toHaveCount(await grupos.count());
});

test('ferramentas, técnicas, o que estudar e ritos em cards de três colunas', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/pt-BR/flows/papeis/arquiteto/');
  for (const titulo of ['Ferramentas que uso', 'Técnicas que uso', 'O que estudar', 'Certificações', 'Cargos', 'Ritos de que participo']) {
    await expect(page.getByRole('heading', { name: titulo })).toBeVisible();
  }
  const colunas = await page.locator('.papel-cards').evaluateAll((l) => l.map((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length));
  expect(colunas.length).toBeGreaterThanOrEqual(5);
  expect(new Set(colunas)).toEqual(new Set([3]));
  await page.setViewportSize({ width: 390, height: 800 });
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('abas contam os passos, e o papel fica marcado no resumo da raia e no painel do passo', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/#papel=dev');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  const abas = page.locator('[role="tab"]:has(.flow-tab__conta)');
  expect(await abas.count()).toBeGreaterThan(1);
  await escolherPerspectiva(page, 'passos');
  await expect(page.locator('.flow-passos__item').first()).toBeVisible();
  // Each count is the number of steps the list shows for that lane. Shared lanes are in the list and have no tab.
  const [nasAbas, naLista] = await page.evaluate(() => [
    [...document.querySelectorAll('.flow-tab__conta')].map((c) => [
      c.parentElement!.querySelector(':scope > [lang], :scope > span:not(.swatch, .flow-tab__conta)')!.textContent!.trim(),
      Number(c.querySelector('[aria-hidden]')!.textContent),
    ]),
    [...document.querySelectorAll('.flow-passos__raia')].map((h) => [h.textContent!.trim(), h.nextElementSibling!.children.length]),
  ]);
  expect(naLista).toEqual(expect.arrayContaining(nasAbas!));
  await page
    .getByRole('button', { name: /^Abrir:/ })
    .first()
    .click();
  await expect(page.locator('.flow-modal__papel[data-papel="dev"][data-papel-escolhido]')).toContainText('papel escolhido');
  await page.keyboard.press('Escape');
  await escolherPerspectiva(page, 'mermaid');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await abas.first().click();
  await page.getByRole('button', { name: 'Informações da demanda' }).click();
  await expect(page.locator('.flow-raia-resumo:visible [data-papel-resumo="dev"][data-papel-escolhido]').first()).toBeVisible();
  await page.locator('[data-flow-info-fechar]').click(); // the panel floats over the page and may cover the next button
  await page.getByRole('button', { name: 'Ver tudo' }).click();
  await expect(page.locator('.flow-tab__conta')).toHaveCount(0);
});

for (const view of ['geral', 'completo'])
  test(`o esmaecido segue legível e não depende da cor (${view})`, async ({ page }) => {
    await page.goto(`/pt-BR/flows/bug/#view=${view}&papel=dev`);
    await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
    const nos = await page.locator('[data-flow-stage] [data-papel-fora]').evaluateAll((els) => {
      const rgb = (c: string): number[] => (c.match(/[\d.]+/g) ?? []).map(Number);
      // The filter of the stylesheet: grayscale, then the brightness factor.
      const cinza = ([r, g, b]: number[], brilho: number): number[] => Array(3).fill(Math.min(255, (0.2126 * r! + 0.7152 * g! + 0.0722 * b!) * brilho));
      const lum = (c: number[]): number => {
        const [r, g, b] = c.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
      };
      const razao = (a: number[], b: number[]): number => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
      return els.flatMap((no) => {
        const forma = no.querySelector(':scope > :is(rect, polygon, circle, path)');
        const texto = no.querySelector('.nodeLabel, text');
        if (!forma || !texto) return [];
        const f = getComputedStyle(forma);
        const e = getComputedStyle(texto);
        const brilho = Number(/brightness\(([\d.]+)\)/.exec(f.filter)?.[1] ?? 1);
        const fundo = cinza(rgb(f.fill), brilho);
        const palco = rgb(getComputedStyle(no.closest('[data-flow-stage]')!).backgroundColor);
        return [
          {
            id: no.getAttribute('data-id'),
            texto: razao(rgb(texto.namespaceURI?.endsWith('svg') ? e.fill : e.color).slice(0, 3), fundo),
            borda: razao(cinza(rgb(f.stroke), brilho), palco.slice(0, 3)),
            tracejado: f.strokeDasharray,
          },
        ];
      });
    });
    expect(nos.length).toBeGreaterThan(0);
    for (const no of nos) {
      expect(no.tracejado, no.id!).not.toBe('none');
      expect(no.texto, `texto de ${no.id}`).toBeGreaterThanOrEqual(4.5);
      expect(no.borda, `borda de ${no.id}`).toBeGreaterThanOrEqual(3);
    }
  });

test('no celular o nome do passo e o Fechar ficam na mesma linha', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/pt-BR/flows/bug/#papel=dev&vista=passos');
  await page
    .getByRole('button', { name: /^Abrir:/ })
    .first()
    .click();
  const titulo = await page.locator('.flow-modal__titulo').boundingBox();
  const fechar = await page.locator('.flow-modal__cabecalho > button:last-child').boundingBox();
  expect(titulo!.width).toBeGreaterThan(180);
  expect(fechar!.y).toBeLessThan(titulo!.y + titulo!.height);
});

test('caminho mínimo: liga sem papel, cruza com o papel na lista, e o Voltar desliga', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/#view=geral');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  const botao = page.getByRole('button', { name: 'Caminho mínimo' });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-pressed', 'true');
  await expect(botao).toHaveCSS('background-color', 'rgb(255, 176, 0)');
  await expect(page).toHaveURL(/min=1/);
  await expect(page.locator('.flow-lente__status')).toHaveText('Caminho mínimo: 23 de 44 tarefas');
  await expect(page.locator('.flow-lente__nota')).toContainText('Bug corrigido, verificado e fechado');
  await page.goBack();
  await expect(botao).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[data-flow-stage] [data-papel-fora]')).toHaveCount(0);

  await page.goto('about:blank');
  await page.goto('/pt-BR/flows/bug/#papel=qa&vista=passos');
  const itens = page.locator('.flow-passos__item');
  await expect(itens.first()).toBeVisible({ timeout: 60_000 });
  const todos = await itens.count();
  await botao.click();
  await expect.poll(() => itens.count()).toBeLessThan(todos);
  await expect(page.locator('.flow-passos__opcao').first()).toHaveText('uma das opções');
  await page.getByRole('button', { name: 'Ver tudo' }).click();
  await expect(page).not.toHaveURL(/min=|papel=/);

  await page.goto('/pt-BR/flows/spike/#min=1');
  await expect(page.locator('.flow-lente__nota')).toContainText('Descartar a abordagem com evidência também é um bom resultado.', { timeout: 60_000 });

  await page.goto('/pt-BR/flows/sustentacao_de_produto/');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(botao).toBeHidden();
});

test('na tela estreita "Meus passos" abre primeiro, e a escolha da URL vence', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.addInitScript(() => localStorage.setItem('software-engineering-kit:papel', 'dev'));
  await page.goto('/pt-BR/flows/bug/');
  await expect(page.locator('.flow-passos__item').first()).toBeVisible({ timeout: 60_000 });
  await expect(page).toHaveURL(/vista=passos/);
  await escolherPerspectiva(page, 'mermaid');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page).not.toHaveURL(/vista=/);
  await page.goto('about:blank');
  await page.goto('/pt-BR/flows/bug/#view=geral&papel=dev');
  await expect(page.locator(pronto)).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.flow-passos__item')).toHaveCount(0);
});

test('"Meus passos" por teclado, com região, títulos e nomes para leitor de tela', async ({ page }) => {
  await page.goto('/pt-BR/flows/bug/#papel=dev&vista=passos');
  const regiao = page.getByRole('region', { name: 'Meus passos' });
  await expect(regiao.getByRole('listitem').first()).toBeVisible({ timeout: 60_000 });
  await expect(regiao.getByRole('heading', { level: 3, name: 'Meus passos' })).toHaveCount(1);
  expect(await regiao.getByRole('heading', { level: 4 }).count()).toBeGreaterThan(1);
  const passo = await regiao.locator('.flow-passos__cabeca strong').first().innerText();
  const abrir = regiao.getByRole('button', { name: `Abrir: ${passo}`, exact: true }).first();
  await regiao.getByRole('heading', { level: 3 }).focus();
  await page.keyboard.press('Tab');
  await expect(abrir).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(abrir).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(regiao.getByRole('button', { name: `Ver no diagrama: ${passo}`, exact: true }).first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-flow-stage] [data-destacado]').first()).toBeVisible({ timeout: 60_000 });
});

test('a matriz do índice de papéis leva à lista com o número de passos que mostra', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/pt-BR/flows/papeis/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const celula = page.getByRole('link', { name: /^QA em Bug, passos: \d+$/ });
  const n = Number(await celula.innerText());
  await celula.click();
  await expect(page.locator('.flow-passos__item')).toHaveCount(n, { timeout: 60_000 });
});
