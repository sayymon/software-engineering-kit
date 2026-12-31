// SPDX-License-Identifier: MIT
// Reference direction (spec revisao-editorial-agnostica, R1): abstract notes and guides must not point to concrete ones.
// Error mode since the end of the migration (task 11): an abstract note or guide that links to a concrete one fails.
// Plain-text names are not checked here; they stay in the report: `npm run relatorio:nivel`.
import type { LoadedEntity } from '@lib/kit';
import { parseWikilinks } from '@lib/common/wikilinks';
import { fail, ok, type Check } from '../types';

export const TIPOS_ABSTRATOS: ReadonlySet<string> = new Set([
  'padrao',
  'antipadrao',
  'abordagem',
  'estrategia',
  'algoritmo',
  'estrutura-de-dados',
  'tecnica',
  'requisito',
  'categoria',
  'caso-de-uso',
  'artefato',
  'tipo-de-artefato',
  'cargo',
  'ia_no_papel',
  'etapa_de_selecao',
]);
const TIPOS_CONCRETOS: ReadonlySet<string> = new Set(['ferramenta', 'modelo', 'skill', 'empresa', 'stack', 'fonte-guia']);
/** Guides may name categories and companies, but not tools or model versions. */
const VETADOS_EM_GUIA: ReadonlySet<string> = new Set(['ferramenta', 'modelo']);
/** Guides whose subject requires products and versions. */
export const GUIAS_ISENTOS: ReadonlySet<string> = new Set(['auditar_cves_dependencias']);

export type Violacao = { origem: string; tipo: string; alvo: string; onde: 'campo' | 'corpo' };

function textos(valor: unknown, out: string[] = []): string[] {
  if (typeof valor === 'string') out.push(valor);
  else if (Array.isArray(valor)) for (const v of valor) textos(v, out);
  else if (valor && typeof valor === 'object') for (const v of Object.values(valor)) textos(v, out);
  return out;
}

export function violacoesDeNivel(entidades: LoadedEntity[]): Violacao[] {
  const tipoDe = new Map(entidades.map((e) => [e.id, e.tipo as string]));
  const out: Violacao[] = [];
  for (const e of entidades) {
    const guia = e.tipo === 'guia-pratico';
    if (guia ? GUIAS_ISENTOS.has(e.id) : !TIPOS_ABSTRATOS.has(e.tipo)) continue;
    const vetados = guia ? VETADOS_EM_GUIA : TIPOS_CONCRETOS;
    const { fontes: _fontes, ...campos } = e.data;
    const partes: Array<[Violacao['onde'], string]> = [...textos(campos).map((t): ['campo', string] => ['campo', t]), ['corpo', e.body ?? '']];
    const vistos = new Set<string>();
    for (const [onde, texto] of partes) {
      const alvos = parseWikilinks(texto)
        .map((l) => l.id)
        .filter((id) => vetados.has(tipoDe.get(id) ?? ''));
      // `tabela:` rows are tools without a note.
      if (onde === 'campo' && /^tabela:\S+$/.test(texto)) alvos.push(texto);
      for (const alvo of alvos) {
        if (vistos.has(`${onde} ${alvo}`)) continue;
        vistos.add(`${onde} ${alvo}`);
        out.push({ origem: e.id, tipo: e.tipo, alvo, onde });
      }
    }
  }
  return out;
}

export const nivel: Check = {
  name: 'nivel',
  description: 'abstract notes and guides do not point to concrete notes',
  run(ctx) {
    const v = violacoesDeNivel(ctx.source().entities);
    if (v.length === 0) return ok('nenhuma referência');
    return fail(
      v.map((x) => `${x.origem} (${x.tipo}, ${x.onde}) aponta para ${x.alvo}: declare a relação na nota concreta`),
      'npm run relatorio:nivel',
    );
  },
};
