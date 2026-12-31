// SPDX-License-Identifier: MIT
// Reads content/data/medicoes: the measured latency of each model.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { type Medicao, MedicoesDoModelo } from './schema/medicoes';

/** File names inside `content/data/medicoes`. */
export function arquivosDeMedicoes(contentRoot: string): string[] {
  const dir = join(contentRoot, 'data', 'medicoes');
  return existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.yaml'))
        .sort()
    : [];
}

export const lerMedicao = (contentRoot: string, arquivo: string): unknown => parse(readFileSync(join(contentRoot, 'data', 'medicoes', arquivo), 'utf8'));

export function medicoesPorModelo(contentRoot: string): Map<string, Medicao[]> {
  return new Map(
    arquivosDeMedicoes(contentRoot).map((f) => {
      const m = MedicoesDoModelo.parse(lerMedicao(contentRoot, f));
      return [m.modelo, m.medicoes];
    }),
  );
}
