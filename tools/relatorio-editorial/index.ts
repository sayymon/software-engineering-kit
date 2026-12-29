// SPDX-License-Identifier: MIT
// npm run relatorio:editorial [-- --json | --lote <n>]
// How much of the content was reviewed, which publishing rules fail and what to review next (spec sessao-editorial).
import { fileURLToPath } from 'node:url';
import { createContext } from '../validate/context';
import { medirEditorial, type ItemMedido } from './medir';

const itens = medirEditorial(createContext(fileURLToPath(new URL('../../', import.meta.url))));
const args = process.argv.slice(2);
const contar = (lista: readonly ItemMedido[], chave: (i: ItemMedido) => string): Array<[string, ItemMedido[]]> => {
  const m = new Map<string, ItemMedido[]>();
  for (const i of lista) m.set(chave(i), [...(m.get(chave(i)) ?? []), i]);
  return [...m].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
};
const falhas = (i: ItemMedido): string => i.falhas.map((f) => `${f.regra}: ${f.detalhe}`).join('; ') || 'pronto para revisar';

if (args.includes('--json')) console.log(JSON.stringify(itens, null, 1));
else if (args.includes('--lote')) {
  const n = Number(args[args.indexOf('--lote') + 1]);
  if (!Number.isInteger(n) || n < 1 || n > 60) throw new Error('--lote pede um número de 1 a 60');
  for (const [papel, lista] of contar(itens.filter((i) => i.status === 'rascunho').slice(0, n), (i) => i.papelSugerido)) {
    console.log(`\n${papel}`);
    for (const i of lista) console.log(`  ${i.id} (${i.tipo}, ${i.referencias} usos): ${falhas(i)}`);
  }
} else {
  const publicados = itens.filter((i) => i.status !== 'rascunho').length;
  console.log(`Itens com estado editorial: ${itens.length}, revisados: ${publicados} (${((100 * publicados) / itens.length).toFixed(1)}%)`);
  console.log('\nPor tipo\n   total  rascunho  revisado  publicado  sem falha automática');
  for (const [tipo, lista] of contar(itens, (i) => i.tipo)) {
    const em = (s: string): string => String(lista.filter((i) => i.status === s).length);
    console.log(
      `  ${String(lista.length).padStart(6)}  ${em('rascunho').padStart(8)}  ${em('revisado').padStart(8)}  ${em('publicado').padStart(9)}  ${String(lista.filter((i) => !i.falhas.length).length).padStart(20)}  ${tipo}`,
    );
  }
  console.log('\nItens que falham em cada regra (docs/operacao/criterio-de-publicacao.md)');
  for (const r of [1, 2, 3, 4, 5, 6] as const)
    console.log(`  ${String(itens.filter((i) => i.falhas.some((f) => f.regra === r)).length).padStart(6)}  regra ${r}`);
}
