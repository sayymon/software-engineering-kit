// SPDX-License-Identifier: MIT
// npm run relatorio:i18n [-- --json]
// What the `en` pages show in Portuguese (spec correcoes-da-avaliacao, D14 and D15): notes without an `en` overlay, by tipo
// (the page is marked `lang="pt-BR"` in fallback), the texts of the guide (no overlay yet) and the UI keys missing in en.json.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { createContext } from '../validate/context';

const root = fileURLToPath(new URL('../../', import.meta.url));
const ctx = createContext(root);
const traduzidas = new Set(ctx.overlays().map((o) => o.relPath));
const notas = ctx.source().entities.filter((e) => !e.derived);
const semOverlay = new Map<string, number>();
for (const e of notas) if (!traduzidas.has(e.relPath)) semOverlay.set(e.tipo, (semOverlay.get(e.tipo) ?? 0) + 1);

// Texts of the guide a reader sees: names, labels, descriptions and examples.
const CAMPOS = new Set(['nome', 'rotulo', 'descricao', 'responsabilidade', 'objetivo', 'exemplo', 'resumo', 'texto', 'porque']);
let textosDoGuia = 0;
const contar = (v: unknown, chave = ''): void => {
  if (typeof v === 'string') textosDoGuia += CAMPOS.has(chave) && v.trim() ? 1 : 0;
  else if (Array.isArray(v)) for (const x of v) contar(x, chave);
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) contar(x, k);
};
contar(loadGuideDoc(guideDir(ctx.contentRoot)));

const i18n = (l: string) => JSON.parse(readFileSync(`${root}site/src/common/i18n/${l}.json`, 'utf8')) as Record<string, string>;
const en = i18n('en');
const chavesSemTraducao = Object.keys(i18n('pt-BR')).filter((k) => !(k in en));

const resultado = {
  notas: {
    total: notas.length,
    semOverlay: [...semOverlay.values()].reduce((a, b) => a + b, 0),
    porTipo: Object.fromEntries([...semOverlay].sort((a, b) => b[1] - a[1])),
  },
  guia: { textos: textosDoGuia, overlay: false },
  interface: { chavesSemTraducao },
};
if (process.argv.includes('--json')) console.log(JSON.stringify(resultado, null, 1));
else {
  console.log(`Notas sem overlay en: ${resultado.notas.semOverlay} de ${resultado.notas.total} (a página en mostra o pt-BR com lang="pt-BR")`);
  for (const [t, n] of Object.entries(resultado.notas.porTipo)) console.log(`  ${String(n).padStart(6)}  ${t}`);
  console.log(`Textos do guia sem tradução: ${textosDoGuia} (só as referências têm overlay en; os fluxos em en marcam esses textos com lang="pt-BR")`);
  console.log(
    `Chaves de interface sem tradução em en.json: ${chavesSemTraducao.length}${chavesSemTraducao.length ? ` (${chavesSemTraducao.slice(0, 10).join(', ')})` : ''}`,
  );
}
