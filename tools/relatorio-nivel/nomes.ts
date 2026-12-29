// SPDX-License-Identifier: MIT
// Names and aliases of notes that appear in prose without a link. Heuristic: whole word, case sensitive, four
// characters or more, and only names that identify a single note.
import { readFileSync, writeFileSync } from 'node:fs';
import type { LoadedEntity } from '@lib/kit';
import { criarLigador, ligarPrimeiraMencao } from '@lib/common/glossario';
import { parseWikilinks } from '@lib/common/wikilinks';
import { TIPOS_ABSTRATOS } from '../validate/checks/nivel';

const TIPOS_ALVO = new Set(['ferramenta', 'modelo', 'empresa', 'categoria', 'padrao', 'antipadrao', 'abordagem']);
const TIPOS_ORIGEM = new Set([...TIPOS_ABSTRATOS, 'guia-pratico', 'ferramenta', 'modelo', 'stack']);

export type NomeSemLink = { origem: string; tipo: string; nome: string; alvo: string; tipoAlvo: string; permitido: boolean };

/** Prose only: no code, no links, no URLs, no headings. */
function prosa(corpo: string): string {
  let t = corpo.replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, ' ').replace(/`[^`\n]+`/g, ' ');
  for (const l of parseWikilinks(t)) t = t.replace(l.raw, ' ');
  return t
    .replace(/\[[^\]\n]*\]\([^)\n]*\)/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/^#.*$/gm, ' ');
}

const permite = (origem: string, alvo: string): boolean => {
  if (TIPOS_ABSTRATOS.has(origem)) return TIPOS_ABSTRATOS.has(alvo);
  if (origem === 'guia-pratico') return alvo !== 'ferramenta' && alvo !== 'modelo';
  return true;
};

/** Finds, in a text, the names and aliases that identify a single note of the given types. Longest first, so "Spring Boot" wins over "Spring". */
export function buscadorDeNomes(entidades: LoadedEntity[], tipos: ReadonlySet<string>): (texto: string) => Array<{ nome: string; alvo: LoadedEntity }> {
  const donos = new Map<string, Set<LoadedEntity>>();
  for (const e of entidades) {
    if (!tipos.has(e.tipo)) continue;
    const aliases = Array.isArray(e.data.aliases) ? (e.data.aliases as unknown[]) : [];
    for (const n of [e.data.nome, ...aliases]) {
      if (typeof n !== 'string' || n.length < 4) continue;
      (donos.get(n) ?? donos.set(n, new Set()).get(n)!).add(e);
    }
  }
  const porNome = new Map([...donos].filter(([, s]) => s.size === 1).map(([n, s]) => [n, [...s][0]!] as const));
  if (porNome.size === 0) return () => [];
  const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(
    `(?<![\\p{L}\\p{N}_-])(?:${[...porNome.keys()]
      .sort((a, b) => b.length - a.length)
      .map(escapar)
      .join('|')})(?![\\p{L}\\p{N}_-])`,
    'gu',
  );
  return (texto) => [...texto.matchAll(re)].map(([nome]) => ({ nome, alvo: porNome.get(nome)! }));
}

export function nomesSemLink(entidades: LoadedEntity[]): NomeSemLink[] {
  const nomesEm = buscadorDeNomes(entidades, TIPOS_ALVO);
  const termos = entidades
    .filter((e) => e.data.glossario === true)
    .map((e) => ({ id: e.id, tipo: e.tipo, nome: String(e.data.nome), aliases: Array.isArray(e.data.aliases) ? e.data.aliases.map(String) : [] }));
  const ligador = criarLigador(termos);
  const out: NomeSemLink[] = [];
  for (const e of entidades) {
    if (!TIPOS_ORIGEM.has(e.tipo)) continue;
    const vistos = new Set<string>();
    for (const { nome: m, alvo } of nomesEm(prosa(e.body ?? ''))) {
      if (alvo.id === e.id || vistos.has(alvo.id)) continue;
      vistos.add(alvo.id);
      out.push({ origem: e.id, tipo: e.tipo, nome: m, alvo: alvo.id, tipoAlvo: alvo.tipo, permitido: permite(e.tipo, alvo.tipo) });
    }
    // Terms of the glossary: `vistos` already holds the names above, so a note that is both is listed once.
    vistos.add(e.id);
    for (const p of ligador ? ligarPrimeiraMencao(prosa(e.body ?? ''), ligador, vistos) : [])
      if (typeof p !== 'string')
        out.push({ origem: e.id, tipo: e.tipo, nome: p.texto, alvo: p.termo.id, tipoAlvo: p.termo.tipo, permitido: permite(e.tipo, p.termo.tipo) });
  }
  return out;
}

/** Ranges of the body where a name must not become a link: code, links, URLs and headings. */
function protegidos(corpo: string): Array<[number, number]> {
  const faixas: Array<[number, number]> = [];
  const padroes = [/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, /`[^`\n]+`/g, /!?\[\[[^\]\n]*\]\]/g, /\[[^\]\n]*\]\([^)\n]*\)/g, /https?:\/\/\S+/g, /^#.*$/gm];
  for (const re of padroes) for (const m of corpo.matchAll(re)) faixas.push([m.index!, m.index! + m[0].length]);
  return faixas;
}

/**
 * Turns the first mention of each allowed name into a link, in the body of each note (spec revisao-editorial-agnostica,
 * R4.2). Names the level does not allow stay as text: they are rewritten by hand (R4.3). Returns the files changed.
 */
export function ligarNomes(entidades: LoadedEntity[], gravar: boolean): Array<{ arquivo: string; ligados: number }> {
  const permitidos = new Map<string, NomeSemLink[]>();
  for (const n of nomesSemLink(entidades)) {
    if (n.permitido) (permitidos.get(n.origem) ?? permitidos.set(n.origem, []).get(n.origem)!).push(n);
  }
  const nomes = new Map<string, { id: string }>();
  const porId = new Map(entidades.map((e) => [e.id, e]));
  const out: Array<{ arquivo: string; ligados: number }> = [];
  for (const [origem, lista] of permitidos) {
    const e = porId.get(origem);
    if (!e || e.derived || !e.file) continue;
    const texto = readFileSync(e.file, 'utf8');
    const m = /^---\n[\s\S]*?\n---\n/.exec(texto);
    if (!m) continue;
    const cabecalho = m[0];
    const corpo = texto.slice(cabecalho.length);
    const faixas = protegidos(corpo);
    const dentro = (i: number) => faixas.some(([a, b]) => i >= a && i < b);
    const trocas: Array<{ de: number; ate: number; novo: string }> = [];
    for (const n of lista) {
      const re = new RegExp(`(?<![\\p{L}\\p{N}_-])${n.nome.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}_-])(?!\\.[\\p{L}\\p{N}])`, 'gu');
      for (const x of corpo.matchAll(re)) {
        if (dentro(x.index!)) continue;
        // "- Redis MCP", "- Adobe Acrobat Sign": the name opens a longer product name, so it is not a mention.
        const inicioDaLinha = corpo.lastIndexOf('\n', x.index! - 1) + 1;
        const abreItem = /^\s*(?:[-*]|\d+\.)\s+$/.test(corpo.slice(inicioDaLinha, x.index!));
        if (abreItem && /^ [A-Z0-9]/.test(corpo.slice(x.index! + n.nome.length, x.index! + n.nome.length + 2))) continue;
        trocas.push({ de: x.index!, ate: x.index! + n.nome.length, novo: `[[${n.alvo}|${n.nome}]]` });
        break;
      }
    }
    nomes.clear();
    trocas.sort((a, b) => a.de - b.de);
    // Overlapping matches ("Google Cloud" and "Google"): keep the first one found.
    const uteis = trocas.filter((t, i) => i === 0 || t.de >= trocas[i - 1]!.ate);
    if (uteis.length === 0) continue;
    let novoCorpo = corpo;
    for (const t of [...uteis].reverse()) novoCorpo = novoCorpo.slice(0, t.de) + t.novo + novoCorpo.slice(t.ate);
    if (gravar) writeFileSync(e.file, cabecalho + novoCorpo);
    out.push({ arquivo: e.file, ligados: uteis.length });
  }
  return out;
}
