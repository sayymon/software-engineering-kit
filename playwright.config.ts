// SPDX-License-Identifier: MIT
// Browser tests against the static build (site/dist). Not part of `npm test` (vitest); run with `npm run test:browser`, or one
// area with `npm run test:area -- <área>` (one project per area of tests/areas.ts). The measurement specs (spikes and
// performance) only run with KIT_MEDIR=1.
import { createHash } from 'node:crypto';
import { defineConfig } from '@playwright/test';
import { AREAS_DE_TESTE, MEDICAO } from './tests/areas';

// Worktrees isolate files, not ports: each checkout gets its own port (4400-5399, from its folder) and never reuses a
// server it did not start, so a run can not silently test the site/dist of another checkout. KIT_TEST_PORT overrides it.
const folder = createHash('sha256')
  .update(import.meta.dirname)
  .digest()
  .readUInt16BE(0);
const port = Number(process.env.KIT_TEST_PORT) || 4400 + (folder % 1000);
const origin = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: 'tests/browser',
  projects: [
    ...Object.entries(AREAS_DE_TESTE)
      .filter(([, area]) => area.browser.length > 0)
      .map(([name, area]) => ({ name, testMatch: [...area.browser] })),
    ...(process.env.KIT_MEDIR === '1' ? [{ name: 'medicao', testMatch: [...MEDICAO] }] : []),
  ],
  timeout: 120_000,
  // In CI a test that fails once and passes on retry is reported as flaky instead of failing the job (load spikes, DT-09).
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: origin,
    browserName: 'chromium',
    // The flow opens in 3D. Most specs are about the 2D drawing, so they start as somebody who chose it before; the ones about the
    // default start with an empty storage (perspectiva.spec.ts, fluxo-3d.spec.ts).
    storageState: { cookies: [], origins: [{ origin, localStorage: [{ name: 'software-engineering-kit:flow:perspectiva', value: 'mermaid' }] }] },
  },
  webServer: {
    command: `npx tsx tests/browser/serve.ts ${port}`,
    url: `${origin}/`,
    reuseExistingServer: false,
  },
});
