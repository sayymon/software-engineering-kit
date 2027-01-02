// SPDX-License-Identifier: MIT
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SiteIndex, readData } from '@lib/kit';
import { SOURCE_LOCALE } from '@lib/kit';
import { ARQUIVO_DE_TEMAS, distribuirPorTema, itemDeTema } from '@lib/catalog/temas';
import { TemasDeFundamentos } from '@lib/catalog/schema/temas';
import { fail, na, ok, type Check } from '../types';

/** Spec temas-de-fundamentos, Requirement 3.3. */
export const temas: Check = {
  name: 'temas',
  description: 'content/data/temas-fundamentos.json: every page of Fundamentos in exactly one group of one theme, and no empty group',
  run(ctx) {
    if (!existsSync(join(ctx.contentRoot, 'data', ARQUIVO_DE_TEMAS))) return na('no themes yet');
    const lido = TemasDeFundamentos.safeParse(readData(ctx.contentRoot, ARQUIVO_DE_TEMAS));
    if (!lido.success) return fail(lido.error.issues.map((i) => `content/data/${ARQUIVO_DE_TEMAS} ${i.path.join('.')}: ${i.message}`));
    const paginas = new SiteIndex(SOURCE_LOCALE, ctx.source().entities).ofLayer('fundamentals');
    const itens = paginas.flatMap((p) => itemDeTema(p.id, p.route, p.entity.data) ?? []);
    const { problemas } = distribuirPorTema(lido.data, itens);
    return problemas.length ? fail(problemas) : ok(`${itens.length} pages of Fundamentos in ${lido.data.temas.length} themes`);
  },
};
