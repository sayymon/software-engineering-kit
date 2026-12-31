// SPDX-License-Identifier: MIT
// Reads the review batches (content/data/editorial/lotes). The last batch that lists an item holds.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import type { LoteEditorial } from '../schema/editorial';

export type RevisaoEditorial = LoteEditorial['itens'][number] & { data: string; lote: number };

export function arquivosDeLotes(contentRoot: string): Array<{ arquivo: string; conteudo: unknown }> {
  const dir = join(contentRoot, 'data', 'editorial', 'lotes');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .sort()
    .map((f) => ({ arquivo: `content/data/editorial/lotes/${f}`, conteudo: parse(readFileSync(join(dir, f), 'utf8')) }));
}

export function revisoesPorItem(lotes: readonly LoteEditorial[]): Map<string, RevisaoEditorial> {
  const mapa = new Map<string, RevisaoEditorial>();
  for (const l of [...lotes].sort((a, b) => a.lote - b.lote)) for (const i of l.itens) mapa.set(i.id, { ...i, data: l.data, lote: l.lote });
  return mapa;
}
