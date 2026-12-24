// SPDX-License-Identifier: MIT
// What each step of the demands cites (tool categories) and which roles do or approve it (spec
// experiencia-por-papel, Requirement 6). Read straight from the merged guide document, so the catalog and the flow report share
// one source without building the payload of every flow. Pure: it never changes the document.
type Item = Record<string, unknown>;

export interface CitacaoDoGuia {
  demanda: string;
  /** Node id (a subtask is reported under the node that owns it, because the flow page links to the node). */
  passo: string;
  rotulo: string;
  /** Guide ids of the roles that do (R) or approve (A) the part that cites. */
  papeis: string[];
  /** Flow category ids, with the catalog category each one points to. */
  categorias: Array<{ id: string; catalogo?: string }>;
}

const itens = (v: unknown): Item[] => (Array.isArray(v) ? v.filter((x): x is Item => typeof x === 'object' && x !== null) : []);
const textos = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const texto = (v: unknown): string | undefined => (typeof v === 'string' && v ? v : undefined);
const unicos = (xs: ReadonlyArray<string | undefined>): string[] => [...new Set(xs.filter((x): x is string => !!x))];

/** R (papel and apoio) and A (aprova), the same reading as the flow API. */
const quemFazOuAprova = (item: Item): string[] => unicos([texto(item.papel), ...textos(item.apoio), texto(item.aprova)]);

/** Every part (node or subtask) that cites something, in guide order. The library of shared lanes is not a demand and is left out. */
export function citacoesDoGuia(doc: Item): CitacaoDoGuia[] {
  const bibliotecas = new Set(itens(doc.demandas).flatMap((d) => (d.biblioteca === true ? [String(d.id)] : [])));
  const demandaDaRaia = new Map(
    itens(doc.raias).flatMap((r) => (texto(r.demanda) && !bibliotecas.has(String(r.demanda)) ? [[String(r.id), String(r.demanda)] as const] : [])),
  );
  const catalogoDa = new Map(itens(doc.categorias_ferramenta).map((c) => [String(c.id), texto(c.categoria_catalogo)]));
  const saida: CitacaoDoGuia[] = [];
  for (const no of itens(doc.decisoes)) {
    const demanda = demandaDaRaia.get(String(no.raia));
    if (!demanda) continue;
    const subtarefas = itens(no.subtarefas);
    // What the node cites belongs to whoever takes part in it, also through a subtask; what a subtask cites, only to its own roles.
    const partes = [
      { item: no, papeis: unicos([no, ...subtarefas].flatMap(quemFazOuAprova)) },
      ...subtarefas.map((s) => ({ item: s, papeis: quemFazOuAprova(s) })),
    ];
    for (const { item, papeis } of partes) {
      const categorias = unicos(textos(item.categorias_ferramenta)).map((id) => {
        const catalogo = catalogoDa.get(id);
        return catalogo ? { id, catalogo } : { id };
      });
      if (papeis.length && categorias.length) saida.push({ demanda, passo: String(no.id), rotulo: texto(no.rotulo) ?? String(no.id), papeis, categorias });
    }
  }
  return saida;
}
