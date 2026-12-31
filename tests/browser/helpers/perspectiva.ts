// SPDX-License-Identifier: MIT
// The icons that choose the Perspectiva of a flow, beside the name of the demand (site/src/flows/client/perspectiva.ts).
import type { Locator, Page } from '@playwright/test';

export const perspectivas = (page: Page): Locator => page.locator('[data-flow-persp] input');
export const perspectivaEscolhida = (page: Page): Locator => page.locator('[data-flow-persp] input:checked');
export const escolherPerspectiva = (page: Page, id: string, opcoes?: { force?: boolean }): Promise<void> =>
  page.locator(`[data-flow-persp] input[value="${id}"]`).check(opcoes);
