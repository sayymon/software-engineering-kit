// SPDX-License-Identifier: MIT
// Roles of a catalog item, derived from the steps that cite its categories and never declared on the note (spec
// experiencia-por-papel, Requirement 6). The step is the reason, so the site can say why a tool is "used by" a role.
// Pure and structural: it runs at build time and in the browser, and does not import the flows context.

export interface CitacaoDePasso {
  demanda: string;
  passo: string;
  rotulo: string;
  papeis: readonly string[];
  categorias: ReadonlyArray<{ id: string; catalogo?: string }>;
}

/** A step that cites a catalog category, with every role that does or approves the part that cites it. */
export interface PassoQueCita {
  demanda: string;
  passo: string;
  rotulo: string;
  papeis: string[];
}

/** Catalog category -> steps that cite it, in guide order. A step cited through several subtasks appears once. */
export function passosPorCategoria(citacoes: readonly CitacaoDePasso[]): Map<string, PassoQueCita[]> {
  const mapa = new Map<string, Map<string, PassoQueCita>>();
  for (const { demanda, passo, rotulo, papeis, categorias } of citacoes)
    for (const { catalogo } of categorias) {
      if (!catalogo) continue;
      const passos = mapa.get(catalogo) ?? new Map<string, PassoQueCita>();
      const atual = passos.get(passo) ?? { demanda, passo, rotulo, papeis: [] };
      atual.papeis = [...new Set([...atual.papeis, ...papeis])];
      passos.set(passo, atual);
      mapa.set(catalogo, passos);
    }
  return new Map([...mapa].map(([categoria, passos]) => [categoria, [...passos.values()]]));
}

/**
 * Role -> steps through which it reaches an item with these categories, one entry per step and with the category that links them.
 * The role with more steps comes first.
 */
export function papeisDasCategorias<P extends { passo: string; papeis: readonly string[] }>(
  categorias: readonly string[],
  passosDa: (categoria: string) => readonly P[] | undefined,
): Array<{ papel: string; passos: Array<P & { categoria: string }> }> {
  const porPapel = new Map<string, Map<string, P & { categoria: string }>>();
  for (const categoria of new Set(categorias))
    for (const p of passosDa(categoria) ?? [])
      for (const papel of p.papeis) {
        const passos = porPapel.get(papel) ?? new Map<string, P & { categoria: string }>();
        if (!passos.has(p.passo)) passos.set(p.passo, { ...p, categoria });
        porPapel.set(papel, passos);
      }
  return [...porPapel]
    .map(([papel, passos]) => ({ papel, passos: [...passos.values()] }))
    .sort((a, b) => b.passos.length - a.passos.length || (a.papel < b.papel ? -1 : 1));
}
