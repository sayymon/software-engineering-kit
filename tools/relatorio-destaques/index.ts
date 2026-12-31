// SPDX-License-Identifier: MIT
// npm run relatorio:destaques [-- --json]
// How many highlights have a criterion, and which categories the flows use the most (spec recomendacao-e-selos). Nothing fails here.
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadGuideDoc } from '@lib/flows/guide/load';
import { donosDeDestaques } from '../validate/checks/destaques';
import { createContext } from '../validate/context';
import { medirDestaques, usosPorCategoria, type Conta } from './medir';

const root = fileURLToPath(new URL('../../', import.meta.url));
const m = medirDestaques(donosDeDestaques(createContext(root)), usosPorCategoria(loadGuideDoc(join(root, 'content/guide')) as never));

if (process.argv.includes('--json')) console.log(JSON.stringify(m, null, 1));
else {
  const linha = (nome: string, c: Conta): void => console.log(`  ${String(c.total).padStart(6)}  ${String(c.total - c.semCriterio).padStart(12)}  ${nome}`);
  console.log(`Destaques: ${m.total}, com critério: ${m.total - m.semCriterio}, sem critério: ${m.semCriterio}`);
  for (const [titulo, contas] of [
    ['Por alvo', m.porAlvo],
    ['Por nível', m.porNivel],
    ['Por dono', m.porDono],
  ] as const) {
    console.log(`\n${titulo}\n   total  com critério`);
    for (const [k, c] of Object.entries(contas)) linha(k, c);
  }
  const com = m.categorias.filter((c) => c.semCriterio < c.total);
  console.log(`\nCategorias com algum destaque: ${m.categorias.length}, com critério em pelo menos um: ${com.length}`);
  console.log('\nCategorias mais usadas nos fluxos (usos, destaques, com critério, faixas que ficariam vazias)');
  for (const c of m.categorias.slice(0, 24))
    console.log(
      `  ${String(c.usos).padStart(5)}  ${String(c.total).padStart(4)}  ${String(c.total - c.semCriterio).padStart(4)}  ${c.id}: ${c.faixasVazias.join(', ') || 'nenhuma'}`,
    );
}
