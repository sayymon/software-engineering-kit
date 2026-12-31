// SPDX-License-Identifier: MIT
// Busca do kit (correcoes-da-avaliacao, lote busca). D09: consulta sem palavra correspondente não traz resultado.
// D10: a palavra inteira vem antes do prefixo, e só prefixo vira aviso. As 20 consultas de referência ficam aqui.
import { expect, test, type Page } from '@playwright/test';

async function buscar(page: Page, q: string) {
  await page.goto(`/pt-BR/search/?q=${encodeURIComponent(q)}`);
  const status = page.locator('#search-status');
  // The first search of a page loads the index: on a busy machine that alone passes the default 5 s.
  await expect(status).toHaveAttribute('data-casamento', /.+/, { timeout: 20_000 });
  return {
    casamento: await status.getAttribute('data-casamento'),
    texto: (await status.textContent()) ?? '',
    titulos: await page.locator('#search-results li > a').evaluateAll((as) => as.map((a) => a.textContent ?? '')),
  };
}

const SEM_RESPOSTA = ['xyzzyqwe', 'qwrtzplk', 'zzkvbnmq', 'plokijuhzz', 'vvbnxcqw', 'jjqqwwee', 'kxzqpv', 'wqzxkj', 'bnmzxcqwer', 'qqzzhhkk'];

const COM_RESPOSTA: Array<[string, string]> = [
  ['Kubernetes', 'Kubernetes'],
  ['Stryker', 'Stryker'],
  ['Fila', 'Fila'],
  ['Grok', 'Grok'],
  ['ReAct', 'ReAct'],
  ['teste de mutação', 'Teste de mutação'],
  ['post-mortem', 'Post-mortem'],
  ['PI Planning', 'PI Planning'],
  ['Raciocínio', 'Raciocínio'],
  ['contract testing', 'Contract testing'],
];

test('consultas sem palavra correspondente dizem "Nenhum resultado" (D09)', async ({ page }) => {
  for (const q of SEM_RESPOSTA) {
    const r = await buscar(page, q);
    expect(r, q).toMatchObject({ casamento: 'nenhum', titulos: [] });
    expect(r.texto).toBe('Nenhum resultado.');
  }
});

test('consultas com resposta trazem a página esperada entre as 3 primeiras', async ({ page }) => {
  for (const [q, titulo] of COM_RESPOSTA) {
    const r = await buscar(page, q);
    expect(r.casamento, q).toBe('inteiro');
    expect(r.titulos.slice(0, 3), q).toContain(titulo);
  }
});

test('só prefixo vira aviso, e a palavra inteira vem antes do prefixo (D10)', async ({ page }) => {
  // A truncated word: "RACI" served here until the MCP page started using it as a whole word.
  const parcial = await buscar(page, 'arquitet');
  expect(parcial.casamento).toBe('prefixo');
  expect(parcial.texto).toContain('Nenhuma página tem a palavra "arquitet" inteira');
  const gate = await buscar(page, 'gate');
  expect(gate.casamento).toBe('inteiro');
  expect(gate.titulos[0]).not.toMatch(/gateway/i);
});

test('o trecho vem do corpo, sem ficha de campos, etiquetas nem apelido que repete o título (D12)', async ({ page }) => {
  for (const q of ['RACI', 'Kubernetes', 'ReAct']) {
    await buscar(page, q);
    const trechos = await page.locator('#search-results li p').allTextContents();
    expect(trechos.length, q).toBeGreaterThan(0);
    for (const t of trechos.slice(0, 10)) {
      expect(t, q).not.toMatch(/(Nível|Eixo|Empresa|Emissor|Família|Setor|Área)[a-zà-ú]/);
      expect(t, q).not.toMatch(/\b(caso-de-uso|padrao|ferramenta|certificacao)\. /);
      expect(t, q).not.toContain('raciocinio-complexo-matematica');
    }
  }
});

test('a página de busca usa o cabeçalho e o tema das páginas internas (D13)', async ({ page }) => {
  await page.goto('/pt-BR/search/');
  await expect(page.locator('body')).toHaveClass(/palco-lista/);
  await expect(page.locator('header.palco-topo')).toBeVisible();
  for (const sel of ['#search-q', '#search-layer', '#search-form button']) {
    expect(await page.locator(sel).evaluate((e) => getComputedStyle(e).borderRadius), sel).toBe('999px');
  }
});
