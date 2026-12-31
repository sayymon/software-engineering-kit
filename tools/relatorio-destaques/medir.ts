// SPDX-License-Identifier: MIT
// Counts the highlights by target, level, owner and state, and orders the categories by how much the flows use them.
import type { DonoDeDestaques } from '../validate/checks/destaques';
import { NIVEIS_DE_DESTAQUE } from '@lib/catalog/schema/destaques';
import { NAO_VERIFICADO } from '@lib/common/verificacao';

export interface Conta {
  total: number;
  semCriterio: number;
}
export interface CategoriaMedida extends Conta {
  id: string;
  /** Tasks and subtasks of the flows that use the category. */
  usos: number;
  /** Levels that have highlights today and would be empty with only the ones that have a criterion. */
  faixasVazias: string[];
}
export interface MedicaoDeDestaques extends Conta {
  porAlvo: Record<string, Conta>;
  porNivel: Record<string, Conta>;
  porDono: Record<string, Conta>;
  categorias: CategoriaMedida[];
}

const somar = (contas: Record<string, Conta>, chave: string, pendente: boolean): void => {
  contas[chave] ??= { total: 0, semCriterio: 0 };
  contas[chave].total++;
  if (pendente) contas[chave].semCriterio++;
};

export function medirDestaques(donos: readonly DonoDeDestaques[], usos: ReadonlyMap<string, number>): MedicaoDeDestaques {
  const m: MedicaoDeDestaques = { total: 0, semCriterio: 0, porAlvo: {}, porNivel: {}, porDono: {}, categorias: [] };
  const porCategoria = new Map<string, Record<string, Conta>>();
  for (const { tipo, lista } of donos)
    for (const d of lista) {
      const pendente = d.criterio === NAO_VERIFICADO;
      m.total++;
      if (pendente) m.semCriterio++;
      somar(m.porAlvo, d.categoria ? 'categoria' : 'caso de uso', pendente);
      somar(m.porNivel, d.nivel, pendente);
      somar(m.porDono, tipo, pendente);
      if (!d.categoria) continue;
      const faixas = porCategoria.get(d.categoria) ?? {};
      somar(faixas, d.nivel, pendente);
      porCategoria.set(d.categoria, faixas);
    }
  m.categorias = [...porCategoria]
    .map(([id, faixas]) => ({
      id,
      usos: usos.get(id) ?? 0,
      total: Object.values(faixas).reduce((a, c) => a + c.total, 0),
      semCriterio: Object.values(faixas).reduce((a, c) => a + c.semCriterio, 0),
      faixasVazias: NIVEIS_DE_DESTAQUE.filter((n) => faixas[n] && faixas[n].semCriterio === faixas[n].total),
    }))
    .sort((a, b) => b.usos - a.usos || b.total - a.total || a.id.localeCompare(b.id));
  return m;
}

interface Passo {
  categorias_ferramenta?: string[];
  subtarefas?: Passo[];
}
/** How many tasks and subtasks cite each category of the catalog, through the tool categories of the guide. */
export function usosPorCategoria(guia: { decisoes: Passo[]; categorias_ferramenta?: Array<{ id: string; categoria_catalogo?: string }> }): Map<string, number> {
  const doCatalogo = new Map((guia.categorias_ferramenta ?? []).map((c) => [c.id, c.categoria_catalogo]));
  const usos = new Map<string, number>();
  for (const passo of guia.decisoes.flatMap((n) => [n, ...(n.subtarefas ?? [])]))
    for (const id of new Set((passo.categorias_ferramenta ?? []).map((c) => doCatalogo.get(c)))) if (id) usos.set(id, (usos.get(id) ?? 0) + 1);
  return usos;
}
