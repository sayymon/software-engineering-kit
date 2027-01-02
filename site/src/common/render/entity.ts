// SPDX-License-Identifier: MIT
// Entity pages: the note skeleton (header, body, anchored items, inbound links, side index) and the middle of the note
// chosen by tipo. Each context registers a strategy per tipo it owns; site/src/notas.ts joins them (ADR 0008, task 4.5).
import { ligarNoHtml } from '@lib/common/glossario';
import { normalizarTexto } from '@lib/common/texto';
import { parseWikilinks } from '@lib/common/wikilinks';
import type { Page } from '@lib/kit';
import { seloEditorial } from './editorial';
import { type Html, html, juntar, raw } from './html';
import { linkDoTema } from './temas';
import { LICENSES_SLUG } from './routes';
import {
  type Ctx,
  anchor,
  cardList,
  cardText,
  dl,
  ext,
  groupBy,
  inline,
  label,
  linkList as listaDeLinks,
  rotulo,
  rotuloDoCampo,
  section,
  sectionTitle,
  val,
} from './util';

/** Inside a full note every list of links is a grid of cards. */
export const linkList = (ctx: Ctx, values: unknown): Html => listaDeLinks(ctx, values, true);

/** The page as the Astro route receives it (`set:html`): the markup as a string, at the boundary. */
export type Rendered = { html: string; diagrams: number; flow?: boolean };

/** Fields shown in the fact table and relation lists of a tipo. Every key needs a `f.<key>` UI string. */
export type Campos = { facts: string[]; rels: string[] };

/** The middle of a note, between the header and the body text. */
export type Corpo = { html: Html; diagrams?: number; flow?: boolean };

/** How a context shows one of its tipos. Without `corpo`, the note shows the fact table and the relation lists. */
export type EstrategiaDeNota = {
  readonly campos: Campos;
  readonly corpo?: (ctx: Ctx, page: Page, campos: Campos) => Html | Corpo;
  /** A section of its own that comes after the Skills of the note. */
  readonly depoisDasSkills?: (ctx: Ctx, page: Page) => Html;
  /** The page is its own content (a flow): no anchored items and no side index. */
  readonly soCorpo?: boolean;
  /** Second step of the breadcrumb, in place of the name of the tipo. */
  readonly migalha?: (ctx: Ctx, page: Page) => Html;
  /** What stands beside the name of the page. */
  readonly aoLadoDoNome?: (ctx: Ctx, page: Page) => Html;
};

export type NotasPorTipo = Readonly<Record<string, EstrategiaDeNota>>;

/** A section every note ends with, given by a context (the catalog lists the table rows that declare the page). */
export type SecaoFinal = (ctx: Ctx, page: Page) => Html;

/** What the skeleton receives from the composition root: the strategies by tipo and the closing sections. */
export type Notas = {
  readonly tipos: NotasPorTipo;
  /** What comes right after the text, before the sources. */
  readonly depoisDoTexto?: readonly SecaoFinal[];
  readonly secoesFinais: readonly SecaoFinal[];
};

const SEM_CAMPOS: Campos = { facts: [], rels: [] };

/** Extra keys rendered by dedicated blocks. Listed so the UI string test covers them. */
export const EXTRA_FIELD_KEYS = [
  'exemplo',
  'quando_usar',
  'quando_evitar',
  'tradeoffs',
  'consequencias',
  'variacoes',
  'preCondicoes',
  'limitacoes',
  'casosDeUso',
  'exemplosDeUso',
  'tempoMelhor',
  'tempoMedio',
  'tempoPior',
  'observacao',
  'memoria',
  'operacoes',
  'propriedades',
  'casosDeBorda',
  'implementacao',
  'linguagemReferencia',
  'versao',
  'bibliotecaPadrao',
  'papel',
  'categoria',
  'necessario',
  'lacuna',
  'instancias',
  'nome',
  'descricao',
  'ferramentas',
  'linguagens',
  'favorece',
  'contra',
  'preferir',
  'semAlternativa',
  'outrosArquetipos',
  'quando',
  'perguntasDecisao',
  'passos',
  'comoFazerHoje',
  'armadilhas',
  'validacao',
  'preRequisitos',
  'verificacao',
  'depende',
  'comandos',
  'versaoTestada',
  'fonteUrl',
  'como_aplicar',
  'resultado_esperado',
  'etapas',
  'itens',
  'niveis',
  'resultados',
  'valor',
  'origem',
  'fonte',
  'data',
  'modelo',
  'unidade',
  'nota',
  'permissoes',
  'compatibilidade',
  'fontes',
  'tags',
  'aliases',
  'slots',
  'condicoes',
  'checklist',
  'titulo',
  'dominio',
  'nivelItem',
  'maisBarata',
  'custoBeneficio',
  'qualidadeMaxima',
  'evidencias',
  'detalhe',
  'raias',
  'responsabilidade',
  'orquestradora',
  'playbooks',
  'perguntas_chave',
  'resumo',
];

/**
 * Second step of the breadcrumb: the listing of the note's folder (every folder below a layer has one, see `siteRoutes`). A note right
 * under its layer, and the hubs, name the tipo instead.
 */
function listagemDaNota(ctx: Ctx, page: Page): Html | string {
  const partes = page.route.split('/');
  if (partes.length <= 2 || page.layer === 'hubs') return ctx.t(`tipo.${page.tipo}`);
  const tema = linkDoTema(ctx, page.id);
  if (tema) return tema;
  const dir = partes.slice(0, -1).join('/');
  const chave = partes.slice(1, -1).join('.');
  const titulo = dir === LICENSES_SLUG ? ctx.t('licenses.title') : sectionTitle(ctx, partes[0]!, chave);
  return html`<a href="${ctx.href(dir)}">${titulo}</a>`;
}

function head(ctx: Ctx, page: Page, estrategia?: EstrategiaDeNota): Html {
  const d = page.entity.data;
  const tags = Array.isArray(d.tags) ? (d.tags as string[]) : [];
  // D12: an alias that only repeats the title (the slug or the name without accents) adds nothing to the reader or the excerpt.
  const doTitulo = new Set(normalizarTexto(page.nome).split(/[^\p{L}\p{N}]+/u));
  const aliases = (Array.isArray(d.aliases) ? (d.aliases as string[]) : []).filter(
    (a) =>
      !normalizarTexto(a)
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean)
        .every((w) => doTitulo.has(w)),
  );
  const lado = estrategia?.aoLadoDoNome?.(ctx, page);
  const titulo = lado ? html`<div class="entity-head__nome"><h1>${page.nome}</h1>${lado}</div>` : html`<h1>${page.nome}</h1>`;
  /** Hubs have no layer page of their own: link to the layer they map. */
  const parent = page.layer === 'hubs' ? String(d.camada ?? 'tools') : page.layer;
  return html`<header class="entity-head"><p class="eyebrow" data-pagefind-ignore><a href="${ctx.href(parent)}">${ctx.t(`layer.${parent}`)}</a> / ${estrategia?.migalha?.(ctx, page) ?? listagemDaNota(ctx, page)}</p>${titulo}${seloEditorial(ctx, page)}${
    d.descricao ? html`<p class="lede">${inline(ctx, String(d.descricao))}</p>` : null
  }${aliases.length > 0 && html`<p class="muted">${ctx.t('aliases')}: ${aliases.join(', ')}</p>`}${
    tags.length > 0 && html`<ul class="chips" data-pagefind-ignore>${tags.map((tag) => html`<li>${tag}</li>`)}</ul>`
  }</header>`;
}

export function facts(ctx: Ctx, d: Record<string, unknown>, keys: string[]): Html {
  return dl(keys.map((k) => [rotuloDoCampo(ctx, k), val(ctx, d[k], k)] as [Html, Html]));
}

export function relations(ctx: Ctx, d: Record<string, unknown>, keys: string[]): Html {
  return juntar(keys.map((k) => section(rotuloDoCampo(ctx, k), linkList(ctx, d[k]), 'rel')));
}

export function conceitual(ctx: Ctx, d: Record<string, unknown>): Html {
  // Nobody "uses" an attack or a malware: their notes say when to worry and when it is something else.
  const ameaca = Array.isArray(d.tags) && d.tags.some((t) => t === 'categoria:ataque' || t === 'categoria:malware');
  const list = (key: string) => section(label(ctx, ameaca ? `${key}.ameaca` : key), val(ctx, d[key], key));
  return html`${d.exemplo ? section(label(ctx, 'exemplo'), html`<p>${inline(ctx, String(d.exemplo))}</p>`) : null}${list('quando_usar')}${list('quando_evitar')}`;
}

const normalizarTitulo = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ').trim().toLowerCase();

/**
 * Notes open their body with `# <nome>`, which repeats the page's <h1> (spec telas-largas, Requirement 4): the first
 * heading leaves the body when it matches the name, ignoring accents and case. Any other heading stays.
 */
export function semTituloRepetido(texto: string, nome: string): string {
  const m = /^# +(.+?) *#* *(?:\r?\n|$)/.exec(texto);
  if (!m || normalizarTitulo(m[1]!) !== normalizarTitulo(nome)) return texto;
  return texto.slice(m[0].length).trim();
}

/** Lists with more than this many items, each only a link, go to columns on wide screens (spec telas-largas, Requirement 3). */
export const ITENS_DA_LISTA_LONGA = 8;

/** Marks the long link-only lists of a body with `lista-longa`; CSS gives them columns on wide screens. */
export function marcarListasLongas(html: string): string {
  return html.replace(/<ul>((?:\s*<li><a [^>]*>[^<]*<\/a><\/li>)+\s*)<\/ul>/g, (todo, itens: string) =>
    (itens.match(/<li>/g)?.length ?? 0) > ITENS_DA_LISTA_LONGA ? `<ul class="lista-longa">${itens}</ul>` : todo,
  );
}

/**
 * Text of a heading already escaped by the Markdown renderer: whatever sits between `<` and `>` leaves, and a stray
 * `>` is escaped. It reads character by character, so nested or broken tags cannot rebuild markup.
 */
function soTexto(html: string): string {
  let saida = '';
  let dentro = false;
  for (const c of html) {
    if (c === '<') dentro = true;
    else if (c === '>') {
      if (dentro) dentro = false;
      else saida += '&gt;';
    } else if (!dentro) saida += c;
  }
  return saida;
}

/** The note's sections for the side index: every <h2> with an id, in order; none below 3 sections. */
export function secoesDaNota(html: string): Array<{ id: string; texto: string }> {
  const secoes = [...html.matchAll(/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/gs)].map((m) => ({
    id: m[1]!,
    texto: soTexto(m[2]!).trim(),
  }));
  return secoes.length >= 3 ? secoes : [];
}

function indiceDaNota(ctx: Ctx, nota: Html): Html {
  const secoes = secoesDaNota(nota.__html);
  if (secoes.length === 0) return html``;
  // The heading text comes from the Markdown renderer, already escaped, with its tags removed by soTexto.
  const itens = secoes.map((s) => html`<li><a href="#${s.id}">${raw(s.texto, 'markdown')}</a></li>`);
  return html`<nav class="nota-indice" aria-label="${ctx.t('nota.indice')}"><p>${ctx.t('nota.indice')}</p><ol>${itens}</ol></nav>`;
}

function body(ctx: Ctx, page: Page): Html {
  const text = semTituloRepetido(page.entity.body.trim(), page.nome);
  if (!text) return html``;
  // Output of the Markdown pipeline (unified, remark and rehype escape the text); marcarListasLongas only adds a class.
  return html`<div class="prose">${raw(marcarListasLongas(ctx.index.render(text, { href: ctx.href, where: page.entity.relPath })), 'markdown')}</div>`;
}

/** Anchor-only guide items (no, subtarefa, playbook, pergunta, celula) rendered on the page that hosts them. */
function anchored(ctx: Ctx, page: Page, tipos: NotasPorTipo): Html {
  const items = ctx.index.anchorsOf(page.id);
  if (items.length === 0) return html``;
  const groups = groupBy(items, (e) => e.tipo, ctx.locale);
  const inner = groups.map(([tipo, list]) => {
    const lis = list.map((e) => {
      const spec = tipos[e.tipo]?.campos ?? SEM_CAMPOS;
      const relacoes = Array.isArray(e.data.relacoes) && e.data.relacoes.length > 0;
      return html`<li id="${e.id}"><strong>${String(e.data.nome ?? e.id)}</strong>${facts(ctx, e.data, spec.facts)}${relacoes && linkList(ctx, e.data.relacoes)}</li>`;
    });
    return html`<h3>${rotulo(ctx, `tipo.${tipo}`)} <span class="count">${list.length}</span></h3><ul class="anchored">${lis}</ul>`;
  });
  return section(ctx.t('s.anchored'), juntar(inner), 'anchored');
}
/** Skills that link to the page or to an item anchored on it (a subtask on its task page). Listed apart from the inbound relations. */
function skillsOf(ctx: Ctx, page: Page): Page[] {
  const ids = [page.id, ...ctx.index.anchorsOf(page.id).map((e) => e.id)];
  const byId = new Map<string, Page>();
  for (const id of ids) for (const i of ctx.index.inbound(id)) if (i.page.tipo === 'skill') byId.set(i.page.id, i.page);
  return [...byId.values()];
}

function skills(ctx: Ctx, page: Page): Html {
  if (page.tipo === 'skill') return html``;
  const list = skillsOf(ctx, page);
  return list.length ? section(ctx.t('s.skills'), html`<p class="muted">${ctx.t('s.skills.hint')}</p>${cardList(ctx, list)}`, 'skills') : html``;
}

/** From this many references on, "Referenciado por" folds into a table with filter and search; below it, plain cards. */
const REFERENCIAS_EM_TABELA = 10;

/** Text of a value or note line without wikilink and Markdown marks. */
const limpo = (s: string): string =>
  s
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .trim();

/**
 * One line about a referencing note. Most notes keep it in the body, under "Descrição"; flow nodes have no prose, so they say where they
 * are (and a decision, which answers it takes).
 */
export function resumoDaNota(ctx: Ctx, page: Page): string {
  const d = page.entity.data as Record<string, unknown>;
  const texto = (v: unknown) => (typeof v === 'string' ? limpo(v) : '');
  // A reference may be a wikilink or the bare id the guide uses.
  const alvo = (v: unknown) => {
    const bruto = String(v ?? '');
    return bruto ? ctx.index.resolve(parseWikilinks(bruto)[0]?.id ?? bruto) : undefined;
  };
  const nomes = (v: unknown) => (Array.isArray(v) ? v.map((x) => alvo(x)?.nome ?? texto((x as { rotulo?: unknown }).rotulo)).filter(Boolean) : []);
  const secao = /^## (?:Descrição|Description|Objetivo|Goal)\s*\n+(?!`=)([^\n#][^\n]*)/m.exec(page.entity.body)?.[1];
  const opcoes = Array.isArray(d.proximo) ? d.proximo.map((p) => texto((p as { condicao?: unknown }).condicao)).filter(Boolean) : [];
  const raia = alvo(d.raia);
  const onde = [alvo(d.demanda ?? raia?.entity.data.demanda)?.nome, raia?.nome].filter(Boolean).join(', ');
  const detalhe = page.tipo === 'decisao' ? opcoes : nomes(d.saidas);
  const achado =
    texto(d.descricao) ||
    texto(secao) ||
    texto(d.oQueComprova) ||
    texto(d.objetivo) ||
    texto(d.responsabilidade) ||
    [onde, detalhe.join(page.tipo === 'decisao' ? ' | ' : ', ')].filter(Boolean).join(': ') ||
    nomes(d.subtipos ?? d.raias).join(', ');
  return achado.length > 140 ? `${achado.slice(0, 137)}...` : achado;
}

/** Same markup as `section`, with an anchor on the title so "Nesta página" lists it. */
const secaoDeReferencias = (ctx: Ctx, inner: Html): Html =>
  html`<section class="block inbound"><h2 id="referenciado-por">${ctx.t('s.inbound')}</h2>${inner}</section>`;

function inbound(ctx: Ctx, page: Page): Html {
  const items = ctx.index.inbound(page.id).filter((i) => i.page.tipo !== 'skill');
  if (items.length === 0) return html``;
  const groups = groupBy(items, (i) => ctx.t(`tipo.${i.page.tipo}`), ctx.locale);
  const dica = html`<p class="muted">${ctx.t('s.inbound.hint')}</p>`;
  if (items.length < REFERENCIAS_EM_TABELA) {
    const inner = groups.map(
      ([tipo, list]) =>
        html`<h3>${tipo} <span class="count">${list.length}</span></h3><ul class="cards link-cards">${list.map(
          (i) => html`<li class="card-link">${anchor(ctx, i.page)}${cardText(i.page)}</li>`,
        )}</ul>`,
    );
    return secaoDeReferencias(ctx, html`${dica}${inner}`);
  }
  const linhas = groups.flatMap(([tipo, list]) =>
    [...list]
      .sort((a, b) => a.page.nome.localeCompare(b.page.nome, ctx.locale))
      .map(
        (i) =>
          html`<tr data-tipo="${i.page.tipo}"><td>${anchor(ctx, i.page)}</td><td>${tipo}</td><td><span class="muted" data-pagefind-ignore>${resumoDaNota(ctx, i.page)}</span></td></tr>`,
      ),
  );
  return secaoDeReferencias(
    ctx,
    html`${dica}<details class="mais referencias" data-referencias><summary>${ctx.t('s.inbound.abrir', { n: items.length })}</summary><div class="referencias__controles" data-controles hidden><label>${ctx.t(
      's.inbound.tipo',
    )} <select><option value="">${ctx.t('s.inbound.todos')} (${items.length})</option>${groups.map(
      ([tipo, list]) => html`<option value="${list[0]!.page.tipo}">${tipo} (${list.length})</option>`,
    )}</select></label><label>${ctx.t('s.inbound.busca')} <input type="search" autocomplete="off" /></label></div><div class="table-wrap"><table><thead><tr><th scope="col">${ctx.t(
      's.inbound.nome',
    )}</th><th scope="col">${ctx.t('s.inbound.tipo')}</th><th scope="col">${ctx.t('s.inbound.descricao')}</th></tr></thead><tbody>${linhas}</tbody></table></div><p class="muted" role="status" data-modelo="${ctx.t(
      's.inbound.mostrando',
      { n: '{n}', total: '{total}' },
    )}"></p><button type="button" class="referencias__mais" data-mais hidden>${ctx.t('s.inbound.vermais')}</button></details>`,
  );
}

function fontes(ctx: Ctx, d: Record<string, unknown>): Html {
  const list = Array.isArray(d.fontes) ? (d.fontes as Array<Record<string, string>>) : [];
  const doCatalogo = ctx.index.fontesCitadas(d);
  if (list.length === 0 && doCatalogo.length === 0) return html``;
  const tipoDaFonte = (tipo: unknown) => ctx.t(`v.fonte_tipo.${tipo}`);
  return section(
    ctx.t('s.sources'),
    html`<ul class="cards link-cards">${doCatalogo.map((p) => html`<li class="card-link">${anchor(ctx, p)}<span class="muted">${tipoDaFonte(p.entity.data.fonte_tipo)}</span></li>`)}${list.map((f) => html`<li class="card-link">${ext(f.link as string, f.titulo)}<span class="muted">${tipoDaFonte(f.tipo)}</span></li>`)}</ul>`,
  );
}

export function licenseNotice(ctx: Ctx): Html {
  return html`<aside class="notice" role="note"><strong>${ctx.t('license.notice')}</strong> ${ctx.t('license.notice.text')}</aside>`;
}

/** Table a note carries, such as the severity matrix: shown on its page and wherever it is applied. The region takes focus, so the keyboard can scroll it. */
export function matrizDaNota(d: Record<string, unknown>): Html | null {
  const m = d.matriz as { colunas: string[]; linhas: string[][] } | undefined;
  if (!m) return null;
  return html`<div class="table-wrap" role="region" aria-label="${String(d.nome)}" tabindex="0"><table><thead><tr>${m.colunas.map((c) => html`<th scope="col">${c}</th>`)}</tr></thead><tbody>${m.linhas.map(
    ([nome, ...celulas]) => html`<tr><th scope="row">${nome}</th>${celulas.map((c) => html`<td>${c}</td>`)}</tr>`,
  )}</tbody></table></div>`;
}

/** Middle of a conceptual note (technique, approach, strategy, requirement): facts, example, when to use and how to apply. */
export function notaConceitual(ctx: Ctx, page: Page, campos: Campos): Html {
  const d = page.entity.data;
  // Plain Markdown, so the list can be pasted in a pull request or a ticket.
  const itens = Array.isArray(d.checklist) ? (d.checklist as string[]) : [];
  return html`${facts(ctx, d, campos.facts)}${conceitual(ctx, d)}${d.matriz ? section(label(ctx, 'matriz'), matrizDaNota(d) ?? html``) : null}${section(label(ctx, 'como_aplicar'), val(ctx, d.como_aplicar))}${
    d.resultado_esperado ? section(label(ctx, 'resultado_esperado'), html`<p>${inline(ctx, String(d.resultado_esperado))}</p>`) : null
  }${itens.length ? section(label(ctx, 'checklist'), html`<pre><code>${itens.map((i) => `- [ ] ${i}`).join('\n')}</code></pre>`) : null}`;
}

/**
 * Who is starting reads the short path first (spec sessao-editorial, requirement 8): the section "Se é a primeira vez" of a guide, or "A ideia" ("The idea" in English) of a concept, leaves the
 * end of the page, after diagrams and decision tables, and opens it. A note without the section stays as it is.
 */
export function separarAbertura(prose: Html): [Html | null, Html] {
  const secao = /<h2 id="(?:se-e-a-primeira-vez|a-ideia|the-idea)"[\s\S]*?(?=<h2[ >])/.exec(prose.__html)?.[0];
  if (!secao) return [null, prose];
  return [
    raw(`<div class="prose abertura">${secao}</div>`, 'markdown'),
    raw(
      prose.__html.replace(secao, () => ''),
      'markdown',
    ),
  ];
}

export function renderEntity(ctx: Ctx, page: Page, notas: Notas): Rendered {
  const estrategia = notas.tipos[page.tipo];
  const campos = estrategia?.campos ?? SEM_CAMPOS;
  const r = estrategia?.corpo
    ? estrategia.corpo(ctx, page, campos)
    : html`${facts(ctx, page.entity.data, campos.facts)}${relations(ctx, page.entity.data, campos.rels)}`;
  const meio: Corpo = 'html' in r ? r : { html: r };
  const soCorpo = estrategia?.soCorpo === true;
  const prose = body(ctx, page);
  const diagrams = (meio.diagrams ?? 0) + prose.__html.split('data-island="mermaid"').length - 1;
  // A demand page ends with "Referenciado por" only (spec fluxo-de-demanda): its Nós, Subtarefas and questions open in the panel.
  const [abertura, resto] = separarAbertura(prose);
  const texto = html`${abertura}${meio.html}${!soCorpo && anchored(ctx, page, notas.tipos)}${resto}`;
  // The same HTML, escaped by the renderer: ligarNoHtml only wraps words of the text in links to the glossary.
  const comTermos = ctx.ligador ? raw(ligarNoHtml(texto.__html, ctx.ligador, new Set([page.id])), 'markdown') : texto;
  const corpo = html`<div class="entity-body">${comTermos}${!soCorpo && notas.depoisDoTexto?.map((secao) => secao(ctx, page))}${fontes(ctx, page.entity.data)}${skills(ctx, page)}${estrategia?.depoisDasSkills?.(ctx, page)}${inbound(ctx, page)}${notas.secoesFinais.map((secao) => secao(ctx, page))}</div>`;
  const pagina = html`${head(ctx, page, estrategia)}${corpo}${!soCorpo && indiceDaNota(ctx, corpo)}`;
  return { html: pagina.__html, diagrams, flow: meio.flow ?? false };
}
