// SPDX-License-Identifier: MIT
// Terms of the glossary (spec glossario-de-engenharia): the notes with `glossario: true`. No Zod and no `node:*`, so the browser uses it too.
import { normalizarTexto } from '../texto';

export type Termo = { id: string; nome: string; aliases: string[]; descricao: string; url: string };

/** Longest `descricao` of a term: it is the text of the hint on the interface. */
export const MAXIMO_DA_DEFINICAO = 160;

/** What two spellings of the same term share: no accents, no case, one space between words. */
export const chaveDeBusca = (s: string): string => normalizarTexto(s).replace(/\s+/g, ' ').trim();

/** Short definition of a note. A rite says its purpose in `objetivo` and has no `descricao`. */
export const definicaoDe = (data: Readonly<Record<string, unknown>>): string => String(data.descricao ?? data.objetivo ?? '').trim();

/** Every name and alias -> its term. Two notes that claim the same spelling are an error. */
export function indexar<T extends Pick<Termo, 'id' | 'nome' | 'aliases'>>(termos: readonly T[]): Map<string, T> {
  const idx = new Map<string, T>();
  for (const t of termos)
    for (const nome of [t.nome, ...t.aliases]) {
      const chave = chaveDeBusca(nome);
      const outro = idx.get(chave);
      if (outro && outro.id !== t.id) throw new Error(`"${nome}" é termo de ${outro.id} e de ${t.id}`);
      idx.set(chave, t);
    }
  return idx;
}

/** Terms by first letter, in alphabetical order of the locale. */
export function porLetra<T extends Pick<Termo, 'nome'>>(termos: readonly T[], locale: string): Array<[string, T[]]> {
  const grupos = new Map<string, T[]>();
  for (const t of [...termos].sort((a, b) => a.nome.localeCompare(b.nome, locale))) {
    const letra = chaveDeBusca(t.nome).charAt(0).toUpperCase();
    grupos.set(letra, [...(grupos.get(letra) ?? []), t]);
  }
  return [...grupos];
}
