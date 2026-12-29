// SPDX-License-Identifier: MIT
// Glossary terms (spec glossario-de-engenharia, Requirement 9): one note per term, no alias claimed twice, a short definition in each.
import { definicaoDe, indexar, MAXIMO_DA_DEFINICAO } from '@lib/common/glossario';
import { fail, ok, type Check, type Context } from '../types';

export const glossario: Check = {
  name: 'glossario',
  description: 'every note with `glossario: true` has a short definition, and no name or alias belongs to two of them',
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
    return problemas.length ? fail(problemas) : ok(`${aceitos.length} termos`);
  },
};
