// SPDX-License-Identifier: MIT
// Build-time access to the content for the Astro pages. Reads only through lib/kit (FsContentRepository).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FsContentRepository, LOCALES, type Locale } from '@lib/kit';
import { medicoesPorModelo } from '@lib/catalog/medicoes';
import { type TemaDeFundamentos, TemasDeFundamentos } from '@lib/catalog/schema/temas';
import { ARQUIVO_DE_TEMAS, distribuirPorTema, itemDeTema } from '@lib/catalog/temas';
import type { Plano } from '@lib/catalog/schema/planos';
import { SiteIndex, planosPorProduto, readData, tabelaRows } from '@lib/kit';
import type { TabelaRow } from '@lib/catalog/schema/tabela';
import { arquivosDeLotes, revisoesPorItem } from '@lib/common/content/editorial';
import { LoteEditorial } from '@lib/common/schema/editorial';
import { criarLigador } from '@lib/common/glossario';
import { makeT } from './i18n';
import type { Doc } from '@lib/flows';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { termosDoGlossario } from './render/glossario';
import type { Ctx } from './render/util';

const root = process.env.KIT_ROOT ?? process.cwd();
const contentRoot = join(root, 'content');

type Shared = {
  repo: FsContentRepository;
  indexes: Map<Locale, SiteIndex>;
  rows?: TabelaRow[];
  planos?: Map<string, Plano[]>;
  data: Map<string, unknown>;
  docs: Map<Locale, Doc>;
};
const g = globalThis as unknown as { __kit?: Shared };
if (!g.__kit) g.__kit = { repo: new FsContentRepository(contentRoot), indexes: new Map(), data: new Map(), docs: new Map() };
const shared: Shared = g.__kit;

/** Locales this build produces. `KIT_LOCALES=pt-BR` builds a single locale. */
export function buildLocales(): Locale[] {
  const wanted = (process.env.KIT_LOCALES ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const list = wanted.length ? LOCALES.filter((l) => wanted.includes(l)) : [...LOCALES];
  if (list.length === 0) throw new Error(`KIT_LOCALES has no known locale: ${process.env.KIT_LOCALES}`);
  return list;
}

export function siteBase(): string {
  const b = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
  return b;
}

export function siteIndex(locale: Locale): SiteIndex {
  let index = shared.indexes.get(locale);
  if (!index) {
    const problems = shared.repo.problems(locale);
    if (problems.length) throw new Error(`content problems:\n${problems.map((p) => `${p.file}: ${p.message}`).join('\n')}`);
    index = new SiteIndex(locale, shared.repo.list(locale));
    shared.indexes.set(locale, index);
  }
  return index;
}

/** Locales of this build in which a page has its own text: a note without overlay has only pt-BR; generated pages have all. */
export function localesComTexto(slug: string): Locale[] {
  return buildLocales().filter((l) => !siteIndex(l).byRoute.get(slug)?.entity.fallback);
}

/** Renamed entities (content/ids.lock.json, `redirecionamentos`): old id to new id. */
export function redirecionamentos(): Record<string, string> {
  try {
    return (JSON.parse(readFileSync(join(contentRoot, 'ids.lock.json'), 'utf8')) as { redirecionamentos?: Record<string, string> }).redirecionamentos ?? {};
  } catch {
    return {};
  }
}

export function planos() {
  if (!shared.planos) shared.planos = planosPorProduto(contentRoot);
  return shared.planos;
}

export function rows(): TabelaRow[] {
  if (!shared.rows) shared.rows = tabelaRows(contentRoot);
  return shared.rows;
}

export function data<T>(name: string): T {
  if (!shared.data.has(name)) shared.data.set(name, readData<T>(contentRoot, name));
  return shared.data.get(name) as T;
}

/** Themes of the Fundamentos layer, in the order of the page. */
export const temasDeFundamentos = (): TemaDeFundamentos[] => TemasDeFundamentos.parse(data(ARQUIVO_DE_TEMAS)).temas;

export function flowDoc(locale: Locale): Doc {
  let doc = shared.docs.get(locale);
  if (!doc) {
    doc = loadGuideDoc(guideDir(contentRoot));
    shared.docs.set(locale, doc);
  }
  return doc;
}

const ctxCache = new Map<string, Ctx>();
export function ctxFor(locale: Locale): Ctx {
  const base = siteBase();
  const key = `${locale}|${base}`;
  let ctx = ctxCache.get(key);
  if (!ctx) {
    const index = siteIndex(locale);
    const rowList = rows();
    const rowById = new Map(rowList.map((r) => [r.id, r]));
    const temas = temasDeFundamentos();
    const itens = index.ofLayer('fundamentals').flatMap((p) => itemDeTema(p.id, p.route, p.entity.data) ?? []);
    const rowsByCategory = new Map<string, TabelaRow[]>();
    for (const r of rowList) for (const c of r.categorias) (rowsByCategory.get(c) ?? rowsByCategory.set(c, []).get(c)!).push(r);
    const rowsByRef = new Map<string, TabelaRow[]>();
    for (const r of rowList) for (const id of [...(r.casosDeUso ?? []), ...(r.padroes ?? [])]) (rowsByRef.get(id) ?? rowsByRef.set(id, []).get(id)!).push(r);
    ctx = {
      locale,
      base,
      t: makeT(locale),
      index,
      rowById,
      rowsByCategory,
      rowsByRef,
      planos: planos(),
      medicoes: medicoesPorModelo(contentRoot),
      revisoes: revisoesPorItem(arquivosDeLotes(contentRoot).map((l) => LoteEditorial.parse(l.conteudo))),
      href: (route: string) => (route ? `${base}/${locale}/${route}/` : `${base}/${locale}/`),
      temas: { lista: temas, lugarDe: distribuirPorTema({ temas }, itens).lugarDe },
      data,
      doc: () => flowDoc(locale),
    };
    ctx.ligador = criarLigador(termosDoGlossario(ctx));
    ctxCache.set(key, ctx);
  }
  return ctx;
}
