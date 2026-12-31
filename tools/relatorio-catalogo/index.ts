// SPDX-License-Identifier: MIT
// npm run relatorio:catalogo [-- --json]
// Baseline of the tool catalog: sizes that separate nothing, repeated template text, rows with the same page and repositories.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { produtosDoCatalogo } from '@lib/catalog/precos/precos-layout';
import { tabelaRows } from '@lib/kit';
import { createContext } from '../validate/context';
import { medirCatalogo } from './medir';

const ctx = createContext(fileURLToPath(new URL('../../', import.meta.url)));
const lista = (v: unknown) => (Array.isArray(v) ? v.map(String) : []);
const { entities } = ctx.source();
const linhas = tabelaRows(ctx.contentRoot);
const produtos = produtosDoCatalogo(entities, linhas);
const notas = entities.filter((e) => e.tipo === 'ferramenta').map((e) => ({ id: e.id, porte: lista(e.data.porte), texto: readFileSync(e.file, 'utf8') }));
const m = medirCatalogo(notas, linhas, (id) => produtos.get(id)?.segmento);

if (process.argv.includes('--json')) console.log(JSON.stringify(m, null, 1));
else {
  console.log(`Ferramentas: ${m.notas} notas e ${m.linhas} linhas de tabela`);
  console.log(`Com todos os portes: ${m.todosOsPortes.notas} notas e ${m.todosOsPortes.linhas} linhas`);
  console.log(`"Quando NÃO utilizar": ${m.naoUtilizar.comSecao} notas com a seção, ${m.naoUtilizar.textosDistintos} textos distintos`);
  for (const r of m.naoUtilizar.repetidas.slice(0, 15)) console.log(`  ${String(r.vezes).padStart(5)}  ${r.linha}`);
  console.log(`Pares de linhas com a mesma página: ${m.mesmaUrl.length}`);
  for (const [a, b] of m.mesmaUrl) console.log(`         ${a} e ${b}`);
  console.log(`Produtos no segmento repositorios-github: ${m.repositorios}`);
}
