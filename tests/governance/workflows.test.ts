// SPDX-License-Identifier: MIT
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('../../', import.meta.url));
const dir = join(root, '.github/workflows');
// appsec-*.yml belong to the appsec gate and are out of scope of these checks.
const files = readdirSync(dir).filter((f) => f.endsWith('.yml') && !f.startsWith('appsec-'));
type Job = {
  name?: string;
  permissions?: Record<string, string>;
  needs?: string | string[];
  steps?: { id?: string; if?: string; uses?: string; run?: string }[];
  if?: string;
};
type Workflow = { on: Record<string, unknown>; permissions?: unknown; jobs: Record<string, Job> };
const load = (f: string): Workflow => YAML.parse(readFileSync(join(dir, f), 'utf8')) as Workflow;
const raw = (f: string): string => readFileSync(join(dir, f), 'utf8');

describe('workflows', () => {
  it('finds the seven workflows', () => {
    expect(files.sort()).toEqual([
      'claude-code-review.yml',
      'claude.yml',
      'codeql.yml',
      'pr.yml',
      'precos-automatico.yml',
      'release.yml',
      'spike-desempenho.yml',
    ]);
  });

  it('pins every action to a 40 hex commit SHA', () => {
    for (const f of files) {
      for (const m of raw(f).matchAll(/^\s*-?\s*uses:\s*(\S+)/gm)) {
        expect(m[1], `${f}: ${m[1]}`).toMatch(/^[\w.-]+\/[\w./-]+@[0-9a-f]{40}$/);
      }
    }
  });

  it('never uses pull_request_target', () => {
    for (const f of files) expect(raw(f)).not.toContain('pull_request_target');
  });

  it('sets empty top-level permissions and explicit job permissions', () => {
    for (const f of files) {
      const wf = load(f);
      expect(wf.permissions, f).toEqual({});
      for (const [id, job] of Object.entries(wf.jobs)) expect(job.permissions, `${f}:${id}`).toBeTypeOf('object');
    }
  });

  it('runs the PR workflow on pull_request only', () => {
    const on = load('pr.yml').on;
    expect(Object.keys(on).sort()).toEqual(['pull_request', 'workflow_dispatch']);
  });

  it('runs the browser suite only when the site or the lib change, and always reports the check', () => {
    const job = load('pr.yml').jobs.browser;
    // The job itself never has `if`: a skipped job would leave the required check pending. Only the steps are conditional.
    expect(job.if).toBeUndefined();
    const escopo = job.steps?.find((s) => s.id === 'escopo');
    expect(escopo?.run).toBeDefined();
    // The Playwright run is a script that picks the affected areas (DT-01), so it is found by its command anywhere in the step.
    const pesados = job.steps?.filter((s) => s.run?.match(/^(npm ci|npm run build|npx playwright|npm run test:browser)|npx playwright test/m)) ?? [];
    expect(pesados.length).toBe(4);
    for (const s of pesados) expect(s.if, s.run).toBe("steps.escopo.outputs.rodar == 'sim'");
    const padrao = new RegExp(escopo?.run?.match(/grep -qE '([^']+)'/)?.[1] ?? '(?!)');
    for (const mudou of [
      'site/src/pages/index.astro',
      'lib/kit/index.ts',
      'schema/json/ferramenta.json',
      'tests/browser/home.spec.ts',
      'package-lock.json',
      '.github/workflows/pr.yml',
      'tools/site/build.ts',
      'tools/test-area/afetadas.ts',
    ]) {
      expect(padrao.test(mudou), mudou).toBe(true);
    }
    for (const nao of [
      'content/data/precos/snowflake.json',
      'content/pt-BR/tools/catalog/x.md',
      'docs/produto/prd.md',
      '.kiro/specs/a/tasks.md',
      'tools/precos/importar.ts',
      'tests/content/a.test.ts',
      'AGENTS.md',
    ]) {
      expect(padrao.test(nao), nao).toBe(false);
    }
  });

  it('releases on version tags with an owner guard', () => {
    const wf = load('release.yml');
    expect(wf.on).toEqual({ push: { tags: ['v*.*.*'] } });
    expect(raw('release.yml')).toContain('merge-base --is-ancestor');
    expect(wf.jobs.guard.steps?.some((s) => s.run?.includes('sayymon'))).toBe(true);
    expect(wf.jobs.verify.needs).toBe('guard');
  });

  it('runs the weekly price routine on schedule and by hand, and never merges', () => {
    const wf = load('precos-automatico.yml');
    expect(Object.keys(wf.on as object).sort()).toEqual(['schedule', 'workflow_dispatch']);
    expect(raw('precos-automatico.yml')).not.toMatch(/gh pr merge|--admin|--auto/);
    expect(raw('precos-automatico.yml')).toContain('gh pr create --draft');
    expect(wf.jobs.rotina.permissions).toEqual({ contents: 'write', 'pull-requests': 'write', issues: 'write', actions: 'write' });
  });

  it('grants write scopes only to the release, deploy, npm and registry publish jobs', () => {
    const wf = load('release.yml');
    for (const [id, job] of Object.entries(wf.jobs)) {
      const p = job.permissions ?? {};
      expect(Object.values(p).includes('write'), id).toBe(['release', 'deploy-pages', 'publish-mcp', 'publish-registry'].includes(id));
      if (id === 'release') expect(p.contents).toBe('write');
      if (id === 'deploy-pages') expect(p.pages).toBe('write');
      // Trusted publishing to npm: only the OIDC token, the repository stays read-only.
      if (id === 'publish-mcp' || id === 'publish-registry') expect(p).toEqual({ contents: 'read', 'id-token': 'write' });
    }
  });

  it('publishes sek-mcp by trusted publishing, after the release and before the site, and only when the package is public', () => {
    const wf = load('release.yml');
    const texto = raw('release.yml');
    const job = wf.jobs['publish-mcp'];
    expect(job.needs).toBe('release');
    expect(wf.jobs['deploy-pages'].needs).toEqual(['release', 'publish-mcp']);
    // No npm token anywhere: npm trusts the OIDC token of this workflow, and adds the provenance on its own.
    expect(texto).not.toMatch(/NPM_TOKEN|NODE_AUTH_TOKEN|secrets\./);
    const npm = job.steps?.find((s) => s.run?.startsWith('npm install -g npm@'))?.run?.match(/npm@(\d+)\.(\d+)\.(\d+)$/);
    expect(npm, 'npm pinned to an exact version').not.toBeNull();
    const [maior, menor, patch] = (npm ?? []).slice(1).map(Number);
    expect(maior * 1e6 + menor * 1e3 + patch, 'trusted publishing needs npm 11.5.1+').toBeGreaterThanOrEqual(11_005_001);
    const publicar = job.steps?.find((s) => s.run?.includes('npm publish'));
    expect(publicar?.run).toContain('npm publish --access public');
    expect(publicar?.run).toContain('--tag next');
    // While mcp/package.json is private, every step after the check is skipped.
    const depois = job.steps?.slice((job.steps?.findIndex((s) => s.id === 'pacote') ?? 0) + 1) ?? [];
    for (const s of depois) expect(s.if, s.run ?? s.uses).toBe("steps.pacote.outputs.publicar == 'sim'");
  });

  it('lists sek-mcp in the official MCP registry after npm, with a verified binary, and nothing waits for it', () => {
    const wf = load('release.yml');
    const job = wf.jobs['publish-registry'];
    expect(job.needs).toBe('publish-mcp');
    expect(job.if).toContain("!contains(github.ref_name, '-')");
    for (const [id, outro] of Object.entries(wf.jobs)) expect([outro.needs].flat(), id).not.toContain('publish-registry');
    const passos = job.steps?.map((s) => s.run ?? '') ?? [];
    const verifica = passos.findIndex((r) => r.includes('cosign verify-blob'));
    const publica = passos.findIndex((r) => r.includes('mcp-publisher publish'));
    expect(verifica).toBeGreaterThan(-1);
    expect(publica).toBeGreaterThan(verifica);
    // The signature is checked before the binary leaves the archive, and the version is never "latest".
    expect(passos[verifica].indexOf('cosign verify-blob')).toBeLessThan(passos[verifica].indexOf('tar xzf'));
    expect(raw('release.yml')).toMatch(/MCP_PUBLISHER_VERSION: v\d+\.\d+\.\d+/);
    expect(passos[publica]).toContain('login github-oidc');
  });

  it('attaches the sek-mcp content assets and SBOM to the release', () => {
    const wf = load('release.yml');
    const verify = wf.jobs.verify.steps?.find((s) => s.run?.includes('mcp:conteudo'))?.run ?? '';
    expect(verify).toContain('npm run mcp:conteudo -- --out mcp-assets --tag "$TAG"');
    expect(verify).toContain('npm sbom --sbom-format cyclonedx --workspace mcp');
    expect(wf.jobs.release.steps?.find((s) => s.run?.includes('gh release create'))?.run).toContain('mcp-assets/*');
  });

  it('configures dependabot for npm and github-actions', () => {
    const d = YAML.parse(readFileSync(join(root, '.github/dependabot.yml'), 'utf8')) as { updates: { 'package-ecosystem': string; directory: string }[] };
    expect(d.updates.map((u) => `${u['package-ecosystem']} ${u.directory}`).sort()).toEqual(['github-actions /', 'npm /', 'npm /tools/site/guia']);
  });

  it('parses the issue templates', () => {
    for (const f of ['bug_report', 'content_suggestion', 'config']) {
      expect(() => YAML.parse(readFileSync(join(root, `.github/ISSUE_TEMPLATE/${f}.yml`), 'utf8'))).not.toThrow();
    }
  });
});
