// SPDX-License-Identifier: MIT
// Places every note of the Fundamentos layer in one group of one theme (spec temas-de-fundamentos). Pure: used by the site and by validate.
import type { GrupoDeTema, SeletorDeTema, TemaDeFundamentos, TemasDeFundamentos } from './schema/temas';

export const ARQUIVO_DE_TEMAS = 'temas-fundamentos.json';
/** References are sources, not fundamentals: they stay out of the themes. */
export const PASTA_SEM_TEMA = 'fontes';

/** What the placement reads from a note. */
export interface ItemDeTema {
  id: string;
  /** Folder below `fundamentals/`. */
  pasta: string;
  data: Record<string, unknown>;
}
export interface LugarNoTema {
  tema: TemaDeFundamentos;
  grupo: GrupoDeTema;
}
export interface Distribuicao {
  lugarDe: Map<string, LugarNoTema>;
  problemas: string[];
}

const CAMPOS = ['subfamilia', 'familia', 'area'] as const;

function combina(s: SeletorDeTema, item: ItemDeTema): boolean {
  if (s.pasta !== item.pasta) return false;
  if (CAMPOS.some((c) => s[c] !== undefined && item.data[c] !== s[c])) return false;
  return s.tag === undefined || (Array.isArray(item.data.tags) && item.data.tags.includes(s.tag));
}

export function distribuirPorTema({ temas }: TemasDeFundamentos, itens: ItemDeTema[]): Distribuicao {
  const problemas: string[] = [];
  const lugares = temas.flatMap((tema) => tema.grupos.map((grupo) => ({ tema, grupo })));
  const nome = ({ tema, grupo }: LugarNoTema) => `${tema.id}/${grupo.id}`;
  const conhecidos = new Set(itens.map((i) => i.id));
  const porId = new Map<string, LugarNoTema>();
  const vistos = new Set<string>();
  for (const lugar of lugares) {
    if (vistos.has(nome(lugar))) problemas.push(`${nome(lugar)}: repeated theme or group`);
    vistos.add(nome(lugar));
    for (const id of lugar.grupo.ids ?? []) {
      const outro = porId.get(id);
      if (!conhecidos.has(id)) problemas.push(`${nome(lugar)}: ${id} is not a page of Fundamentos`);
      if (outro) problemas.push(`${id}: listed in ${nome(outro)} and in ${nome(lugar)}`);
      else porId.set(id, lugar);
    }
  }
  const lugarDe = new Map<string, LugarNoTema>();
  for (const item of itens) {
    const achados = porId.has(item.id) ? [porId.get(item.id) as LugarNoTema] : lugares.filter((l) => l.grupo.seletores?.some((s) => combina(s, item)));
    if (achados.length === 0) problemas.push(`${item.id} (${item.pasta}): no theme, add it to content/data/${ARQUIVO_DE_TEMAS}`);
    if (achados.length > 1) problemas.push(`${item.id}: in more than one group (${achados.map(nome).join(', ')})`);
    if (achados[0]) lugarDe.set(item.id, achados[0]);
  }
  const usados = new Set([...lugarDe.values()].map(nome));
  for (const lugar of lugares) if (!usados.has(nome(lugar))) problemas.push(`${nome(lugar)}: empty group`);
  for (const tema of temas)
    for (const id of tema.comece) if (lugarDe.get(id)?.tema.id !== tema.id) problemas.push(`${tema.id}: starts with ${id}, which is not in the theme`);
  return { lugarDe, problemas };
}

/** The item of a page route such as `fundamentals/patterns/cqrs`; undefined for what has no theme. */
export function itemDeTema(id: string, rota: string, data: Record<string, unknown>): ItemDeTema | undefined {
  const partes = rota.split('/');
  if (partes[0] !== 'fundamentals' || partes.length < 3 || partes[1] === PASTA_SEM_TEMA) return undefined;
  return { id, pasta: partes.slice(1, -1).join('/'), data };
}
