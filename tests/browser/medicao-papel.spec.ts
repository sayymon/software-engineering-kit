// SPDX-License-Identifier: MIT
// Baseline of spec experiencia-por-papel (Requirement 10): how far a person is from the ordered list of their steps in a demand.
// Runs only with KIT_MEDIR=1 (list MEDICAO in tests/areas.ts). Output: docs/registros/spikes/papel/<KIT_MEDIDA>.json.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const CASOS = [
  { papel: 'dev', demanda: 'bug' },
  { papel: 'qa', demanda: 'feature' },
  { papel: 'sre', demanda: 'incidente' },
  { papel: 'pm', demanda: 'feature' },
] as const;

test('medição: da Home até os passos de um papel numa demanda', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const casos = [];
  for (const { papel, demanda } of CASOS) {
    // Shortest path since the role lens: Home -> roles index -> the cell of the role and the demand, which opens the ordered list.
    // The baseline of 2026-12-07 followed Home -> flows -> roles index -> role page, and stopped at an alphabetical list.
    let interacoes = 0;
    await page.goto('/pt-BR/');
    for (const destino of ['/pt-BR/flows/papeis/', `/pt-BR/flows/${demanda}/#papel=${papel}&vista=passos`]) {
      await page.locator(`a[href="${destino}"]`).first().click();
      interacoes++;
    }
    const itens = page.locator('ol > .flow-passos__item');
    await expect(itens.first()).toBeVisible({ timeout: 60_000 });
    const passosNaLista = await itens.count();
    await page.goto('about:blank');
    await page.goto(`/pt-BR/flows/${demanda}/#papel=${papel}`);
    const nos = page.locator('[data-flow-stage] [data-id][role="button"]');
    await expect(nos.first()).toBeVisible();
    casos.push({
      papel,
      demanda,
      interacoesAteAListaOrdenada: interacoes,
      listaOrdenadaDosPassosNaDemanda: true,
      passosNaLista,
      nosNoPalcoDaDemanda: await nos.count(),
      nosSemEsmaecer: await page.locator('[data-flow-stage] [data-id][role="button"]:not([data-papel-fora])').count(),
    });
  }
  const medida = process.env.KIT_MEDIDA ?? 'baseline';
  mkdirSync('docs/registros/spikes/papel', { recursive: true });
  const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
  writeFileSync(`docs/registros/spikes/papel/${medida}.json`, `${JSON.stringify({ data: new Date().toISOString().slice(0, 10), commit, casos }, null, 2)}\n`);
});
