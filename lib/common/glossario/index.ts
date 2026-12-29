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

/** One-word names that are jargon. Any other single word ("papel", "decisão", "produção") is common Portuguese, so the text does not link it. */
const JARGAO = new Set(
  ['backlog', 'blameless', 'gate', 'hotfix', 'post-mortem', 'postmortem', 'rollback', 'rollout', 'runbook', 'staging', 'stakeholder', 'swimlane'].map(
    chaveDeBusca,
  ),
);
const SIGLA = /^[A-Z][A-Z0-9/&]{1,5}$|^(?:DoD|DoR|IaC)$/;

/** Spellings that the text links on its own: acronyms, names of two or more words and the jargon above. */
export const ligaNoTexto = (nome: string): boolean => SIGLA.test(nome) || /\S\s+\S/.test(nome) || JARGAO.has(chaveDeBusca(nome));

export type Ligador<T> = { padrao: RegExp; termos: ReadonlyMap<string, T> };

/** Prepares the search for the terms in a text. Undefined when no term can be linked. */
export function criarLigador<T extends Pick<Termo, 'id' | 'nome' | 'aliases'>>(termos: readonly T[]): Ligador<T> | undefined {
  const porNome = new Map<string, T>();
  for (const t of termos) for (const nome of [t.nome, ...t.aliases]) if (ligaNoTexto(nome)) porNome.set(SIGLA.test(nome) ? nome : nome.toLowerCase(), t);
  if (porNome.size === 0) return undefined;
  // Longest first, so "CI/CD" wins over "CI".
  const nomes = [...porNome.keys()].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
  return { padrao: new RegExp(`(?<![\\p{L}\\p{N}_/&-])(?:${nomes.join('|')})(?![\\p{L}\\p{N}_/&-])`, 'giu'), termos: porNome };
}

export type Pedaco<T> = string | { termo: T; texto: string };

/** The text in pieces, with the first mention of each term marked. `ja` holds the ids already linked on the page and is updated. */
export function ligarPrimeiraMencao<T extends Pick<Termo, 'id'>>(texto: string, ligador: Ligador<T>, ja: Set<string>): Pedaco<T>[] {
  const pedacos: Pedaco<T>[] = [];
  let cursor = 0;
  for (const m of texto.matchAll(ligador.padrao)) {
    // An acronym only matches in its own case: "ART" is not "art".
    const termo = ligador.termos.get(m[0]) ?? ligador.termos.get(m[0].toLowerCase());
    if (!termo || ja.has(termo.id)) continue;
    ja.add(termo.id);
    if (m.index > cursor) pedacos.push(texto.slice(cursor, m.index));
    pedacos.push({ termo, texto: m[0] });
    cursor = m.index + m[0].length;
  }
  if (cursor < texto.length) pedacos.push(texto.slice(cursor));
  return pedacos;
}

/** Elements whose text is never linked: it is already a link, a control, a title or code. */
export const SEM_LIGACAO: ReadonlySet<string> = new Set(
  'a abbr button code dt figure h1 h2 h3 h4 h5 h6 kbd label nav option pre script select style summary svg template textarea th title'.split(' '),
);

const VAZIOS = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));

/** A card is one link as a whole, so its description gets no other. */
const CARTAO = /^<li\b[^>]*\bclass="[^"]*\bcard-link\b/;

/** Links the first mention of each term in the HTML of a page, already escaped by the renderer. Tags and attributes stay as they are. */
export function ligarNoHtml<T extends Pick<Termo, 'id' | 'url'>>(html: string, ligador: Ligador<T>, ja: Set<string>): string {
  const fechados: string[] = [];
  return html.replace(
    /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g,
    (parte, fim: string | undefined, nome: string | undefined) => {
      const tag = nome?.toLowerCase();
      if (tag) {
        if (fechados.length > 0 || SEM_LIGACAO.has(tag) || CARTAO.test(parte)) {
          if (fim) {
            const i = fechados.lastIndexOf(tag);
            if (i >= 0) fechados.length = i;
          } else if (!VAZIOS.has(tag) && !parte.endsWith('/>')) fechados.push(tag);
        }
        return parte;
      }
      if (fechados.length > 0 || parte.startsWith('<')) return parte;
      return ligarPrimeiraMencao(parte, ligador, ja)
        .map((p) => (typeof p === 'string' ? p : `<a class="termo" href="${p.termo.url}">${p.texto}</a>`))
        .join('');
    },
  );
}
