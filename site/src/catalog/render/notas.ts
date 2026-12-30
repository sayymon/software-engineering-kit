// SPDX-License-Identifier: MIT
// Notes of the catalog tipos (tools, categories, use cases, models, fundamentals, stacks, practical guides, licenses, skills).
// Registered in site/src/notas.ts; the skeleton is site/src/common/render/entity.ts (task 4.5).
import { classificar } from '@lib/catalog/precos/classificacao-preco';
import { COMPARAR_SLUG } from './modelos';
import type { TabelaRow } from '@lib/catalog/schema/tabela';
import type { Destaque } from '@lib/catalog/schema/destaques';
import { NAO_VERIFICADO } from '@lib/common/verificacao';
import type { Page } from '@lib/kit';
import { visoesDoGuia } from '@lib/flows';
import { type Html, html, juntar } from '../../common/render/html';
import { type Ctx, anchor, cardList, cardText, dl, diagram, ext, groupBy, inline, label, section, table, val } from '../../common/render/util';
import { type Campos, type NotasPorTipo, conceitual, facts, licenseNotice, linkList, notaConceitual, relations } from '../../common/render/entity';
import { selosVisiveis } from '@lib/catalog/selos';
import { quemUsa } from './papeis';
import { classificacaoPorPreco, planosDaFerramenta } from './preco';

const CAMPOS: Record<string, Campos> = {
  ferramenta: {
    facts: ['empresa', 'formasDeEntrega', 'modeloContratacao', 'plataformas', 'linguagens', 'porte', 'segmentos', 'restricoes', 'licenca', 'dataVerificacao'],
    rels: ['categorias', 'funcionalidades', 'casosDeUso', 'padroes', 'algoritmos', 'estruturasDeDados', 'modelos'],
  },
  categoria: { facts: ['grupo', 'excecao', 'guia'], rels: [] },
  'caso-de-uso': {
    facts: ['nivel', 'eixo', 'macro', 'nicho', 'criterioPadrao', 'criteriosDesempate', 'porte', 'segmentos'],
    rels: ['funcionalidadesNecessarias', 'categorias'],
  },
  empresa: { facts: ['setor', 'website', 'sede'], rels: ['ferramentas', 'modelos'] },
  modelo: {
    facts: [
      'familia',
      'empresa',
      'lancamento',
      'status',
      'idModeloApi',
      'contextoTokens',
      'saidaMaxTokens',
      'modalidadesEntrada',
      'modalidadesSaida',
      'precoEntradaUSD',
      'precoSaidaUSD',
      'precoCacheUSD',
      'licenca',
      'disponibilidade',
      'fontePreco',
      'dataVerificacao',
    ],
    rels: ['ferramentas', 'categorias', 'funcionalidades', 'casosDeUso', 'padroes', 'benchmarks'],
  },
  benchmark: {
    facts: ['area', 'avalia', 'metodo', 'metrica', 'escala', 'limitacoes', 'saturacao', 'contaminacao', 'mantenedor', 'website'],
    rels: ['funcionalidadesMedidas', 'casosDeUso', 'modelosAvaliados'],
  },
  funcionalidade: { facts: [], rels: [] },
  padrao: { facts: ['familia', 'subfamilia', 'problema'], rels: ['categorias', 'padroes', 'casosDeUso', 'notaCompleta'] },
  antipadrao: { facts: ['exemplo'], rels: ['corrigidoPor'] },
  algoritmo: {
    facts: ['area', 'subarea', 'classeDoAlgoritmo', 'entrada', 'saida'],
    rels: ['estruturasDeDados', 'algoritmosRelacionados', 'padroes'],
  },
  'estrutura-de-dados': {
    facts: ['familia', 'memoria'],
    rels: ['estruturasRelacionadas', 'algoritmosRelacionados', 'padroes'],
  },
  stack: { facts: ['dominio', 'subdominio', 'linguagens'], rels: ['categorias', 'padroes', 'casosDeUso', 'ferramentas'] },
  'guia-pratico': {
    facts: ['sigla', 'grupo', 'objetivo'],
    rels: ['stacks', 'padroes', 'categorias', 'ferramentas', 'casosDeUso', 'certificacoes'],
  },
  licenca: { facts: ['spdx', 'tipoLicenca', 'aprovacaoOSI', 'aprovacaoFSF', 'clausulaPatentes', 'website', 'dataVerificacao'], rels: ['ferramentas'] },
  hub: { facts: [], rels: [] },
  abordagem: { facts: [], rels: [] },
  skill: {
    facts: ['invocacao', 'acoesExternas', 'repositorio', 'caminho', 'commit', 'licenca', 'dataVerificacao'],
    rels: ['colecao', 'agentes', 'papeis', 'tarefas', 'tecnicas', 'artefatos'],
  },
};

/** Other tools that share at least one category, most overlap first. */
function alternatives(ctx: Ctx, page: Page): Page[] {
  const cats = new Set(relationIds(page.entity.data.categorias));
  if (cats.size === 0) return [];
  const scored: Array<[number, Page]> = [];
  for (const other of ctx.index.ofTipo('ferramenta')) {
    if (other.id === page.id) continue;
    const overlap = relationIds(other.entity.data.categorias).filter((c) => cats.has(c)).length;
    if (overlap > 0) scored.push([overlap, other]);
  }
  scored.sort((a, b) => b[0] - a[0] || a[1].nome.localeCompare(b[1].nome, ctx.locale));
  return scored.slice(0, 12).map(([, p]) => p);
}

function relationIds(value: unknown): string[] {
  const out: string[] = [];
  for (const v of Array.isArray(value) ? value : []) {
    const m = typeof v === 'string' ? /^\[\[([^[\]|#]+)/.exec(v) : null;
    if (m) out.push(m[1].trim());
  }
  return out;
}

function rowsTable(ctx: Ctx, names: string[]): Html {
  return rowList(
    ctx,
    names.flatMap((name) => ctx.rowsByCategory.get(name) ?? []),
  );
}

function rowList(ctx: Ctx, list: TabelaRow[]): Html {
  const rows = [...new Map(list.map((r) => [r.id, r])).values()].map((r) => {
    const c = classificar(ctx.planos?.get(r.id));
    const price =
      c.classe === 'gratuito' ? html`US$ 0` : c.menor ? html`US$ ${c.menor.valorUSD} (${ctx.t(`unidade.${c.menor.unidade}`)})` : html`${ctx.t('unverified')}`;
    return [r.url ? ext(r.url, r.nome) : html`${r.nome}`, html`${r.empresa ?? ''}`, price, html`${r.plataformas.join(', ')}`];
  });
  // Ordered by the markup of the name cell, as before the template (the link markup is the same for every row).
  rows.sort((a, b) => (a[0] as Html).__html.localeCompare((b[0] as Html).__html, ctx.locale));
  return table([ctx.t('col.name'), ctx.t('col.company'), ctx.t('col.price'), ctx.t('col.platforms')], rows, 'rows');
}

function ferramenta(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const alt = alternatives(ctx, page);
  return html`${facts(ctx, d, CAMPOS.ferramenta.facts)}${planosDaFerramenta(ctx, page.id)}${relations(ctx, d, CAMPOS.ferramenta.rels)}${quemUsa(ctx, page)}${section(
    ctx.t('s.alternatives'),
    alt.length ? html`<p class="muted">${ctx.t('s.alternatives.hint')}</p>${cardList(ctx, alt, false)}` : html``,
  )}`;
}

/** Table rows that declare the page as a use case or pattern: the part of "Referenciado por" for tools without a note. */
function declaredRows(ctx: Ctx, page: Page): Html {
  const list = ctx.rowsByRef.get(page.id) ?? [];
  if (list.length === 0) return html``;
  return section(ctx.t('s.declaredRows'), html`<p class="muted">${ctx.t('s.tableRows.hint')}</p>${rowList(ctx, list)}`, 'inbound');
}

const NIVEL_DO_DESTAQUE: Array<[Destaque['nivel'], string]> = [
  ['essencial', 'essenciais'],
  ['custo-beneficio', 'custoBeneficio'],
  ['qualidade-maxima', 'qualidadeMaxima'],
];

/** Highlights that tools, models and table rows declare, filtered by target (spec revisao-editorial-agnostica, D8). */
function destaquesDe(ctx: Ctx, filtro: (d: Destaque) => boolean, bloco: (titulo: string, lista: Html) => Html): Html {
  // Seals are off the screen (spec recomendacao-e-selos, D18); the data stays in the notes.
  if (!selosVisiveis()) return html``;
  const itens: Array<{ nivel: Destaque['nivel']; nome: string; html: Html; criterio: string }> = [];
  for (const p of ctx.index.pages) {
    if (p.entity.tipo !== 'ferramenta' && p.entity.tipo !== 'modelo') continue;
    const lista = p.entity.data.destaques;
    if (!Array.isArray(lista)) continue;
    for (const d of lista as Destaque[]) if (filtro(d)) itens.push({ nivel: d.nivel, nome: p.nome, html: anchor(ctx, p), criterio: d.criterio });
  }
  for (const r of ctx.rowById.values()) {
    for (const d of r.destaques ?? [])
      if (filtro(d)) itens.push({ nivel: d.nivel, nome: r.nome, html: r.url ? ext(r.url, r.nome) : html`${r.nome}`, criterio: d.criterio });
  }
  return juntar(
    NIVEL_DO_DESTAQUE.map(([nivel, chave]) => {
      const lis = itens
        .filter((i) => i.nivel === nivel)
        .sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale))
        .map((i) => {
          // The criterion is shown only when someone verified it: "não verificado" would repeat on every item.
          const criterio = i.criterio !== NAO_VERIFICADO && html` <span class="muted">(${ctx.t('s.criterio')}: ${i.criterio})</span>`;
          return html`<li>${i.html}${criterio}</li>`;
        });
      return lis.length > 0 && bloco(label(ctx, chave), html`<ul class="links">${lis}</ul>`);
    }),
  );
}

const blocoDeSecao = (titulo: string, lista: Html): Html => section(titulo, lista, 'rel');
const blocoDeVariacao = (titulo: string, lista: Html): Html => html`<h4>${titulo}</h4>${lista}`;

function categoria(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const names = [page.nome, ...(Array.isArray(d.aliases) ? (d.aliases as string[]) : [])];
  // The cheapest tools are computed from the plans (spec revisao-editorial-agnostica, R3.3 to R3.5), not listed by hand.
  const tiers = html`${classificacaoPorPreco(ctx, page, names)}${destaquesDe(ctx, (d) => d.categoria === page.id, blocoDeSecao)}`;
  const rows = rowsTable(ctx, names);
  return html`${facts(ctx, d, CAMPOS.categoria.facts)}${tiers}${section(
    ctx.t('s.tableRows'),
    rows.__html ? html`<p class="muted">${ctx.t('s.tableRows.hint')}</p>${rows}` : html``,
  )}`;
}

/** Variation ids of every use case, with the case that defines them (correcoes-da-avaliacao D02). */
const variacoesPorCtx = new WeakMap<object, Map<string, { caso: Page; nome: string }>>();
export function variacaoPorId(ctx: Ctx, id: string): { caso: Page; nome: string } | undefined {
  let mapa = variacoesPorCtx.get(ctx.index);
  if (!mapa) {
    mapa = new Map();
    for (const caso of ctx.index.ofTipo('caso-de-uso'))
      for (const v of Array.isArray(caso.entity.data.variacoes) ? (caso.entity.data.variacoes as Array<Record<string, unknown>>) : [])
        if (v.id) mapa.set(String(v.id), { caso, nome: String(v.nome ?? v.id) });
    variacoesPorCtx.set(ctx.index, mapa);
  }
  return mapa.get(id);
}

/** A list of variation ids becomes the name of each variation, linked to it inside its use case. */
function variacoesLigadas(ctx: Ctx, ids: unknown): Html {
  const lista = Array.isArray(ids) ? ids.map(String) : [];
  if (lista.length === 0) return html``;
  return html`<ul>${lista.map((id) => {
    const v = variacaoPorId(ctx, id);
    return html`<li>${
      v ? html`<a href="${ctx.href(v.caso.route)}#variacao-${id}">${v.nome}</a> <span class="muted">(${v.caso.nome})</span>` : html`${id}`
    }</li>`;
  })}</ul>`;
}

function casoDeUso(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const variacoes = Array.isArray(d.variacoes) ? (d.variacoes as Array<Record<string, unknown>>) : [];
  const v = variacoes.map(
    (x) =>
      html`<article class="variant" id="variacao-${String(x.id)}"><h3>${String(x.nome)}</h3>${x.descricao ? html`<p>${inline(ctx, String(x.descricao))}</p>` : null}${dl(
        [
          [
            label(ctx, 'funcionalidades'),
            Array.isArray(x.funcionalidades)
              ? juntar(
                  (x.funcionalidades as unknown[]).map((f) => inline(ctx, String(f))),
                  ', ',
                )
              : html``,
          ],
          ...(Array.isArray(x.parametros) ? (x.parametros as Array<{ chave: string; valor: unknown }>) : []).map((p): [string, Html] => [
            p.chave,
            html`${String(p.valor)}`,
          ]),
        ],
      )}${destaquesDe(ctx, (d) => d.casoDeUso === page.id && d.variacao === x.id, blocoDeVariacao)}</article>`,
  );
  return html`${facts(ctx, d, CAMPOS['caso-de-uso'].facts)}${relations(ctx, d, CAMPOS['caso-de-uso'].rels)}${destaquesDe(
    ctx,
    (d) => d.casoDeUso === page.id && !d.variacao,
    blocoDeSecao,
  )}${quemUsa(ctx, page)}${section(label(ctx, 'variacoes'), juntar(v))}`;
}

function benchmark(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const results = Array.isArray(d.resultados) ? (d.resultados as Array<Record<string, string | number>>) : [];
  const margem = d.margem as { pontos: number } | undefined;
  const rows = results.map((r) => [
    inline(ctx, String(r.modelo)),
    html`${val(ctx, r.valor, 'valor')}${r.unidade ? html` ${r.unidade}` : null}${typeof r.erroPadrao === 'number' ? html` (± ${val(ctx, r.erroPadrao)})` : null}`,
    html`${r.origem === NAO_VERIFICADO ? ctx.t('unverified') : val(ctx, r.origem, 'origem')}${r.quemMediu ? html`, ${r.quemMediu}` : null}${r.configuracao ? html`<br><small class="muted">${r.configuracao}</small>` : null}`,
    inline(ctx, String(r.fonte)),
    html`${String(r.data)}`,
  ]);
  return html`${facts(ctx, d, CAMPOS.benchmark.facts)}${relations(ctx, d, CAMPOS.benchmark.rels)}${section(
    label(ctx, 'resultados'),
    html`${margem && html`<p>${ctx.t('benchmark.margem', { n: margem.pontos.toLocaleString(ctx.locale === 'en' ? 'en-US' : 'pt-BR') })} <a href="${ctx.href(COMPARAR_SLUG)}">${ctx.t('cmp.abrir')}</a></p>`}${table([label(ctx, 'modelo'), label(ctx, 'valor'), label(ctx, 'origem'), label(ctx, 'fonte'), label(ctx, 'data')], rows)}`,
  )}`;
}

/** Two lists that help decide: what shows that the pattern already pays off, and what shows that it does not yet. */
function sinaisDoPadrao(ctx: Ctx, d: Record<string, unknown>): Html {
  const s = d.sinais as { compensa: string[]; nao_compensa: string[] } | undefined;
  if (!s) return html``;
  return section(
    label(ctx, 'sinais'),
    html`<h3>${ctx.t('sinais.compensa')}</h3>${val(ctx, s.compensa)}<h3>${ctx.t('sinais.nao_compensa')}</h3>${val(ctx, s.nao_compensa)}`,
  );
}

function padrao(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  return html`${facts(ctx, d, CAMPOS.padrao.facts)}${conceitual(ctx, d)}${section(label(ctx, 'tradeoffs'), val(ctx, d.tradeoffs))}${section(
    label(ctx, 'consequencias'),
    val(ctx, d.consequencias),
  )}${sinaisDoPadrao(ctx, d)}${section(label(ctx, 'variacoes'), variacoesLigadas(ctx, d.variacoes))}${relations(ctx, d, CAMPOS.padrao.rels)}`;
}

function antipadrao(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  return html`${['sintomas', 'causas', 'consequencias', 'saida'].map((k) =>
    section(k === 'saida' ? ctx.t('antipadrao.saida') : label(ctx, k), val(ctx, d[k])),
  )}${facts(ctx, d, CAMPOS.antipadrao.facts)}${relations(ctx, d, CAMPOS.antipadrao.rels)}`;
}

function implementacao(ctx: Ctx, d: Record<string, unknown>): Html {
  const impl = d.implementacao as Record<string, unknown> | undefined;
  if (!impl) return html``;
  return section(
    label(ctx, 'implementacao'),
    dl(['linguagemReferencia', 'versao', 'bibliotecaPadrao', 'casosDeBorda'].map((k) => [label(ctx, k), val(ctx, impl[k], k)] as [string, Html])),
  );
}

/** A complexity cell: the "does not apply" marker in the reader's language, else the value as text. */
const celula = (ctx: Ctx, v: unknown): Html => html`${v === 'não se aplica' ? ctx.t('notApplicable') : String(v)}`;

function algoritmo(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const c = (d.complexidade ?? {}) as Record<string, string>;
  const cx = table(
    [ctx.t('col.measure'), ctx.t('col.value')],
    (['tempoMelhor', 'tempoMedio', 'tempoPior', 'memoria'] as const).map((k) => [celula(ctx, label(ctx, k)), celula(ctx, c[k])]),
    'complexity',
  );
  return html`${facts(ctx, d, CAMPOS.algoritmo.facts)}${section(
    ctx.t('s.complexity'),
    html`${cx}${c.observacao && html`<p class="muted">${inline(ctx, c.observacao)}</p>`}`,
  )}${section(label(ctx, 'preCondicoes'), val(ctx, d.preCondicoes))}${section(label(ctx, 'limitacoes'), val(ctx, d.limitacoes))}${section(
    label(ctx, 'exemplosDeUso'),
    val(ctx, d.exemplosDeUso),
  )}${conceitual(ctx, d)}${implementacao(ctx, d)}${relations(ctx, d, CAMPOS.algoritmo.rels)}`;
}

function estrutura(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const ops = Array.isArray(d.operacoes) ? (d.operacoes as Array<Record<string, string>>) : [];
  const cell = (v: string | undefined) => celula(ctx, v ?? '');
  const opsTable = table(
    [ctx.t('col.operation'), ctx.t('col.best'), ctx.t('col.average'), ctx.t('col.worst'), label(ctx, 'observacao')],
    ops.map((o) => [html`${String(o.nome)}`, cell(o.melhor), cell(o.medio), cell(o.pior), o.observacao ? inline(ctx, o.observacao) : html``]),
    'complexity',
  );
  return html`${facts(ctx, d, CAMPOS['estrutura-de-dados'].facts)}${section(label(ctx, 'operacoes'), opsTable)}${section(
    label(ctx, 'propriedades'),
    val(ctx, d.propriedades),
  )}${section(label(ctx, 'tradeoffs'), val(ctx, d.tradeoffs))}${section(label(ctx, 'casosDeBorda'), val(ctx, d.casosDeBorda))}${section(
    label(ctx, 'exemplosDeUso'),
    val(ctx, d.exemplosDeUso),
  )}${conceitual(ctx, d)}${implementacao(ctx, d)}${relations(ctx, d, CAMPOS['estrutura-de-dados'].rels)}`;
}

type ChecklistItem = { id: string; dominio: string; titulo: string; verificacao: string; nivel: string };

function checklistHtml(ctx: Ctx, items: ChecklistItem[]): Html {
  const groups = groupBy(items, (i) => i.dominio, ctx.locale);
  return juntar(
    groups.map(
      ([dominio, list]) =>
        html`<h3>${dominio}</h3><ul class="checklist">${list.map(
          (i) =>
            html`<li><label><input type="checkbox" aria-describedby="chk-${i.id}"> <strong>${i.titulo}</strong></label><span class="badge ${
              i.nivel === 'essencial' ? 'badge-strong' : ''
            }">${ctx.t(`level.${i.nivel}`)}</span><p id="chk-${i.id}" class="muted">${i.verificacao}</p></li>`,
        )}</ul>`,
    ),
  );
}

function stack(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const slots = Array.isArray(d.slots) ? (d.slots as Array<Record<string, unknown>>) : [];
  const tier = (v: unknown): Html => (Array.isArray(v) && v.length ? html`<ul>${(v as string[]).map((x) => html`<li>${inline(ctx, x)}</li>`)}</ul>` : html``);
  // The three tier columns are recommendation seals: hidden with the others (spec recomendacao-e-selos, D18).
  const comSelos = selosVisiveis();
  const slotTable = table(
    [
      label(ctx, 'papel'),
      label(ctx, 'categoria'),
      label(ctx, 'necessario'),
      ...(comSelos ? [label(ctx, 'maisBarata'), label(ctx, 'custoBeneficio'), label(ctx, 'qualidadeMaxima')] : []),
      label(ctx, 'lacuna'),
    ],
    slots.map((s) => [
      html`${String(s.papel)}`,
      inline(ctx, String(s.categoria)),
      s.necessario === 'sempre'
        ? html`${ctx.t('stack.sempre')}`
        : html`${inline(ctx, String(s.quando))}${Array.isArray(s.padroes) && s.padroes.length > 0 ? linkList(ctx, s.padroes) : null}`,
      ...(comSelos ? [tier(s.maisBarata), tier(s.custoBeneficio), tier(s.qualidadeMaxima)] : []),
      s.lacuna ? inline(ctx, String(s.lacuna)) : html``,
    ]),
  );
  const cond = (d.condicoes ?? {}) as Record<string, Record<string, unknown>>;
  const condHtml = Object.entries(cond).map(
    ([axis, e]) =>
      html`<article class="axis"><h3>${ctx.t(`axis.${axis}`)}</h3><h4>${label(ctx, 'favorece')}</h4>${val(ctx, e.favorece)}<h4>${label(ctx, 'contra')}</h4>${val(
        ctx,
        e.contra,
      )}${Array.isArray(e.preferir) && e.preferir.length > 0 && html`<h4>${label(ctx, 'preferir')}</h4>${linkList(ctx, e.preferir)}${e.porque ? html`<p>${inline(ctx, String(e.porque))}</p>` : null}`}${
        e.semAlternativa ? html`<p class="muted">${inline(ctx, String(e.semAlternativa))}</p>` : null
      }</article>`,
  );
  const inst = Array.isArray(d.instancias) ? (d.instancias as Array<Record<string, unknown>>) : [];
  const instHtml = inst.map(
    (i) =>
      html`<article class="variant"><h3>${String(i.nome)}</h3>${i.descricao ? html`<p>${inline(ctx, String(i.descricao))}</p>` : null}${
        Array.isArray(i.linguagens) && html`<p class="muted">${label(ctx, 'linguagens')}: ${(i.linguagens as string[]).join(', ')}</p>`
      }${Array.isArray(i.ferramentas) && i.ferramentas.length > 0 && linkList(ctx, i.ferramentas)}</article>`,
  );
  const others = Array.isArray(d.outrosArquetipos) ? (d.outrosArquetipos as Array<Record<string, string>>) : [];
  const othersHtml = others.length
    ? html`<ul class="links">${others.map((o) => html`<li>${inline(ctx, o.stack as string)}: ${inline(ctx, o.quando as string)}</li>`)}</ul>`
    : html``;
  const base = ctx.data<{ itens: ChecklistItem[]; base_ia: ChecklistItem[] }>('checklist-base.json');
  const own = Array.isArray(d.checklist) ? (d.checklist as ChecklistItem[]) : [];
  const baseItems = d.dominio === 'ia' ? [...base.itens, ...base.base_ia] : base.itens;
  return html`${facts(ctx, d, CAMPOS.stack.facts)}${conceitual(ctx, d)}${section(
    ctx.t('s.slots'),
    html`<p class="muted">${ctx.t('s.slots.hint')}</p>${slotTable}`,
  )}${section(ctx.t('s.conditions'), html`<p class="muted">${ctx.t('s.conditions.hint')}</p>${condHtml}`)}${section(
    label(ctx, 'instancias'),
    juntar(instHtml),
  )}${section(label(ctx, 'outrosArquetipos'), othersHtml)}${section(
    ctx.t('s.setup'),
    html`<p class="muted">${ctx.t('s.setup.hint')}</p>${own.length > 0 && html`<h3>${ctx.t('s.setup.own')}</h3>${checklistHtml(ctx, own)}`}<h3>${ctx.t(
      's.setup.base',
    )}</h3>${checklistHtml(ctx, baseItems)}`,
    'setup',
  )}${section(label(ctx, 'variacoes'), variacoesLigadas(ctx, d.variacoes))}${relations(ctx, d, CAMPOS.stack.rels)}`;
}

function guia(ctx: Ctx, page: Page): { html: Html; diagrams: number } {
  const d = page.entity.data;
  const views = visoesDoGuia(d, false, true).filter((v) => v.visao === 'visao' || v.visao === 'completo');
  const diagrams = views.map((v) => diagram(ctx, `${page.id}.${v.visao}`, ctx.t(`view.${v.visao}`), v.mmd));
  const perguntas = Array.isArray(d.perguntasDecisao) ? (d.perguntasDecisao as Array<Record<string, string>>) : [];
  const passos = Array.isArray(d.passos) ? (d.passos as Array<Record<string, unknown>>) : [];
  const como = Array.isArray(d.comoFazerHoje) ? (d.comoFazerHoje as Array<Record<string, unknown>>) : [];
  const comoHtml = como.map(
    (b) =>
      html`<article class="variant"><h3>${String(b.passo)}${b.variante ? html` <span class="muted">(${String(b.variante)})</span>` : null}</h3><pre><code>${(
        b.comandos as string[]
      ).join('\n')}</code></pre><p class="muted">${label(ctx, 'versaoTestada')}: ${String(b.versaoTestada)}; ${label(ctx, 'dataVerificacao')}: ${String(
        b.dataVerificacao,
      )}; ${ext(String(b.fonteUrl), ctx.t('source'))}</p></article>`,
  );
  const corpo = html`${facts(ctx, d, CAMPOS['guia-pratico'].facts)}${section(label(ctx, 'preRequisitos'), val(ctx, d.preRequisitos))}${section(
    ctx.t('s.diagrams'),
    html`<p class="muted">${ctx.t('s.diagrams.hint')}</p>${diagrams}`,
    'diagrams',
  )}${section(label(ctx, 'perguntasDecisao'), perguntas.length ? html`<ol>${perguntas.map((q) => html`<li>${String(q.pergunta)}</li>`)}</ol>` : html``)}${section(
    label(ctx, 'passos'),
    passos.length
      ? html`<ol class="steps">${passos.map(
          (p) =>
            html`<li><strong>${String(p.titulo)}</strong><p>${String(p.descricao)}</p><p class="muted">${label(ctx, 'verificacao')}: ${String(p.verificacao)}</p></li>`,
        )}</ol>`
      : html``,
  )}${section(label(ctx, 'comoFazerHoje'), juntar(comoHtml))}${section(label(ctx, 'armadilhas'), val(ctx, d.armadilhas))}${section(
    label(ctx, 'validacao'),
    val(ctx, d.validacao),
  )}${conceitual(ctx, d)}${section(label(ctx, 'variacoes'), variacoesLigadas(ctx, d.variacoes))}${relations(ctx, d, CAMPOS['guia-pratico'].rels)}`;
  return { html: corpo, diagrams: views.length };
}

function licenca(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const list = (k: string) => section(label(ctx, k), val(ctx, d[k], k));
  const spdx = String(d.spdx ?? '');
  const tools = ctx.index
    .ofTipo('ferramenta')
    .filter((p) => Array.isArray(p.entity.data.licenca) && (p.entity.data.licenca as string[]).includes(spdx))
    .sort((x, y) => x.nome.localeCompare(y.nome, ctx.locale));
  return html`${licenseNotice(ctx)}${facts(ctx, d, CAMPOS.licenca.facts)}${list('permissoes')}${list('condicoes')}${list('limitacoes')}${list(
    'compatibilidade',
  )}${list('quando_usar')}${list('quando_evitar')}${
    tools.length > 0 &&
    section(
      label(ctx, 'ferramentas'),
      html`<ul class="cards link-cards">${tools.map((p) => html`<li class="card-link">${anchor(ctx, p)}${cardText(p)}</li>`)}</ul>`,
      'rel',
    )
  }${relations(ctx, d, CAMPOS.licenca.rels)}`;
}

/**
 * Company note: the facts and relations, plus the job titles it publishes in a public career ladder (spec
 * cargos-e-carreira, R4), each with the level names as the company writes them and the source with its date.
 */
function empresa(ctx: Ctx, page: Page): Html {
  const d = page.entity.data;
  const cargos = Array.isArray(d.cargos) ? (d.cargos as Array<{ cargo: string; niveisPublicados?: string[]; fonte: string; acesso: string }>) : [];
  const linhas = cargos.map(
    (c) =>
      html`<tr><td>${inline(ctx, c.cargo)}</td><td>${(c.niveisPublicados ?? []).join(', ')}</td><td><a href="${c.fonte}" rel="noopener">${new URL(c.fonte).hostname}</a> <span class="muted">(${c.acesso})</span></td></tr>`,
  );
  const tabela = linhas.length
    ? html`<div class="table-wrap"><table><thead><tr><th>${ctx.t('tipo.cargo')}</th><th>${ctx.t('empresa.niveisPublicados')}</th><th>${ctx.t('empresa.fonteDaEscada')}</th></tr></thead><tbody>${linhas}</tbody></table></div>`
    : html``;
  type Processo = { titulo: string; etapas: string[]; fonte: string; publicadoEm?: string; acesso: string };
  const processos = Array.isArray(d.processoSeletivo) ? (d.processoSeletivo as Processo[]) : [];
  const processoHtml = processos.length
    ? html`<div class="table-wrap"><table><thead><tr><th>${ctx.t('empresa.processo')}</th><th>${ctx.t('empresa.etapas')}</th><th>${ctx.t('empresa.fonteDaEscada')}</th></tr></thead><tbody>${processos.map(
        (p) =>
          html`<tr><td>${p.titulo}</td><td>${juntar(
            p.etapas.map((w) => inline(ctx, w)),
            ', ',
          )}</td><td><a href="${p.fonte}" rel="noopener">${new URL(p.fonte).hostname}</a> <span class="muted">(${p.publicadoEm ? `${ctx.t('selecao.publicadoEm')} ${p.publicadoEm}, ` : ''}${ctx.t('selecao.acesso')} ${p.acesso})</span></td></tr>`,
      )}</tbody></table></div>`
    : html``;
  return html`${facts(ctx, d, CAMPOS.empresa.facts)}${relations(ctx, d, CAMPOS.empresa.rels)}${section(ctx.t('empresa.cargosPublicados'), tabela)}${section(
    ctx.t('empresa.processoSeletivo'),
    processoHtml,
  )}`;
}

export const NOTAS_CATALOG: NotasPorTipo = {
  ferramenta: { campos: CAMPOS.ferramenta, corpo: ferramenta },
  categoria: { campos: CAMPOS.categoria, corpo: categoria },
  'caso-de-uso': { campos: CAMPOS['caso-de-uso'], corpo: casoDeUso },
  empresa: { campos: CAMPOS.empresa, corpo: empresa },
  modelo: { campos: CAMPOS.modelo },
  benchmark: { campos: CAMPOS.benchmark, corpo: benchmark },
  funcionalidade: { campos: CAMPOS.funcionalidade },
  padrao: { campos: CAMPOS.padrao, corpo: padrao },
  antipadrao: { campos: CAMPOS.antipadrao, corpo: antipadrao },
  algoritmo: { campos: CAMPOS.algoritmo, corpo: algoritmo },
  'estrutura-de-dados': { campos: CAMPOS['estrutura-de-dados'], corpo: estrutura },
  stack: { campos: CAMPOS.stack, corpo: stack },
  'guia-pratico': { campos: CAMPOS['guia-pratico'], corpo: guia },
  licenca: { campos: CAMPOS.licenca, corpo: licenca },
  hub: { campos: CAMPOS.hub },
  abordagem: { campos: CAMPOS.abordagem, corpo: notaConceitual },
  skill: {
    campos: CAMPOS.skill,
    corpo: (ctx, page, c) => html`${facts(ctx, page.entity.data, c.facts)}${relations(ctx, page.entity.data, c.rels)}${conceitual(ctx, page.entity.data)}`,
  },
};

/** Closing section of every note: the table rows that declare the page as a use case or pattern. */
export { declaredRows as linhasQueDeclaram };
