// SPDX-License-Identifier: MIT
// No label of a diagram is cut on a scaled screen (owner report, 2026-12-27: Windows at 175%). The scale has to be the one of the
// browser process: the `deviceScaleFactor` of a Playwright context does not reproduce the fractional measure.
import { chromium, expect, test } from '@playwright/test';

const ESCALAS = [1, 1.25, 1.75];

for (const escala of ESCALAS) {
  test(`com a tela em ${escala * 100}%, os rótulos longos quebram a linha e nenhum texto é cortado`, async ({ baseURL }) => {
    const browser = await chromium.launch({ args: [`--force-device-scale-factor=${escala}`] });
    try {
      const page = await browser.newPage({ viewport: null });
      for (const [rota, raiz] of [
        ['/pt-BR/flows/feature/', '[data-flow-stage]'],
        ['/pt-BR/fundamentals/code-quality/analise_estatica_e_formatacao/', '.mermaid-render'],
      ]) {
        await page.goto(`${baseURL}${rota}`);
        const rotulos = page.locator(`${raiz} svg foreignObject > div`);
        await expect(rotulos.first()).toBeAttached({ timeout: 30_000 });
        const cortados = await rotulos.evaluateAll((divs) =>
          divs.filter((d) => d.getBoundingClientRect().width > 0 && d.scrollWidth > (d.parentElement?.clientWidth ?? 0) + 1).map((d) => d.textContent),
        );
        expect(cortados, rota).toEqual([]);
      }
    } finally {
      await browser.close();
    }
  });
}
