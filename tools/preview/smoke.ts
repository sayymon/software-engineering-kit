// SPDX-License-Identifier: MIT
// Preview smoke check. Starts `astro preview` on a free port over the built site, fetches the main page kinds in every
// built locale, checks the Mermaid asset, the en fallback marker, the search index files, the static API and every
// internal link of the built HTML. Exits non-zero on any failure.
// Env: KIT_OUT_DIR (default ./dist, relative to site/), KIT_LOCALES, SITE_BASE.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:net';
import { gzipSync } from 'node:zlib';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FsContentRepository, LOCALES, type Locale } from '@lib/kit';
import { SiteIndex } from '@lib/kit';
import { validarApi } from './api';
import { conferirLlmsTxt } from './llms';
import { conferirSeo } from './seo';
import { gerarAssets } from '../mcp/conteudo';
import { gerarGuia } from '../mcp/guia';
import { ENTRADA_NO_MENU } from '../../site/src/common/render/routes';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const outName = (process.env.KIT_OUT_DIR ?? './dist').replace(/^\.\//, '');
const outDir = join(root, 'site', outName);
const base = process.env.SITE_BASE && process.env.SITE_BASE !== '/' ? process.env.SITE_BASE.replace(/\/$/, '') : '';
const wanted = (process.env.KIT_LOCALES ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const locales = LOCALES.filter((l) => (wanted.length ? wanted.includes(l) : existsSync(join(outDir, l))));

const failures: string[] = [];
const fail = (msg: string) => {
  failures.push(msg);
  console.error(`FAIL ${msg}`);
};
const pass = (msg: string) => console.log(`ok   ${msg}`);

async function freePort(): Promise<number> {
  return new Promise((res, rej) => {
    const srv = createServer();
    srv.once('error', rej);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address() as { port: number };
      srv.close(() => res(port));
    });
  });
}

async function get(origin: string, path: string): Promise<{ status: number; text: string }> {
  let res: Response;
  try {
    res = await fetch(`${origin}${path}`);
  } catch (error) {
    // fetch reuses the keep-alive socket of the last request, and the preview server closes idle sockets after 5 s.
    // Loading the content between two requests can take longer than that on a slow machine: retry once on a new socket.
    if ((error as { cause?: { code?: string } }).cause?.code !== 'ECONNRESET') throw error;
    res = await fetch(`${origin}${path}`);
  }
  return { status: res.status, text: await res.text() };
}

/** Internal links and assets of every built HTML file must exist in the output. */
function checkInternalLinks(): number {
  let files = 0;
  let links = 0;
  const missing = new Set<string>();
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const abs = join(dir, name);
      if (statSync(abs).isDirectory()) {
        if (name === 'pagefind') continue;
        walk(abs);
      } else if (name.endsWith('.html')) {
        files += 1;
        const html = readFileSync(abs, 'utf8');
        for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
          const url = m[1].replace(/&amp;/g, '&');
          if (!url.startsWith('/') || url.startsWith('//')) continue;
          if (base && !url.startsWith(`${base}/`) && url !== base) continue;
          const path = url.slice(base.length).split('#')[0].split('?')[0];
          const first = path.split('/')[1];
          if ((LOCALES as readonly string[]).includes(first) && !locales.includes(first as Locale)) continue; // other locale not part of this build
          links += 1;
          const target = path.endsWith('/') ? join(outDir, path, 'index.html') : join(outDir, path);
          const alt = existsSync(target) && statSync(target).isDirectory() ? join(target, 'index.html') : target;
          if (!existsSync(alt)) missing.add(`${url} (from ${abs.slice(outDir.length)})`);
        }
      }
    }
  };
  walk(outDir);
  if (missing.size) {
    for (const m of [...missing].slice(0, 30)) fail(`broken internal link ${m}`);
    if (missing.size > 30) fail(`... and ${missing.size - 30} more broken internal links`);
  } else {
    pass(`internal links: ${links} references in ${files} pages all resolve`);
  }
  return missing.size;
}

type Probe = { kind: string; route: string; expect: string[] };

function probes(index: SiteIndex): Probe[] {
  const first = (tipo: string, pick?: (id: string) => boolean) => {
    const list = index.ofTipo(tipo).sort((a, b) => a.id.localeCompare(b.id));
    const page = (pick && list.find((p) => pick(p.id))) || list[0];
    if (!page) throw new Error(`no ${tipo} entity to probe`);
    return page;
  };
  const tool = first('ferramenta');
  const pattern = first('padrao');
  const antipattern = first('antipadrao');
  const algo = first('algoritmo');
  const stack = first('stack');
  const guide = first('guia-pratico', (id) => id === 'criar_site');
  const cert = first('certificacao');
  const flow = first('demanda', (id) => id === 'feature');
  const category = first('categoria');
  const rito = first('rito');
  const papel = first('papel');
  const artefato = first('artefato');
  const tipoArtefato = first('tipo-de-artefato');
  const tecnica = first('tecnica', (id) => id === 'tec_tco');
  const tarefaComSub = index
    .ofTipo('tarefa')
    .sort((a, b) => a.id.localeCompare(b.id))
    .find((p) => index.anchorsOf(p.id).some((a) => a.tipo === 'subtarefa'));
  if (!tarefaComSub) throw new Error('no tarefa with an anchored subtarefa to probe');
  const subtarefa = index.anchorsOf(tarefaComSub.id).find((a) => a.tipo === 'subtarefa')!;
  const list: Probe[] = [
    { kind: 'home', route: '', expect: ['<h1'] },
    { kind: 'tool', route: tool.route, expect: [`<h1>`, 'data-tipo="ferramenta"'] },
    { kind: 'category', route: category.route, expect: ['data-tipo="categoria"'] },
    { kind: 'pattern', route: pattern.route, expect: ['data-tipo="padrao"'] },
    { kind: 'antipattern', route: antipattern.route, expect: ['data-tipo="antipadrao"'] },
    { kind: 'algorithm', route: algo.route, expect: ['class="complexity"', '<pre'] },
    { kind: 'stack', route: stack.route, expect: ['class="checklist"'] },
    { kind: 'guide', route: guide.route, expect: ['data-island="mermaid"', 'vendor/mermaid/mermaid.min.js', 'mermaid-source'] },
    { kind: 'certification', route: cert.route, expect: ['data-tipo="certificacao"'] },
    { kind: 'flow', route: flow.route, expect: ['data-island="flow"', 'role="tablist"', 'data-raia-resumo', 'data-flow-vista'] },
    { kind: 'flow seguranca', route: 'flows/seguranca', expect: ['data-island="flow"', 'data-tipo="demanda"'] },
    { kind: 'flow spike', route: 'flows/spike', expect: ['data-island="flow"', 'data-tipo="demanda"'] },
    { kind: 'rito', route: rito.route, expect: ['data-tipo="rito"'] },
    { kind: 'papel', route: papel.route, expect: ['data-tipo="papel"'] },
    { kind: 'artefato', route: artefato.route, expect: ['data-tipo="artefato"'] },
    { kind: 'tarefa with anchored subtarefa', route: tarefaComSub.route, expect: ['data-tipo="tarefa"', `id="${subtarefa.id}"`] },
    { kind: 'tipo de artefato', route: tipoArtefato.route, expect: ['data-tipo="tipo-de-artefato"'] },
    { kind: 'technique under fundamentals', route: tecnica.route, expect: ['data-tipo="tecnica"', 'data-layer="fundamentals"'] },
    { kind: 'techniques section', route: 'fundamentals/techniques', expect: [`${tecnica.route}/`] },
    { kind: 'journeys', route: 'journeys', expect: ['<h1'] },
    { kind: 'search', route: 'search', expect: ['id="search-form"'] },
    { kind: 'licenses hub', route: 'fundamentals/licenses', expect: ['class="notice"', ...index.ofTipo('licenca').map((p) => `${p.route}/`)] },
  ];
  const licenseGuide = index.byId.get('guia_de_escolha_de_licenca');
  if (licenseGuide)
    list.push({ kind: 'license decision guide', route: licenseGuide.route, expect: ['Não é aconselhamento jurídico', 'data-tipo="abordagem"'] });
  // The new branch shows on the call's edge by the label of the end it returns (spec correcoes-da-avaliacao, D04), not by its id.
  for (const [gid, mark] of [
    ['criar_site', 'Stack de site 3D com WebGL e three.js'],
    ['configurar_git_github', 'SSH com identidades selecionadas pela URL do remoto'],
  ] as const) {
    const g = index.byId.get(gid);
    if (g) list.push({ kind: `guide ${gid} new branch`, route: g.route, expect: ['data-island="mermaid"', mark] });
  }
  const mit = index.ofTipo('licenca').find((p) => String(p.entity.data.spdx ?? '').toUpperCase() === 'MIT');
  if (mit) list.push({ kind: 'MIT note', route: mit.route, expect: ['class="notice"'] });
  else throw new Error('MIT license note (spdx MIT) is missing: the smoke list requires it');
  return list;
}

/** Runs a Pagefind query in Node against the served index and returns the result URLs. */
async function searchPagefind(origin: string, locale: Locale, query: string): Promise<string[]> {
  const pf = await import(pathToFileURL(join(outDir, 'pagefind', 'pagefind.js')).href);
  await pf.options({ basePath: `${origin}${base}/pagefind/`, language: locale === 'en' ? 'en' : 'pt-br' });
  const res = await pf.search(query);
  const urls: string[] = [];
  for (const r of res.results.slice(0, 20)) urls.push((await r.data()).url as string);
  await pf.destroy?.();
  return urls;
}
/**
 * Requirements 1.3 to 1.5: Area homes (groups and totals), the Area marked for an artefato page (route under
 * flows/, Area Catalogo) and every route of the build before the Areas still resolves (index.html on disk).
 */
async function checkAreasAndLegacyRoutes(origin: string, repo: FsContentRepository) {
  for (const locale of locales) {
    const index = new SiteIndex(locale as Locale, repo.list(locale as Locale));
    const legacy = new Set<string>(['tools', 'ai', 'fundamentals', 'stacks', 'guides', 'certifications', 'flows', 'journeys', 'fundamentals/licenses']);
    for (const p of index.pages) {
      legacy.add(p.route);
      const parts = p.route.split('/');
      if (parts.length > 2 && p.layer !== 'hubs') legacy.add(parts.slice(0, -1).join('/'));
    }
    const gone = [...legacy].filter((r) => !existsSync(join(outDir, locale, r, 'index.html')));
    if (gone.length) fail(`${locale} legacy routes no longer resolve (${gone.length}): ${gone.slice(0, 10).join(', ')}`);
    else pass(`${locale} legacy routes: ${legacy.size} routes of the previous build still resolve`);

    const currentHref = (html: string) => {
      const nav = /<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/.exec(html)?.[1] ?? '';
      return [...nav.matchAll(/<a ([^>]*)>/g)].filter((m) => m[1].includes('aria-current="page"')).map((m) => /href="([^"]+)"/.exec(m[1])?.[1] ?? '');
    };
    for (const [area, expectIsland] of [
      ['flows', false],
      ['journeys', false],
      ['catalog', true],
    ] as const) {
      const path = `${base}/${locale}/${area}/`;
      const { status, text } = await get(origin, path);
      if (status !== 200) {
        fail(`${locale} area ${area}: ${path} returned ${status}`);
        continue;
      }
      // Journeys has no Area summary: its groups are its own sections, each with its total.
      const atributo = area === 'journeys' ? /data-jornadas-total="(\d+)"/g : /data-total="(\d+)"/g;
      const totals = [...text.matchAll(atributo)].map((m) => Number(m[1]));
      const declared = Number(/data-area-total="(\d+)"/.exec(text)?.[1] ?? NaN);
      const hasIsland = /data-island="catalog"[^>]*\bhidden\b/.test(text);
      if (!totals.length || totals.reduce((a, b) => a + b, 0) !== declared)
        fail(`${locale} area ${area}: group totals ${totals.join('+')} do not add up to ${declared}`);
      else if (hasIsland !== expectIsland) fail(`${locale} area ${area}: catalog island mount point ${hasIsland ? 'present' : 'missing'}`);
      else if (currentHref(text).join() !== `${base}/${locale}/${ENTRADA_NO_MENU[area]}/`)
        fail(`${locale} area ${area}: header marks ${currentHref(text).join() || 'nothing'} as current`);
      else pass(`${locale} area ${area}: ${totals.length} groups, ${declared} items`);
    }
    const artefato = index.ofTipo('artefato').sort((a, b) => a.id.localeCompare(b.id))[0];
    const art = await get(origin, `${base}/${locale}/${artefato.route}/`);
    if (art.status !== 200 || currentHref(art.text).join() !== `${base}/${locale}/${ENTRADA_NO_MENU.catalog}/`)
      fail(`${locale} artefato ${artefato.route}: expected Catalogo as the current Area, got ${currentHref(art.text).join() || 'nothing'}`);
    else pass(`${locale} artefato page (${artefato.route}) is marked under Catalogo`);
  }
}

/** Every JSON of the static API against the schema of its endpoint (ADR 0005). */
function checkApiContract(): void {
  const r = validarApi(outDir, locales, join(root, 'schema', 'api'));
  for (const erro of r.erros.slice(0, 30)) fail(`api contract: ${erro}`);
  if (r.erros.length > 30) fail(`api contract: ... and ${r.erros.length - 30} more`);
  const listar = (m: Map<string, number>): string => [...m].map(([nome, n]) => `${nome} ${n}`).join(', ');
  if (!r.erros.length) pass(`api contract: ${listar(r.validados)} file(s) valid against schema/api`);
}

/** llms.txt at the site root (ADR 0012): every flow of the guide order is listed, and every link of the site exists in the build. */
function checkLlmsTxt(): void {
  if (!locales.includes('pt-BR')) return;
  const erros = conferirLlmsTxt(outDir, join(root, 'content'), base);
  for (const erro of erros.slice(0, 20)) fail(`llms.txt: ${erro}`);
  if (!erros.length) pass('llms.txt lists every flow and its site links exist in the build');
}

/** Search signals (spec seo-e-indexacao): the sitemap lists only pages that exist, are canonical and have their own text. */
function checkSeo(): void {
  const erros = conferirSeo(outDir, base);
  for (const erro of erros.slice(0, 20)) fail(`seo: ${erro}`);
  if (!erros.length) pass('sitemap.xml lists only canonical pages that exist in the build');
}

/** Weight of the 3D flow (spec variantes-e-fluxos-3d, design-3d.md): what opening it downloads, and nothing of it before that. */
const LIMITE_3D_KB = 200;
function checkFluxo3d(): void {
  const pasta = join(outDir, '_astro');
  const arquivo = readdirSync(pasta).find((f) => /^cena-3d\..*\.js$/.test(f));
  if (!arquivo) {
    fail('3D flow: its scenery is not in a file of its own, so every flow page would download three.js');
    return;
  }
  const comImports = (inicio: string): Set<string> => {
    const vistos = new Set<string>();
    const fila = [inicio];
    for (let f = fila.pop(); f; f = fila.pop()) {
      if (vistos.has(f)) continue;
      vistos.add(f);
      const codigo = readFileSync(join(pasta, f), 'utf8');
      for (const m of codigo.matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)) fila.push(m[1] as string);
    }
    return vistos;
  };
  const arquivos = comImports(arquivo);
  const kb = [...arquivos].reduce((s, f) => s + gzipSync(readFileSync(join(pasta, f))).length, 0) / 1000;
  if (kb > LIMITE_3D_KB) fail(`3D flow: ${kb.toFixed(0)} kB of JavaScript with gzip, over the limit of ${LIMITE_3D_KB} kB`);
  else pass(`3D flow: ${kb.toFixed(0)} kB of JavaScript with gzip on demand (limit ${LIMITE_3D_KB} kB)`);
}

/** Content assets of the release for the MCP server (spec servidor-mcp): built from this build, valid against format 1. */
function checkMcpAssets(): void {
  for (const locale of locales) {
    try {
      const { manifest, fluxos } = gerarAssets(
        { outDir, raiz: root, tag: 'v0.0.0', site: `https://example.org${base}`, repo: 'dono/kit', data: '2026-01-01' },
        locale,
      );
      const guia = gerarGuia(root, locale, 'v0.0.0', '2026-01-01');
      pass(
        `${locale} MCP assets: ${manifest.items.length} items, ${manifest.files.length} notes with sha256, ${Object.keys(fluxos.flows).length} flows; ` +
          `guide with ${guia.roles.length} roles, ${guia.positions.length} positions, ${guia.rites.length} rites, ${Object.keys(guia.prices).length} priced tools`,
      );
    } catch (erro) {
      fail(`${locale} MCP assets: ${(erro as Error).message.slice(0, 300)}`);
    }
  }
}

async function main() {
  if (!existsSync(join(outDir, 'index.html'))) {
    console.error(`no build at ${outDir}. Run npm run build first.`);
    process.exit(1);
  }
  if (locales.length === 0) {
    console.error('no locale found in the build output');
    process.exit(1);
  }

  const repo = new FsContentRepository(join(root, 'content'));
  const port = await freePort();
  const origin = `http://127.0.0.1:${port}`;
  const astro = join(root, 'node_modules/astro/bin/astro.mjs');
  const env = { ...process.env, KIT_ROOT: root, KIT_OUT_DIR: `./${outName}`, ASTRO_TELEMETRY_DISABLED: '1' };
  // Astro 7 keeps the preview server running in the background with a lock file per site root, so killing the spawned
  // process is not enough (DT-02). `astro preview stop` ends the server of this checkout only: before starting, it
  // clears a leftover from an interrupted run; at the end, it stops ours.
  const pararPreview = () => spawnSync(process.execPath, [astro, 'preview', 'stop', '--root', join(root, 'site')], { cwd: root, env, stdio: 'ignore' });
  pararPreview();
  const server = spawn(process.execPath, [astro, 'preview', '--root', join(root, 'site'), '--host', '127.0.0.1', '--port', String(port)], {
    cwd: root,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let serverLog = '';
  server.stdout.on('data', (d) => (serverLog += String(d)));
  server.stderr.on('data', (d) => (serverLog += String(d)));
  let parado = false;
  const stop = () => {
    if (parado) return;
    parado = true;
    server.kill('SIGTERM');
    pararPreview();
  };
  process.on('exit', stop);

  try {
    let up = false;
    for (let i = 0; i < 100 && !up; i++) {
      try {
        const r = await fetch(`${origin}${base}/`);
        up = r.status < 500;
      } catch {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
    if (!up) {
      fail(`preview server did not start\n${serverLog}`);
      return;
    }
    pass(`astro preview on ${origin}${base}/`);

    let fallbackSeen = false;
    for (const locale of locales) {
      const index = new SiteIndex(locale as Locale, repo.list(locale as Locale));
      for (const p of probes(index)) {
        const path = `${base}/${locale}/${p.route ? `${p.route}/` : ''}`;
        const { status, text } = await get(origin, path);
        if (status !== 200) {
          fail(`${locale} ${p.kind}: ${path} returned ${status}`);
          continue;
        }
        const missing = p.expect.filter((e) => !text.includes(e));
        if (missing.length) fail(`${locale} ${p.kind}: ${path} lacks ${missing.map((m) => JSON.stringify(m)).join(', ')}`);
        else pass(`${locale} ${p.kind}: ${path}`);
        // The Home is immersive: it has no header, only the layer cards at the end.
        if (p.route !== '') {
          // Requirement 1.1/1.2: three Area entries; the page's Area is marked aria-current="page".
          const nav = /<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/.exec(text)?.[1] ?? '';
          const links = [...nav.matchAll(/<a [^>]*>/g)].map((m) => m[0]);
          const current = links.filter((l) => l.includes('aria-current="page"')).length;
          const first = p.route.split('/')[0];
          const area =
            first === 'flows'
              ? 1
              : first === 'journeys' || first === 'certifications'
                ? 1
                : ['tools', 'ai', 'fundamentals', 'stacks', 'guides', 'hubs'].includes(first)
                  ? 1
                  : 0;
          if (links.length !== 3) fail(`${locale} ${p.kind}: header has ${links.length} Area entries, expected 3`);
          else if (current !== area) fail(`${locale} ${p.kind}: header has ${current} aria-current entries, expected ${area}`);
        }
        if (locale === 'en' && text.includes('data-fallback="true"') && text.includes('class="banner"')) fallbackSeen = true;
        if (p.kind === 'licenses hub') {
          const phrase = locale === 'en' ? 'not legal advice' : 'aconselhamento jurídico';
          if (!text.includes(phrase)) fail(`${locale} licenses hub: legal notice "${phrase}" missing`);
        }
        if (p.kind === 'guide' || p.kind === 'flow') {
          const asset = await get(origin, `${base}/vendor/mermaid/mermaid.min.js`);
          if (asset.status !== 200 || asset.text.length < 100000) fail(`${locale} ${p.kind}: mermaid asset not served (status ${asset.status})`);
          if (p.kind === 'flow') {
            // Split ESM build used by the Diagrama: the entry and the first chunk it imports must be served (no CDN).
            const entry = await get(origin, `${base}/vendor/mermaid-esm/mermaid.esm.min.mjs`);
            const chunk = /from"(\.\/chunks\/mermaid\.esm\.min\/[^"]+\.mjs)"/.exec(entry.text)?.[1];
            const chunkRes = chunk ? await get(origin, `${base}/vendor/mermaid-esm/${chunk.slice(2)}`) : undefined;
            if (entry.status !== 200 || !chunk || chunkRes?.status !== 200)
              fail(`${locale} ${p.kind}: mermaid ESM assets not served (entry ${entry.status}, chunk ${chunkRes?.status ?? 'none'})`);
            else pass(`${locale} mermaid ESM entry and chunks`);
          }
        }
      }
      // The SEK AI Bot library is served by the site itself, never by a public CDN.
      for (const arquivo of ['transformers.min.js', 'ort-wasm-simd-threaded.asyncify.mjs', 'ort-wasm-simd-threaded.asyncify.wasm']) {
        const res = await get(origin, `${base}/vendor/guia/${arquivo}`);
        if (res.status !== 200) fail(`${locale} SEK AI Bot library: ${arquivo} not served (status ${res.status})`);
      }
      for (const api of [
        'api/index.json',
        'api/graph.json',
        ...index
          .ofTipo('demanda')
          .filter((p) => p.entity.data.biblioteca !== true)
          .map((p) => `api/flows/${p.id}.json`),
      ]) {
        const { status, text } = await get(origin, `${base}/${locale}/${api}`);
        try {
          const json = JSON.parse(text);
          const ok =
            status === 200 &&
            (api.endsWith('graph.json')
              ? json.nodes?.length > 0 && json.edges?.length > 0
              : api.endsWith('index.json')
                ? json.items?.length > 0
                : json.raias?.length > 0 && json.diagrams?.completo);
          if (ok) pass(`${locale} ${api}`);
          else fail(`${locale} ${api}: unexpected payload`);
        } catch {
          fail(`${locale} ${api}: not JSON (status ${status})`);
        }
      }
      for (const p of index.ofTipo('demanda').filter((d) => d.entity.data.biblioteca !== true)) {
        const api = `api/flows/${p.id}.graph.json`;
        const { status, text } = await get(origin, `${base}/${locale}/${api}`);
        try {
          const json = JSON.parse(text);
          if (status === 200 && json.demanda === p.id && json.nos?.length > 0 && json.raias?.length > 0) pass(`${locale} ${api}`);
          else fail(`${locale} ${api}: unexpected payload`);
        } catch {
          fail(`${locale} ${api}: not JSON (status ${status})`);
        }
      }
      // Catalogo API (Requirements 11.1, 11.14, 15.1): list with Facet values per item, and Facet definitions with base counts.
      {
        const [cat, fac] = await Promise.all(['api/catalog.json', 'api/facets.json'].map((a) => get(origin, `${base}/${locale}/${a}`)));
        try {
          const c = JSON.parse(cat.text);
          const f = JSON.parse(fac.text);
          const ids = new Set<string>((c.items ?? []).map((i: { id: string }) => i.id));
          const consistente = (f.facetas ?? []).every(
            (x: { valores: Array<{ valor: string; contagem: number }> }) =>
              x.valores.length > 0 && x.valores.every((v) => v.contagem >= 0 && v.contagem <= c.count),
          );
          if (
            cat.status === 200 &&
            fac.status === 200 &&
            c.items?.length > 0 &&
            c.count === ids.size &&
            f.total === c.count &&
            f.facetas?.some((x: { campo: string }) => x.campo === 'tipo') &&
            consistente
          )
            pass(`${locale} api/catalog.json (${c.count} items) and api/facets.json (${f.facetas.length} facets)`);
          else fail(`${locale} api/catalog.json or api/facets.json: unexpected payload`);
        } catch {
          fail(`${locale} api/catalog.json or api/facets.json: not JSON (status ${cat.status}/${fac.status})`);
        }
      }
      const rito = index.ofTipo('rito').sort((a, b) => a.id.localeCompare(b.id))[0];
      const found = await searchPagefind(origin, locale as Locale, rito.nome);
      if (found.some((u) => u.includes(`/${rito.route}/`))) pass(`${locale} pagefind finds rito "${rito.nome}"`);
      else fail(`${locale} pagefind query "${rito.nome}" did not return ${rito.route} (got ${found.slice(0, 5).join(', ')})`);
      const entry = await get(origin, `${base}/pagefind/pagefind-entry.json`);
      if (entry.status !== 200) fail(`pagefind entry missing (status ${entry.status})`);
      else {
        const langs = Object.keys(JSON.parse(entry.text).languages ?? {});
        if (langs.some((l) => l.toLowerCase().startsWith(locale.toLowerCase().slice(0, 2)))) pass(`${locale} pagefind language index (${langs.join(', ')})`);
        else fail(`pagefind has no index for ${locale} (found ${langs.join(', ')})`);
      }
    }
    if (locales.includes('en')) {
      if (fallbackSeen) pass('en fallback marker (data-fallback="true" and banner)');
      else fail('no en page carries the fallback marker');
    }
    for (const f of ['pagefind.js', 'pagefind-entry.json']) {
      if (!existsSync(join(outDir, 'pagefind', f))) fail(`pagefind file missing: pagefind/${f}`);
    }
    await checkAreasAndLegacyRoutes(origin, repo);
    checkInternalLinks();
    checkApiContract();
    checkLlmsTxt();
    checkSeo();
    checkFluxo3d();
    checkMcpAssets();
  } finally {
    stop();
  }
}

await main();
if (failures.length) {
  console.error(`\nsmoke: ${failures.length} failure(s)`);
  process.exit(1);
}
console.log('\nsmoke: all checks passed');
