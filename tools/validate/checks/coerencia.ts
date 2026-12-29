// SPDX-License-Identifier: MIT
import { relative } from 'node:path';
import { parseWikilinks } from '@lib/common/wikilinks';
import { fail, na, ok, type Check } from '../types';

type Lista = string[] | undefined;
const alvo = (v: string): string => parseWikilinks(v)[0]?.id ?? v;

/** Spec lacunas-por-papel, area of AI, IA7: a list never repeats a link, and a model only declares a use case it can serve. */
export const coerencia: Check = {
  name: 'coerencia',
  description: 'no repeated link in a list, and every model has the modalities its use cases require',
  run(ctx) {
    const notas = ctx.source().entities.filter((e) => !e.derived);
    if (notas.length === 0) return na('no content yet');
    const problems: string[] = [];
    const exigidas = new Map<string, { entrada?: Lista; saida?: Lista }>();
    for (const e of notas) {
      const onde = relative(ctx.root, e.file);
      if (e.tipo === 'caso-de-uso' && e.data.modalidadesExigidas) exigidas.set(e.id, e.data.modalidadesExigidas as { entrada?: Lista; saida?: Lista });
      for (const [campo, valor] of Object.entries(e.data)) {
        if (!Array.isArray(valor)) continue;
        const ids = valor.filter((v): v is string => typeof v === 'string' && v.startsWith('[[')).map(alvo);
        for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) problems.push(`${onde}: ${campo} repeats ${id}`);
      }
    }
    for (const e of notas) {
      if (e.tipo !== 'modelo') continue;
      const destaques = ((e.data.destaques as Array<{ casoDeUso?: string }> | undefined) ?? []).map((d) => d.casoDeUso ?? '');
      for (const caso of new Set([...((e.data.casosDeUso as Lista) ?? []), ...destaques].map(alvo))) {
        const pede = exigidas.get(caso);
        if (!pede) continue;
        const falta = [
          ...(pede.entrada ?? []).filter((m) => !(e.data.modalidadesEntrada as Lista)?.includes(m)).map((m) => `${m} (entrada)`),
          ...(pede.saida ?? []).filter((m) => !(e.data.modalidadesSaida as Lista)?.includes(m)).map((m) => `${m} (saida)`),
        ];
        if (falta.length) problems.push(`${relative(ctx.root, e.file)}: declares ${caso} without ${falta.join(', ')}`);
      }
    }
    return problems.length ? fail(problems) : ok(`${notas.length} notes, ${exigidas.size} use case(s) with required modalities`);
  },
};
