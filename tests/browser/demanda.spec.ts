// SPDX-License-Identifier: MIT
// spec fluxo-de-demanda no navegador: palco, rótulos sem id, resumo da raia, mapa da tarefa e as vistas extras.
import { expect, test, type Page } from '@playwright/test';

async function abrir(page: Page, url: string): Promise<string[]> {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  await page.goto(url);
  await page.locator('[data-flow-stage][data-rendered="true"]').waitFor({ timeout: 60_000 });
  return erros;
}
const dialogo = (page: Page) => page.locator('dialog.flow-modal[open]');
const secao = (page: Page, chave: string) => dialogo(page).locator(`[data-flow-secao="${chave}"]`);

test('a página de demanda está no palco e o nó mostra só o rótulo', async ({ page }) => {
  const erros = await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  await expect(page.locator('body')).toHaveClass(/palco-escuro palco-demanda/);
  const no = page.locator('[data-flow-stage] g.node[data-id="feat_lev_t1"]');
  await expect(no).toContainText('Elicitar com as técnicas');
  await expect(no).not.toContainText('feat_lev_t1');
  expect(erros).toEqual([]);
});

test('o resumo da raia acompanha a aba', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  const visivel = page.locator('[data-raia-resumo]:not([hidden])');
  await expect(visivel).toHaveCount(1);
  await expect(visivel).toHaveAttribute('data-raia-resumo', 'feat_lev');
  await expect(visivel).toBeHidden();
  await page.getByRole('button', { name: 'Informações da demanda' }).click();
  await expect(page.locator('[data-flow-info]')).toContainText('Sigla');
  await expect(visivel).toContainText('Quem faz');
  await expect(visivel.locator('a', { hasText: 'Requisitos levantados' })).toBeVisible();
  await page.locator('[role=tab][data-view="geral"]').click();
  await expect(page.locator('[data-raia-resumo]:not([hidden])')).toHaveCount(0);
  await page.locator('[data-flow-info-fechar]').click();
  await expect(page.locator('[data-flow-info]')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Informações da demanda' })).toBeFocused();
});

test('o mapa da tarefa liga pergunta, técnica, registro e ferramentas, e as subtarefas viram cartões', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  await page.locator('[data-flow-stage] g.node[data-id="feat_lev_t1"]').click();
  const linha = secao(page, 'mapa').locator('tr[data-pergunta="pq_feat_lev_t1_2"]');
  await expect(linha.locator('button[data-flow-item="tecnica"]')).toHaveText('Event Storming');
  await expect(linha.locator('button[data-flow-item="artefato"]')).toHaveText('Requisitos levantados');
  await expect(linha.locator('.flow-mapa__categoria').first()).toBeVisible();
  const cartao = secao(page, 'subtarefas').locator('[data-subtarefa="feat_lev_t1_st7"]');
  await expect(cartao).toContainText('Há dados disponíveis');
});

test('o cartão da subtarefa mostra a cadeia: recebe, técnicas, ferramentas e entrega', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  await page.locator('[data-flow-stage] g.node[data-id="feat_lev_t2"]').click();
  const cartao = secao(page, 'subtarefas').locator('[data-subtarefa="feat_lev_t2_st3"]');
  for (const rotulo of ['Recebe', 'Técnicas', 'Ferramentas', 'Entrega']) await expect(cartao.locator('dt', { hasText: rotulo })).toHaveCount(1);
  await expect(cartao.locator('dd').filter({ hasText: 'Histórias refinadas' }).first()).toBeVisible();
});

test('a visão geral traz a linha da demanda e a estratégia de branch; as raias não têm vista extra', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/bug/');
  const vista = page.locator('[data-flow-vista]');
  await expect(vista).toBeHidden();
  await page.locator('[role=tab][data-view="geral"]').click();
  await expect(vista.locator('h3')).toHaveText(['Linha da demanda', 'Estratégia de branch']);
  await expect(vista.locator('[data-flow-vista-desenho] svg')).toHaveCount(2, { timeout: 30_000 });
  await expect(vista.locator('figure').nth(1)).toContainText('fix/boleto-vencido');
  await page.locator('[role=tab][data-view="completo"]').click();
  await expect(vista).toBeHidden();
});

test('o diagrama abre ajustado à tela, sem a legenda interna, e a página termina em Referenciado por', async ({ page }) => {
  // A lane that fits: the longer ones open at the readable floor and scroll (D08, diagrama-interacao.spec.ts).
  await abrir(page, '/pt-BR/flows/feature/#view=raia:com_pro');
  const zoom = Number.parseInt((await page.locator('[data-flow-zoom="reset"]').textContent()) ?? '100', 10);
  expect(zoom).toBeLessThanOrEqual(100);
  const svg = page.locator('[data-flow-stage] svg').first();
  const caixa = (await svg.boundingBox())!;
  const palco = (await page.locator('[data-flow-stage]').boundingBox())!;
  expect(caixa.width).toBeLessThanOrEqual(palco.width);
  await expect(page.locator('[data-flow-stage] svg [id*="z_LEG"]')).toHaveCount(0);
  await expect(page.locator('main h2')).toHaveText(['Diagramas', 'Sua configuração', 'Sobre a demanda', 'Referenciado por']);
});

test('o painel mostra os papéis cedo e leva ao passo anterior e ao próximo', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  await page.locator('[data-flow-stage] g.node[data-id="feat_lev_t1"]').click();
  await expect(secao(page, 'mapa')).toBeVisible(); // the panel content arrives after the flow data loads
  const secoes = await dialogo(page)
    .locator('[data-flow-secao]')
    .evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.flowSecao));
  expect(secoes.indexOf('papeis')).toBeLessThan(secoes.indexOf('mapa'));
  const vizinhos = secao(page, 'vizinhos');
  await expect(vizinhos.locator('.flow-modal__anteriores button')).toHaveText(['Necessidade entendida, levantar requisitos']);
  await vizinhos.locator('.flow-modal__proximos button').first().click();
  await expect(dialogo(page).locator('h2')).toHaveText('Enriquecer: INVEST, 3 Amigos, BDD e DoD');
  await dialogo(page).locator('[data-flow-modal-voltar]').click();
  await expect(dialogo(page).locator('h2')).toHaveText('Elicitar com as técnicas que o contexto pede');
});

test('cabeçalho do painel: ícone do tipo com tooltip, Destacar e Abrir a raia ao lado de Fechar', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_orq');
  await page.locator('[data-flow-stage] g.node[data-id="feat_orq_c2"]').click();
  const cabecalho = dialogo(page).locator('.flow-modal__cabecalho');
  await expect(cabecalho.locator('.flow-modal__tipo')).toHaveAttribute('title', 'chamada de outra raia');
  await expect(cabecalho.locator('[data-flow-modal-acoes] button')).toHaveText(['Destacar no Diagrama', 'Abrir a raia']);
  await expect(dialogo(page).locator('.flow-modal__meta')).not.toContainText('Tipo');
});

test('a subtarefa abre pelo cartão do mapa, com os mesmos atalhos da tarefa', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  await page.locator('[data-flow-stage] g.node[data-id="feat_lev_t1"]').click();
  await secao(page, 'subtarefas').locator('[data-subtarefa="feat_lev_t1_st2"] h4 button').click();
  await expect(dialogo(page).locator('h2')).toHaveText('Chegar à necessidade real com 5 porquês');
  await expect(dialogo(page).locator('[data-flow-modal-acoes] [data-flow-destacar="feat_lev_t1_st2"]')).toBeVisible();
  await expect(secao(page, 'vizinhos').locator('.flow-modal__anteriores button')).toHaveText(['Classificar o contexto da elicitação']);
  await secao(page, 'vizinhos').locator('.flow-modal__proximos button').click();
  await expect(dialogo(page).locator('h2')).toHaveText('Mapear os impactos entre sistemas');
});

test('Expandir subtarefas fica ao lado de Tela expandida e flutua com o zoom na tela expandida', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/#view=raia:feat_lev');
  const barra = page.locator('.flow-zoom');
  await expect(barra.locator('[data-flow-subtarefas-alternar]')).toHaveText('Expandir subtarefas');
  await barra.locator('[data-flow-expandir]').click();
  // The stage covers the window and the bar floats inside it: both measured against the viewport, not just "visible".
  const janela = page.viewportSize()!;
  const palco = (await page.locator('[data-flow-stage]').boundingBox())!;
  expect([Math.round(palco.x), Math.round(palco.y), Math.round(palco.width)]).toEqual([0, 0, janela.width]);
  // Nothing of the page (the site header included) is drawn over the expanded stage.
  const noCentro = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-flow-stage]') !== null, [janela.width / 2, 30]);
  expect(noCentro).toBe(true);
  for (const sel of ['[data-flow-zoom="ajustar"]', '[data-flow-subtarefas-alternar]']) {
    const caixa = (await page.locator(`.flow-zoom--flutuante ${sel}`).boundingBox())!;
    expect(caixa.y + caixa.height).toBeLessThanOrEqual(janela.height);
    expect(caixa.x + caixa.width).toBeLessThanOrEqual(janela.width);
  }
});

test('Referenciado por abre uma tabela com filtro por tipo, busca e "Ver mais"', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/feature/');
  const caixa = page.locator('section.inbound [data-referencias]');
  await expect(caixa.locator('table')).toBeHidden();
  await caixa.locator('summary').click();
  await expect(caixa.locator('thead th')).toHaveText(['Nome', 'Tipo', 'Descrição']);
  const visiveis = caixa.locator('tbody tr:visible');
  await expect(visiveis).toHaveCount(20);
  await caixa.getByRole('button', { name: 'Ver mais' }).click();
  await expect(visiveis).toHaveCount(40);
  expect(await visiveis.locator('td:nth-child(3)').evaluateAll((c) => c.filter((e) => !e.textContent?.trim()).length)).toBe(0);
  const destino = await visiveis.first().locator('a').getAttribute('href');
  await visiveis.first().locator('td').nth(1).click();
  await expect(page).toHaveURL(new RegExp(`${destino}$`));
  await page.goBack();
  await caixa.evaluate((e) => ((e as HTMLDetailsElement).open = true));
  const tipo = await caixa.locator('option').nth(1).getAttribute('value');
  await caixa.getByLabel('Tipo').selectOption(tipo!);
  expect(await visiveis.evaluateAll((l) => new Set(l.map((e) => (e as HTMLElement).dataset.tipo)).size)).toBe(1);
  await caixa.getByLabel('Buscar por nome').fill('zzzz-nada');
  await expect(visiveis).toHaveCount(0);
  await expect(caixa.getByRole('status')).toHaveText('Mostrando 0 de 0');
});

test('"Nesta página" termina em Referenciado por', async ({ page }) => {
  await page.goto('/pt-BR/flows/papeis/qa/');
  const ultimo = page.locator('nav.nota-indice a').last();
  await expect(ultimo).toHaveText('Referenciado por');
  await expect(ultimo).toHaveAttribute('href', '#referenciado-por');
});

test('sem rolagem horizontal em 360 px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await abrir(page, '/pt-BR/flows/feature/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('as tarefas com diagrama próprio o desenham no painel', async ({ page }) => {
  for (const [url, id, tipo, titulo] of [
    ['/pt-BR/flows/bug/#view=raia:bug_cor', 'bug_cor_t1', 'ishikawa', 'Causa raiz (espinha de peixe)'],
    ['/pt-BR/flows/feature/#view=raia:feat_lev', 'feat_lev_t1', 'cynefin', 'Contexto (Cynefin)'],
  ]) {
    await abrir(page, url);
    await page.locator(`[data-flow-stage] g.node[data-id="${id}"]`).click();
    await expect(secao(page, 'diagrama').locator('h3')).toHaveText(titulo);
    await expect(secao(page, 'diagrama').locator(`[data-flow-diagrama-tarefa="${tipo}"][data-rendered="true"] svg`)).toHaveCount(1, { timeout: 30_000 });
    await page.keyboard.press('Escape');
  }
});

// Spec correcoes-da-avaliacao, D08: the three largest flows opened at 25% to 41%, unreadable. A View opens fitted to the width
// with a readable floor (62.5%, labels at 10 px); "Ajustar" still shows the whole drawing.
for (const largura of [1400, 390]) {
  test(`o fluxo abre legível em ${largura} px, e Ajustar ainda mostra o desenho inteiro (D08)`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: largura > 1000 ? 900 : 844 });
    for (const demanda of ['feature', 'bug', 'incidente']) {
      await abrir(page, `/pt-BR/flows/${demanda}/`);
      const zoom = Number.parseInt((await page.locator('[data-flow-zoom="reset"]').textContent()) ?? '', 10);
      expect(zoom, demanda).toBeGreaterThanOrEqual(62);
      expect(zoom, demanda).toBeLessThanOrEqual(100);
    }
    await page.locator('[data-flow-zoom="ajustar"]').click();
    expect(Number.parseInt((await page.locator('[data-flow-zoom="reset"]').textContent()) ?? '', 10)).toBeLessThan(62);
  });
}

// Spec correcoes-da-avaliacao, D23: a role, an artifact and its tipo show labels, not the enum values.
test('papel, artefato e tipo de artefato mostram rótulos, não valores crus (D23)', async ({ page }) => {
  const fato = (rotulo: string) => page.locator('dl.facts dt', { hasText: rotulo }).locator('xpath=following-sibling::dd[1]');
  await page.goto('/pt-BR/flows/papeis/dev/');
  await expect(fato('Atuação de agente')).toHaveText('Agente executa');
  await page.goto('/pt-BR/flows/artefatos/acao_de_contencao/');
  await expect(fato('Tipo de artefato')).toHaveText('Ação');
  await expect(fato('Subtipo')).toHaveText('Contenção');
  await page.goto('/en/flows/papeis/dev/');
  await expect(page.locator('dl.facts dd').first()).toHaveText('Agent executes');
  await page.goto('/pt-BR/flows/tipos-de-artefato/tipo_artefato_acao/');
  await expect(page.locator('h1')).toHaveText('Tipo de artefato: Ação');
  await page.goto('/pt-BR/flows/tipos-de-artefato/tipo_artefato_documento/');
  // Os subtipos viraram os títulos dos grupos de "Relacionados" (pedido do dono, 2026-12-08).
  await expect(page.locator('section.rel h3')).toContainText(['Especificação', 'Plano', 'Análise ou mapeamento']);
});

// Spec correcoes-da-avaliacao, D22: the mutation testing Subtarefa suggested the tools of the category (Jest, JUnit 5, pytest).
// The tool linked to the technique comes first now.
test('a subtarefa de teste de mutação sugere a ferramenta da técnica antes da categoria (D22)', async ({ page }) => {
  await abrir(page, '/pt-BR/flows/teste_qa/#view=raia:tqa_est');
  await page.locator('[data-flow-stage] g.node[data-id="tqa_est_t1"]').click();
  const cartao = page.locator('[data-subtarefa="tqa_est_t1_st3"]');
  const linhas = cartao.locator('.flow-mapa__categoria');
  await expect(linhas.first()).toHaveText(/^Teste de mutação: Stryker$/);
  await expect(linhas.first().locator('a')).toHaveAttribute('href', /\/tools\/catalog\/stryker\/$/);
  await expect(linhas.nth(1)).toContainText('Testes automatizados');
});

test('o tipo de artefato agrupa por subtipo e o caminho leva à listagem', async ({ page }) => {
  await page.goto('/pt-BR/flows/tipos-de-artefato/tipo_artefato_teste/');
  const grupos = page.locator('section.rel h3');
  expect(await grupos.count()).toBeGreaterThan(1);
  const soma = await grupos.locator('.count').evaluateAll((l) => l.reduce((n, e) => n + Number(e.textContent), 0));
  await expect(page.locator('section.rel li')).toHaveCount(soma);
  await page.locator('.entity-head .eyebrow').getByRole('link', { name: 'Tipos de artefato' }).click();
  await expect(page).toHaveURL(/\/pt-BR\/flows\/tipos-de-artefato\/$/);
});

test('o caminho de uma nota leva à listagem da pasta dela', async ({ page }) => {
  for (const [url, nome, destino] of [
    ['/pt-BR/flows/artefatos/acao_de_contencao/', 'Artefatos', '/pt-BR/flows/artefatos/'],
    ['/pt-BR/flows/papeis/dev/', 'Papéis', '/pt-BR/flows/papeis/'],
  ]) {
    await page.goto(url!);
    await page.locator('.entity-head .eyebrow').getByRole('link', { name: nome!, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${destino}$`));
  }
});
