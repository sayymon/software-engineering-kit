// SPDX-License-Identifier: MIT
// Site icons (spec identidade-visual, Requirement 1): every file with its own <head> declares them, and the files exist.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const site = fileURLToPath(new URL('../../site/', import.meta.url));

describe('site icons', () => {
  it('every page with its own head uses the Icones component', () => {
    const comHead = globSync('src/**/*.astro', { cwd: site }).filter((f) => readFileSync(`${site}${f}`, 'utf8').includes('<head>'));
    expect(comHead.length).toBeGreaterThanOrEqual(3);
    expect(comHead.filter((f) => !readFileSync(`${site}${f}`, 'utf8').includes('<Icones />'))).toEqual([]);
  });
  it('every declared icon is a published file', () => {
    const nomes = [...readFileSync(`${site}src/common/components/Icones.astro`, 'utf8').matchAll(/\$\{base\}\/([\w.-]+)/g)].map((m) => m[1]);
    expect(nomes).toEqual(['favicon.svg', 'apple-touch-icon.png']);
    expect(nomes.filter((n) => !existsSync(`${site}public/${n}`))).toEqual([]);
  });
});
