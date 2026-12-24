// SPDX-License-Identifier: MIT
// Contrast of white text over the gradients of the buttons (WCAG 2.2, 1.4.3). axe cannot decide it over a gradient.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync(join(fileURLToPath(new URL('../../', import.meta.url)), 'site/src/common/styles/tokens.css'), 'utf8');
type Cor = [number, number, number];
const cor = (hex: string): Cor => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as Cor;
const linear = (v: number): number => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const contrasteComBranco = ([r, g, b]: Cor): number => 1.05 / (0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b) + 0.05);

describe('white text over the button gradients', () => {
  for (const nome of ['--gradiente-destaque', '--gradiente-mcp'])
    it(`${nome} keeps 4.5:1 in every point`, () => {
      const [, de, ate] = new RegExp(`${nome}: linear-gradient\\(\\d+deg, (#[0-9a-f]{6}), (#[0-9a-f]{6})\\)`).exec(tokens)!;
      const [a, b] = [cor(de), cor(ate)];
      for (let i = 0; i <= 20; i++) expect(contrasteComBranco(a.map((v, k) => v + ((b[k] - v) * i) / 20) as Cor)).toBeGreaterThanOrEqual(4.5);
    });
});
