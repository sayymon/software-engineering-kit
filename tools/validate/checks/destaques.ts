// SPDX-License-Identifier: MIT
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';
import type { Destaque } from '@lib/catalog/schema/destaques';
import { Criterios } from '@lib/catalog/schema/recomendacao';
import { NAO_VERIFICADO } from '@lib/common/verificacao';
import { tabelaRows } from '@lib/kit';
import { fail, na, ok, type Check, type Context } from '../types';

export interface DonoDeDestaques {
  onde: string;
  tipo: 'ferramenta' | 'modelo' | 'linha de tabela';
  lista: Destaque[];
}

/** Every tool, model and table row that declares a highlight. */
export function donosDeDestaques(ctx: Context): DonoDeDestaques[] {
  const donos: DonoDeDestaques[] = [];
  for (const e of ctx.source().entities)
    if ((e.tipo === 'ferramenta' || e.tipo === 'modelo') && Array.isArray(e.data.destaques))
      donos.push({ onde: relative(ctx.root, e.file), tipo: e.tipo, lista: e.data.destaques as Destaque[] });
  for (const r of tabelaRows(ctx.contentRoot))
    if (r.destaques?.length) donos.push({ onde: `content/data/tabela row ${r.id}`, tipo: 'linha de tabela', lista: r.destaques });
  return donos;
}

/** Problems of the catalog of criteria: shape, repeated id and unknown role. */
function problemasDosCriterios(ctx: Context): string[] {
  const arquivo = join(ctx.contentRoot, 'data/recomendacao/criterios.yaml');
  if (!existsSync(arquivo)) return [];
  const lido = Criterios.safeParse(parse(readFileSync(arquivo, 'utf8')));
  if (!lido.success) return lido.error.issues.map((i) => `criterios.yaml ${i.path.join('.')}: ${i.message}`);
  const papeis = new Set(
    ctx
      .source()
      .entities.filter((e) => e.tipo === 'papel')
      .map((e) => e.id),
  );
  const vistos = new Set<string>();
  return lido.data.criterios.flatMap((c) => {
    const problemas = [
      ...(vistos.has(c.id) ? [`criterios.yaml: critério repetido (${c.id})`] : []),
      ...(papeis.has(c.papel_padrao) ? [] : [`criterios.yaml: ${c.id} cita o papel "${c.papel_padrao}", que não existe`]),
    ];
    vistos.add(c.id);
    return problemas;
  });
}

export const destaques: Check = {
  name: 'destaques',
  description:
    'highlights declared by tools, models and table rows point to an existing category or use case, are not repeated, and list the ones whose criterion is still "não verificado" (DT-13, warning only)',
  run(ctx) {
    const { entities } = ctx.source();
    const tipoDe = new Map(entities.map((e) => [e.id, e.tipo as string]));
    const variacoesDe = new Map(
      entities
        .filter((e) => e.tipo === 'caso-de-uso')
        .map((e) => [e.id, new Set(((e.data.variacoes as Array<{ id: string }> | undefined) ?? []).map((v) => v.id))]),
    );
    const donos = donosDeDestaques(ctx);
    const problems = problemasDosCriterios(ctx);
    if (donos.length === 0) return problems.length ? fail(problems) : na('no highlights declared yet');
    let total = 0;
    let pendentes = 0;
    for (const { onde, lista } of donos) {
      const vistos = new Set<string>();
      for (const d of lista) {
        total++;
        if (d.criterio === NAO_VERIFICADO) pendentes++;
        const alvo = d.categoria ?? d.casoDeUso ?? '';
        const esperado = d.categoria ? 'categoria' : 'caso-de-uso';
        if (tipoDe.get(alvo) !== esperado)
          problems.push(`${onde}: destaque aponta "${alvo}", que não é ${esperado === 'categoria' ? 'uma categoria' : 'um caso de uso'}`);
        if (d.variacao && !variacoesDe.get(alvo)?.has(d.variacao)) problems.push(`${onde}: o caso de uso "${alvo}" não tem a variação "${d.variacao}"`);
        const chave = `${alvo}|${d.variacao ?? ''}|${d.nivel}`;
        if (vistos.has(chave)) problems.push(`${onde}: destaque repetido (${alvo}, ${d.nivel})`);
        vistos.add(chave);
      }
    }
    return problems.length ? fail(problems) : ok(`aviso: ${total} destaque(s), ${pendentes} com critério "${NAO_VERIFICADO}" (DT-13)`);
  },
};
