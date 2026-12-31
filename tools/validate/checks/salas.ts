// SPDX-License-Identifier: MIT
import { problemasDoMapa, SALAS } from '@lib/experience/datacenter/salas';
import { fail, na, ok, type Check } from '../types';

export const salas: Check = {
  name: 'salas',
  description: 'every group of categories has a room in the data center, and every exception points to a category that exists (spec catalogo-data-center-3d)',
  run(ctx) {
    const categorias = ctx
      .source()
      .entities.filter((e) => e.tipo === 'categoria')
      .map((e) => ({ id: e.id, grupo: String(e.data.grupo ?? '') }));
    if (!categorias.length) return na('no categories');
    const problemas = problemasDoMapa(categorias);
    return problemas.length ? fail(problemas) : ok(`${categorias.length} categories in ${SALAS.length} rooms`);
  },
};
