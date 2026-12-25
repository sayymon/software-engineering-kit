// SPDX-License-Identifier: MIT
// Smoke check of the search signals (spec seo-e-indexacao), apart from the preview server so tests can plant builds.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Problems of `<outDir>/sitemap.xml` and of the pages it lists: each one exists, is canonical and is not a page without translation. */
export function conferirSeo(outDir: string, base: string): string[] {
  const arquivo = join(outDir, 'sitemap.xml');
  if (!existsSync(arquivo)) return ['sitemap.xml is missing at the site root'];
  const locs = [...readFileSync(arquivo, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const erros: string[] = [];
  if (!locs.length) erros.push('sitemap.xml lists no page');
  if (new Set(locs).size !== locs.length) erros.push('sitemap.xml repeats an address');
  const listadas = new Set(locs);
  for (const loc of locs) {
    const caminho = decodeURIComponent(new URL(loc).pathname);
    const pagina = join(outDir, caminho.slice(base.length), 'index.html');
    if (!caminho.startsWith(`${base}/`) || !existsSync(pagina)) {
      erros.push(`${loc} has no file in the build`);
      continue;
    }
    const html = readFileSync(pagina, 'utf8');
    const head = html.split('</head>')[0];
    if (!head.includes(`<link rel="canonical" href="${loc}"`)) erros.push(`${loc} is not its own canonical`);
    if (html.includes('data-fallback="true"')) erros.push(`${loc} has no translation and should not be listed`);
    for (const m of head.matchAll(/hreflang="[^"]+" href="([^"]+)"/g))
      if (!listadas.has(m[1])) erros.push(`${loc} announces ${m[1]}, which is not in the sitemap`);
  }
  return erros;
}
