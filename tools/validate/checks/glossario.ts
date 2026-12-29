// SPDX-License-Identifier: MIT
// Glossary terms (spec glossario-de-engenharia, Requirement 9): one note per term, no alias claimed twice, a short definition in each.
import { chaveDeBusca, definicaoDe, indexar, MAXIMO_DA_DEFINICAO } from '@lib/common/glossario';
import { fail, ok, type Check, type Context } from '../types';

/** Types that explain a concept. A flow step, an artifact or a skill may share the word of a term without being its definition. */
const CONCEITUAIS = new Set(['tecnica', 'abordagem', 'requisito', 'estrategia', 'padrao']);

/** "SLA (acordo de nível de serviço)" answers for the whole name and for each side of the parentheses. */
const grafias = (nome: string): string[] => [nome, ...nome.split(/[()]/)].map(chaveDeBusca).filter(Boolean);

export const glossario: Check = {
  name: 'glossario',
  description: 'every note with `glossario: true` has a short definition, and no name or alias belongs to two notes',
  run(ctx: Context) {
    const problemas: string[] = [];
    const aceitos: Array<{ id: string; nome: string; aliases: string[] }> = [];
    for (const e of ctx.source().entities) {
      if (e.data.glossario !== true) continue;
      const definicao = definicaoDe(e.data);
      if (!definicao) problemas.push(`${e.id}: termo do glossário sem descricao`);
      else if (definicao.length > MAXIMO_DA_DEFINICAO)
        problemas.push(`${e.id}: descricao com ${definicao.length} caracteres, e o limite é ${MAXIMO_DA_DEFINICAO}`);
      const termo = { id: e.id, nome: String(e.data.nome), aliases: Array.isArray(e.data.aliases) ? e.data.aliases.map(String) : [] };
      try {
        indexar([...aceitos, termo]);
        aceitos.push(termo);
      } catch (erro) {
        problemas.push(erro instanceof Error ? erro.message : String(erro));
      }
    }
    const donos = new Map(aceitos.flatMap((t) => [t.nome, ...t.aliases].map((n) => [chaveDeBusca(n), t.id] as const)));
    for (const e of ctx.source().entities) {
      if (e.data.glossario === true || !CONCEITUAIS.has(e.tipo)) continue;
      const dono = grafias(String(e.data.nome ?? '')).flatMap((g) => donos.get(g) ?? [])[0];
      if (dono) problemas.push(`${dono}: a nota ${e.id} já explica esse termo; marque ela com glossario: true em vez de criar outra`);
    }
    return problemas.length ? fail(problemas) : ok(`${aceitos.length} termos`);
  },
};
