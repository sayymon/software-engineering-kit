// SPDX-License-Identifier: MIT
// npm run relatorio:precos [-- --json] [-- --mecanismos]
// Price coverage by segment, the products to research first (most referenced without plans) and stale plans.
// --mecanismos measures how prices are modeled and compared (spec precos-revisao-dos-mecanismos), with the ids of each group.
import { fileURLToPath } from 'node:url';
import { createContext } from '../validate/context';
import { IDS_SEM_PRECO, SEGMENTOS_SEM_PRECO, cobertura, planosDesatualizados } from '@lib/catalog/precos/cobertura-precos';
import { medirMecanismos, type Mecanismos } from '@lib/catalog/precos/mecanismos-de-preco';
import { planosPorProduto, SiteIndex, tabelaRows } from '@lib/kit';

const root = fileURLToPath(new URL('../../', import.meta.url));
const ctx = createContext(root);
const planos = planosPorProduto(ctx.contentRoot);
const linhas = cobertura(ctx.source().entities, tabelaRows(ctx.contentRoot), planos);
const velhos = planosDesatualizados(planos, new Date());
const prioridade = linhas.filter((l) => l.estado !== 'com-plano').sort((a, b) => b.referencias - a.referencias || a.id.localeCompare(b.id));

/** Products of each category page: notes that link to it and table rows that name it, as `itensDaCategoria` does on the site. */
function mecanismos(): Mecanismos {
  const entidades = ctx.source().entities;
  const index = new SiteIndex('pt-BR', entidades);
  const porCategoria = new Map<string, string[]>();
  for (const r of tabelaRows(ctx.contentRoot)) for (const c of r.categorias) porCategoria.set(c, [...(porCategoria.get(c) ?? []), r.id]);
  const lista = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
  return medirMecanismos({
    planos,
    ferramentas: entidades.filter((e) => e.tipo === 'ferramenta').map((e) => ({ id: e.id, modeloContratacao: lista(e.data.modeloContratacao) })),
    categorias: entidades
      .filter((e) => e.tipo === 'categoria')
      .map((e) => ({
        id: e.id,
        produtos: [
          ...new Set([
            ...index
              .inbound(e.id)
              .filter((i) => i.page.tipo === 'ferramenta')
              .map((i) => i.page.id),
            ...[String(e.data.nome), ...lista(e.data.aliases)].flatMap((n) => porCategoria.get(n) ?? []),
          ]),
        ],
      })),
  });
}

/** Every number of the measure on its own line, with the ids when the group is a list. */
function mostrar(valor: unknown, nome: string, nivel = 0): void {
  const recuo = '  '.repeat(nivel);
  if (Array.isArray(valor)) {
    console.log(`${recuo}${nome}: ${valor.length}`);
    for (const v of valor) console.log(`${recuo}  ${typeof v === 'string' ? v : `${v.categoria}: ${v.itens.join(', ')}`}`);
  } else if (valor && typeof valor === 'object') {
    console.log(`${recuo}${nome}`);
    for (const [k, v] of Object.entries(valor)) mostrar(v, k, nivel + 1);
  } else console.log(`${recuo}${nome}: ${String(valor)}`);
}

if (process.argv.includes('--mecanismos')) {
  const m = mecanismos();
  if (process.argv.includes('--json')) console.log(JSON.stringify(m, null, 1));
  else for (const [k, v] of Object.entries(m)) mostrar(v, k);
} else if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ linhas, prioridade, desatualizados: velhos }, null, 1));
} else {
  const por = new Map<string, Record<string, number>>();
  for (const l of linhas) {
    const seg = por.get(l.segmento) ?? por.set(l.segmento, { 'com-plano': 0, 'nao-verificado': 0 }).get(l.segmento)!;
    seg[l.estado] = (seg[l.estado] ?? 0) + 1;
  }
  const total = (e: string) => linhas.filter((l) => l.estado === e).length;
  console.log(`Produtos: ${linhas.length} | com plano ${total('com-plano')} | não verificado ${total('nao-verificado')}`);
  console.log(`Fora da contagem: segmentos ${[...SEGMENTOS_SEM_PRECO].join(', ')}; ids ${[...IDS_SEM_PRECO].join(', ')}`);
  console.log('\nPor segmento (com plano / não verificado)');
  for (const [s, c] of [...por].sort((a, b) => a[0].localeCompare(b[0]))) console.log(`  ${s.padEnd(40)} ${c['com-plano']} / ${c['nao-verificado']}`);
  console.log('\nPrioridade: mais referenciados sem plano');
  for (const l of prioridade.slice(0, 40)) console.log(`  ${String(l.referencias).padStart(4)}  ${l.id} (${l.tipo}, ${l.estado})`);
  console.log(`\nPlanos com mais de 180 dias: ${velhos.length}`);
}
