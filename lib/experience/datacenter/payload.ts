// SPDX-License-Identifier: MIT
// Racks and items of each room, built once per locale at build time. The page has the rooms and racks in HTML; the items come in
// one file per room (`api/datacenter/<sala>.json`), downloaded when the person enters it.
import { z } from 'zod';
import { chaveDoTipo, ESTANTE_DO_TIPO, POR_RACK, RACK_DO_TIPO, SALAS, salaDaCategoria, type SalaId } from './salas';

export const VERSAO = 1 as const;

const ItemSchema = z.object({
  id: z.string().min(1),
  tipo: z.string().min(1),
  nome: z.string().min(1),
  /** Note of the kit (site path), or the official site of a product without a note. Absent when there is neither. */
  url: z.string().optional(),
  /** `true` on products of the price tables, which have no note yet: `url` is external. */
  semNota: z.literal(true).optional(),
  resumo: z.string().optional(),
  /** Only when the text is not in the language of the page: a note without translation, or a row of the tables. */
  idioma: z.literal('pt-BR').optional(),
});
export type ItemDaSala = z.infer<typeof ItemSchema>;

const RackSchema = z.object({ id: z.string().min(1), chave: z.string().min(1), itens: z.array(z.string()).min(1).max(POR_RACK) });

export const SalaSchema = z
  .object({
    versao: z.literal(VERSAO),
    locale: z.enum(['pt-BR', 'en']),
    sala: z.enum(SALAS),
    /** Ids of `itens`, in the order of the rack. An item of two categories of the room is in two racks and once in `itens`. */
    racks: z.array(RackSchema),
    itens: z.array(ItemSchema),
  })
  .superRefine((s, ctx) => {
    const ids = new Set(s.itens.map((i) => i.id));
    if (ids.size !== s.itens.length) ctx.addIssue({ code: 'custom', path: ['itens'], message: 'id de item repetido' });
    s.racks.forEach((r, i) => {
      if (r.itens.some((id) => !ids.has(id))) ctx.addIssue({ code: 'custom', path: ['racks', i], message: `item sem dados no rack ${r.id}` });
    });
  });
export type SalaApi = z.infer<typeof SalaSchema>;

export interface CategoriaDeEntrada {
  id: string;
  nome: string;
  descricao: string;
  /** Group in the language of the page. */
  grupo: string;
  /** Group in pt-BR: the map of rooms uses it. */
  grupoPt: string;
  /** Only when the category has no translation. */
  idioma?: 'pt-BR';
}
export interface ItemDeEntrada extends ItemDaSala {
  categorias: readonly string[];
}
export interface EntradaDoDatacenter {
  locale: 'pt-BR' | 'en';
  categorias: readonly CategoriaDeEntrada[];
  itens: readonly ItemDeEntrada[];
  /** Name of the shelf of a tipo, and of the wing these shelves are in. */
  nomeDoTipo: (tipo: string) => string;
  alaDosTipos: string;
}

export interface Rack {
  /** Address of the rack: the key, plus `-<n>` when the category takes more than one. */
  id: string;
  chave: string;
  /** Category or tipo behind the rack. */
  de: { categoria: string } | { tipo: string };
  nome: string;
  /** First letters of the items ("A a F"), only when the category takes more than one rack. */
  faixa?: [string, string];
  descricao: string;
  ala: string;
  idioma?: 'pt-BR';
  itens: ItemDaSala[];
}
export interface Sala {
  id: SalaId;
  racks: Rack[];
  /** Different items: one in two racks counts once. */
  total: number;
}

/** Rooms in the order of the reception, with racks by wing and name, and items by name. No order by popularity. */
export function montarSalas(e: EntradaDoDatacenter): Sala[] {
  const comparar = new Intl.Collator(e.locale).compare;
  const porNome = <T extends { nome: string; id: string }>(a: T, b: T) => comparar(a.nome, b.nome) || a.id.localeCompare(b.id);
  const salas = new Map<SalaId, Rack[]>(SALAS.map((s) => [s, []]));
  const guardar = (sala: SalaId, r: Omit<Rack, 'id' | 'itens' | 'faixa'>, itens: ItemDeEntrada[]) => {
    if (!itens.length) return;
    const lista = [...itens].sort(porNome).map(({ categorias: _, ...i }): ItemDaSala => i);
    const racks = Math.ceil(lista.length / POR_RACK);
    const cada = Math.ceil(lista.length / racks);
    for (let n = 0; n < racks; n++) {
      const parte = lista.slice(n * cada, (n + 1) * cada);
      const letra = (i: ItemDaSala) => [...i.nome][0]!.toLocaleUpperCase(e.locale);
      salas
        .get(sala)!
        .push(
          racks === 1
            ? { ...r, id: r.chave, itens: parte }
            : { ...r, id: `${r.chave}-${n + 1}`, faixa: [letra(parte[0]!), letra(parte.at(-1)!)], itens: parte },
        );
    }
  };

  const nosRacks = e.itens.filter((i) => Object.hasOwn(RACK_DO_TIPO, i.tipo));
  const conhecidas = new Set(e.categorias.map((c) => c.id));
  for (const c of e.categorias) {
    const sala = salaDaCategoria(c.id, c.grupoPt);
    if (!sala) throw new Error(`data center: o grupo "${c.grupoPt}" da categoria ${c.id} não tem sala`);
    const r = { chave: c.id, de: { categoria: c.id }, nome: c.nome, descricao: c.descricao, ala: c.grupo, ...(c.idioma ? { idioma: c.idioma } : {}) };
    guardar(
      sala,
      r,
      nosRacks.filter((i) => i.categorias.includes(c.id)),
    );
  }
  const estante = (tipo: string, sala: SalaId, itens: ItemDeEntrada[]) =>
    guardar(sala, { chave: chaveDoTipo(tipo), de: { tipo }, nome: e.nomeDoTipo(tipo), descricao: '', ala: e.alaDosTipos }, itens);
  for (const [tipo, sala] of Object.entries(ESTANTE_DO_TIPO))
    estante(
      tipo,
      sala,
      e.itens.filter((i) => i.tipo === tipo),
    );
  for (const [tipo, sala] of Object.entries(RACK_DO_TIPO))
    estante(
      tipo,
      sala,
      nosRacks.filter((i) => i.tipo === tipo && !i.categorias.some((c) => conhecidas.has(c))),
    );

  return [...salas].map(([id, racks]) => ({
    id,
    // The sort is stable, so the racks of one category keep their number.
    racks: racks.sort((a, b) => comparar(a.ala, b.ala) || comparar(a.nome, b.nome) || a.chave.localeCompare(b.chave)),
    total: new Set(racks.flatMap((r) => r.itens.map((i) => i.id))).size,
  }));
}

export function apiDaSala(sala: Sala, locale: 'pt-BR' | 'en'): SalaApi {
  return {
    versao: VERSAO,
    locale,
    sala: sala.id,
    racks: sala.racks.map((r) => ({ id: r.id, chave: r.chave, itens: r.itens.map((i) => i.id) })),
    itens: [...new Map(sala.racks.flatMap((r) => r.itens.map((i) => [i.id, i] as const))).values()],
  };
}
