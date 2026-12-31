// SPDX-License-Identifier: MIT
import type { TabelaRow } from '@lib/catalog/schema/tabela';
import { PORTES_DO_CATALOGO } from '@lib/catalog/schema/porte';
import { urlNormalizada } from '../validate/checks/duplicates';

export interface NotaDeFerramenta {
  id: string;
  porte: string[];
  texto: string;
}

export interface MedidaDoCatalogo {
  notas: number;
  linhas: number;
  /** Notes and rows that declare every company size, so the field separates nothing. */
  todosOsPortes: { notas: number; linhas: number };
  naoUtilizar: { comSecao: number; textosDistintos: number; repetidas: Array<{ linha: string; vezes: number }> };
  /** Pairs of table rows with the same page. */
  mesmaUrl: Array<[string, string]>;
  /** Products of the GitHub repositories segment. */
  repositorios: number;
}

/** Lines of the "Quando NÃO utilizar" section of a tool note, or null when the note does not have it. */
export function linhasDeNaoUtilizar(texto: string): string[] | null {
  const linhas = texto.split(/\r?\n/);
  const inicio = linhas.findIndex((l) => /^#{2,4} Quando NÃO utilizar/i.test(l));
  if (inicio < 0) return null;
  const fim = linhas.findIndex((l, i) => i > inicio && /^#{1,6} /.test(l));
  return linhas
    .slice(inicio + 1, fim < 0 ? undefined : fim)
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).trim());
}

const todos = (porte: string[]) => PORTES_DO_CATALOGO.every((p) => porte.includes(p));

/** Baseline of the tool catalog (spec lacunas-por-papel, area devops, D1). */
export function medirCatalogo(
  notas: NotaDeFerramenta[],
  linhas: TabelaRow[],
  segmentoDe: (id: string) => string | undefined,
  minimoDeRepeticao = 5,
): MedidaDoCatalogo {
  const secoes = notas.flatMap((n) => {
    const s = linhasDeNaoUtilizar(n.texto);
    return s ? [s] : [];
  });
  const vezes = new Map<string, number>();
  for (const l of secoes.flat()) vezes.set(l, (vezes.get(l) ?? 0) + 1);
  const primeira = new Map<string, string>();
  const mesmaUrl: Array<[string, string]> = [];
  for (const r of linhas) {
    if (!r.url) continue;
    const chave = urlNormalizada(r.url);
    const outra = primeira.get(chave);
    if (outra) mesmaUrl.push([outra, r.id]);
    else primeira.set(chave, r.id);
  }
  return {
    notas: notas.length,
    linhas: linhas.length,
    todosOsPortes: { notas: notas.filter((n) => todos(n.porte)).length, linhas: linhas.filter((r) => todos(r.porte)).length },
    naoUtilizar: {
      comSecao: secoes.length,
      textosDistintos: new Set(secoes.map((s) => s.join('\n'))).size,
      repetidas: [...vezes]
        .filter(([, n]) => n >= minimoDeRepeticao)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([linha, n]) => ({ linha, vezes: n })),
    },
    mesmaUrl,
    repositorios: [...notas, ...linhas].filter((x) => segmentoDe(x.id) === 'repositorios-github').length,
  };
}
