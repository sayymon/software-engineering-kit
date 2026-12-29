// SPDX-License-Identifier: MIT
// Glossary terms (spec glossario-de-engenharia, Requirement 9): one note per term, no alias claimed twice, a short definition in each.
import { chaveDeBusca, criarLigador, definicaoDe, indexar, ligarPrimeiraMencao, MAXIMO_DA_DEFINICAO } from '@lib/common/glossario';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SEM_TERMO, TERMOS } from '../../../site/src/common/i18n/termos';
import { fail, ok, type Check, type Context } from '../types';

/** Types that explain a concept. A flow step, an artifact or a skill may share the word of a term without being its definition. */
const CONCEITUAIS = new Set(['tecnica', 'abordagem', 'requisito', 'estrategia', 'padrao', 'antipadrao']);

/** "SLA (acordo de nível de serviço)" answers for the whole name and for each side of the parentheses. */
const grafias = (nome: string): string[] => [nome, ...nome.split(/[()]/)].map(chaveDeBusca).filter(Boolean);

type TermoDoCheck = { id: string; nome: string; aliases: string[] };
type Mapa = Readonly<Record<string, string>>;

/** The labels of the interface against TERMOS and SEM_TERMO: every key exists, every id is a term, and a label with a term is in one of them. */
export function problemasDosRotulos(textos: Record<string, string>, termos: readonly TermoDoCheck[], comTermo: Mapa, semTermo: Mapa): string[] {
  const problemas: string[] = [];
  const chaves = Object.keys(textos);
  const ids = new Set(termos.map((t) => t.id));
  for (const [chave, id] of Object.entries(comTermo)) {
    if (!(chave in textos)) problemas.push(`TERMOS: a chave ${chave} não existe na interface`);
    const doKit = id.startsWith('kit:');
    if (doKit ? !(`glossario.kit.${id.slice(4)}` in textos) : !ids.has(id)) problemas.push(`TERMOS: ${id} (de ${chave}) não é termo do glossário`);
  }
  const prefixos = Object.keys(semTermo).filter((k) => k.endsWith('.'));
  for (const chave of Object.keys(semTermo))
    if (chave.endsWith('.') ? !chaves.some((k) => k.startsWith(chave)) : !(chave in textos))
      problemas.push(`SEM_TERMO: a chave ${chave} não existe na interface`);
  const nomes = new Map(termos.flatMap((t) => [t.nome, ...t.aliases].map((n) => [chaveDeBusca(n), t.id] as const)));
  const ligador = criarLigador(termos.map((t) => ({ ...t })));
  for (const [chave, texto] of Object.entries(textos)) {
    if (chave.startsWith('glossario.') || chave in comTermo || chave in semTermo || prefixos.some((p) => chave.startsWith(p))) continue;
    // The whole label is a term ("Raia"), or it holds a name that only a term has ("RACI", "critérios de aceite").
    const inteiro = nomes.get(chaveDeBusca(texto));
    const dentro = ligador ? ligarPrimeiraMencao(texto, ligador, new Set()).find((p) => typeof p !== 'string') : undefined;
    const termo = inteiro ?? (typeof dentro === 'object' ? dentro.termo.id : undefined);
    if (termo) problemas.push(`${chave}: "${texto}" tem o termo ${termo}; declare a chave em TERMOS ou em SEM_TERMO`);
  }
  return problemas;
}

/** Acronyms that any reader of the kit knows, and words that a text writes in capitals. */
const SIGLAS_COMUNS = new Set(
  'API APIS URL URLS HTML CSS JSON YAML XML CSV SQL HTTP HTTPS UI UX PDF CPU GPU RAM ID IDS IA AI TI SDK CLI IDE DNS TLS SSL SSH VPN EUA US BR'.split(' '),
);

const lerJson = <T>(arquivo: string): T | undefined => (existsSync(arquivo) ? (JSON.parse(readFileSync(arquivo, 'utf8')) as T) : undefined);

/** Acronyms of the flows with no term in the glossary. */
export function siglasSemTermo(textos: readonly string[], termos: readonly TermoDoCheck[]): string[] {
  const conhecidas = new Set(termos.flatMap((t) => [t.nome, ...t.aliases].flatMap((n) => [n, ...n.split(/[\s()/]+/)])));
  const achadas = new Set<string>();
  for (const texto of textos)
    for (const [sigla] of texto.replace(/^\s*#.*$/gm, '').matchAll(/(?<![\p{L}\p{N}_#/-])[A-Z][A-Z0-9&]{1,5}(?![\p{L}\p{N}_/-])/gu))
      if (!SIGLAS_COMUNS.has(sigla) && !conhecidas.has(sigla)) achadas.add(sigla);
  return [...achadas].sort();
}

export const glossario: Check = {
  name: 'glossario',
  description:
    'every note with `glossario: true` has a short definition, no name or alias belongs to two notes, and labels and acronyms with a term are declared',
  run(ctx: Context) {
    const problemas: string[] = [];
    const aceitos: Array<{ id: string; nome: string; aliases: string[] }> = [];
    for (const e of ctx.source().entities) {
      if (e.data.glossario !== true) continue;
      const definicao = definicaoDe(e.data);
      if (!definicao) problemas.push(`${e.id}: termo do glossário sem descricao`);
      else if (definicao.length > MAXIMO_DA_DEFINICAO)
        problemas.push(`${e.id}: descricao com ${definicao.length} caracteres, e o limite é ${MAXIMO_DA_DEFINICAO}`);
      const termo = { id: e.id, nome: String(e.data.nome), aliases: Array.isArray(e.data.aliases) ? e.data.aliases.map(String) : [] };
      try {
        indexar([...aceitos, termo]);
        aceitos.push(termo);
      } catch (erro) {
        problemas.push(erro instanceof Error ? erro.message : String(erro));
      }
    }
    const donos = new Map(aceitos.flatMap((t) => [t.nome, ...t.aliases].map((n) => [chaveDeBusca(n), t.id] as const)));
    for (const e of ctx.source().entities) {
      if (e.data.glossario === true || !CONCEITUAIS.has(e.tipo)) continue;
      const dono = grafias(String(e.data.nome ?? '')).flatMap((g) => donos.get(g) ?? [])[0];
      if (dono) problemas.push(`${dono}: a nota ${e.id} já explica esse termo; marque ela com glossario: true em vez de criar outra`);
    }
    const textos = lerJson<Record<string, string>>(join(ctx.root, 'site/src/common/i18n/pt-BR.json'));
    if (textos) problemas.push(...problemasDosRotulos(textos, aceitos, TERMOS, SEM_TERMO));
    const base = lerJson<string[]>(join(ctx.root, 'tools/validate/glossario-base.json'));
    let sobra = '';
    const guia = join(ctx.contentRoot, 'guide');
    if (base && existsSync(guia)) {
      const arquivos = readdirSync(guia, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.yaml') && !f.endsWith('fontes.yaml')); // titles of works
      const siglas = siglasSemTermo(
        arquivos.map((f) => readFileSync(join(guia, f), 'utf8')),
        aceitos,
      );
      for (const s of siglas) if (!base.includes(s)) problemas.push(`sigla nova nos fluxos sem termo no glossário: ${s}`);
      const pagas = base.filter((s) => !siglas.includes(s));
      if (pagas.length) sobra = `; tire de tools/validate/glossario-base.json: ${pagas.join(', ')}`;
    }
    return problemas.length ? fail(problemas) : ok(`${aceitos.length} termos${sobra}`);
  },
};
