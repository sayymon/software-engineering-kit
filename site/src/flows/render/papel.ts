// SPDX-License-Identifier: MIT
// Role page (spec experiencia-por-papel, Requirement 2): answers "what do I do" before the list of backlinks. Built at build time,
// so it works without JavaScript and prints as a linear list. Steps and order come from lib/flows/papel, as in the flow page.
import { parseWikilinks } from '@lib/common/wikilinks';
import { gerarGrafo } from '@lib/flows/graph';
import { idDoGuiaDoPapel, type Passo, passosDosPapeis } from '@lib/flows/papel';
import type { Page } from '@lib/kit';
import type { Ctx } from '../../common/render/util';
import { type Campos, facts, relations } from '../../common/render/entity';
import { html, type Html, juntar } from '../../common/render/html';
import { flowJson } from './api';

interface PorDemanda {
  pagina: Page;
  passos: Passo[];
  nomes: (ids: readonly { id: string }[]) => string[];
}

const memoria = new WeakMap<object, Array<{ pagina: Page; fluxo: ReturnType<typeof flowJson>; grafo: ReturnType<typeof gerarGrafo> }>>();

/** Flows of every demand, in the guide order, computed once per content index (role pages and demand pages read them). */
function fluxos(ctxDaPagina: Ctx) {
  let lista = memoria.get(ctxDaPagina.index);
  if (!lista) {
    // One reading of the guide for every demand: `doc()` may load it again on each call.
    const doc = ctxDaPagina.doc();
    const ctx: Ctx = { ...ctxDaPagina, doc: () => doc };
    const ordem = ((ctx.index.byId.get('comum')?.entity.data.ordem_das_demandas as unknown[] | undefined) ?? []).map(String);
    const posicao = (id: string): number => ordem.indexOf(id) + 1 || ordem.length + 1;
    lista = ctx.index
      .ofTipo('demanda')
      .filter((p) => p.entity.data.biblioteca !== true && Array.isArray(p.entity.data.raias))
      .sort((a, b) => posicao(a.id) - posicao(b.id))
      .map((pagina) => ({ pagina, fluxo: flowJson(ctx, pagina), grafo: gerarGrafo(ctx.doc(), pagina.id) }));
    memoria.set(ctx.index, lista);
  }
  return lista;
}

function porDemanda(ctx: Ctx, papel: string): PorDemanda[] {
  return fluxos(ctx).map(({ pagina, fluxo, grafo }) => ({
    pagina,
    passos: passosDosPapeis(fluxo, grafo, new Set([papel])),
    nomes: (ids) => ids.map((d) => fluxo.dados[d.id]?.nome ?? d.id),
  }));
}

const comPasso = new WeakMap<object, Map<string, Array<{ pagina: Page; n: number }>>>();

/** Demands where each role that has no step in `demandaId` does have some, for the suggestion of the role lens (Requirement 3). */
export function outrasDemandas(ctx: Ctx, demandaId: string): Record<string, Array<{ nome: string; url: string; n: number }>> {
  let mapa = comPasso.get(ctx.index);
  if (!mapa) {
    mapa = new Map();
    for (const papel of ctx.index.ofTipo('papel').map((p) => idDoGuiaDoPapel(p.id))) {
      const lista = porDemanda(ctx, papel).flatMap((x) => (x.passos.length ? [{ pagina: x.pagina, n: x.passos.length }] : []));
      if (lista.length) mapa.set(papel, lista);
    }
    comPasso.set(ctx.index, mapa);
  }
  return Object.fromEntries(
    [...mapa]
      .filter(([, lista]) => !lista.some((x) => x.pagina.id === demandaId))
      .map(([papel, lista]) => [papel, lista.map((x) => ({ nome: x.pagina.nome, url: `${ctx.href(x.pagina.route)}#papel=${papel}`, n: x.n }))]),
  );
}

/** Role by demand matrix of the roles index (Requirement 2): how many steps each role has, each count linked to its list in the flow. */
export function matrizDePapeis(ctx: Ctx): Html {
  const todos = ctx.index.ofTipo('papel').sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const linhas = todos.map((pagina) => {
    const papel = idDoGuiaDoPapel(pagina.id);
    return { pagina, papel, celulas: porDemanda(ctx, papel).map((x) => ({ demanda: x.pagina, n: x.passos.length })) };
  });
  const com = linhas.filter((l) => l.celulas.some((c) => c.n > 0));
  const sem = linhas.filter((l) => !com.includes(l));
  const demandas = com[0]?.celulas.map((c) => c.demanda) ?? [];
  if (!demandas.length) return html``;
  return html`<section class="papel-matriz"><h2 id="papel-por-demanda">${ctx.t('papel.matriz')}</h2><p class="muted">${ctx.t(
    'papel.matriz.dica',
  )}</p><div class="table-wrap" role="region" aria-labelledby="papel-por-demanda" tabindex="0"><table><thead><tr><th scope="col">${ctx.t(
    'tipo.demanda',
  )}</th>${com.map((l) => html`<th scope="col"><a href="${ctx.href(l.pagina.route)}">${l.pagina.nome}</a></th>`)}</tr></thead><tbody>${demandas.map(
    (d, i) =>
      html`<tr><th scope="row"><a href="${ctx.href(d.route)}">${d.nome}</a></th>${com.map((l) => {
        const n = l.celulas[i]!.n;
        return n
          ? html`<td><a href="${ctx.href(d.route)}#papel=${l.papel}&vista=passos" aria-label="${ctx.t('papel.matriz.celula', { papel: l.pagina.nome, demanda: d.nome, n })}">${n}</a></td>`
          : html`<td class="muted">0</td>`;
      })}</tr>`,
  )}</tbody></table></div>${sem.length > 0 && html`<p class="muted">${ctx.t('papel.matriz.sem')}: ${sem.map((l) => l.pagina.nome).join(', ')}.</p>`}</section>`;
}

/** "AI and your role" (spec ia-e-carreira-por-papel, task 5): the role page only links to the note of the role, without repeating it. */
export function iaDoPapel(ctx: Ctx, papel: string): Html {
  const nota = ctx.index.ofTipo('ia_no_papel').find((n) => n.entity.data.papel === papel);
  if (!nota) return html``;
  return html`<section><h2 id="ia-e-o-seu-papel">${ctx.t('ia.secaoDoPapel')}</h2><p><a href="${ctx.href(nota.route)}">${ctx.t('ia.verNoPapel')}</a></p></section>`;
}

export function corpoDoPapel(ctx: Ctx, page: Page, campos: Campos): Html {
  const d = page.entity.data;
  const papel = idDoGuiaDoPapel(page.id);
  const demandas = porDemanda(ctx, papel);
  const com = demandas.filter((x) => x.passos.length);
  const sem = demandas.filter((x) => !x.passos.length);
  const unicos = (listas: string[][]): string[] => [...new Set(listas.flat())].sort((a, b) => a.localeCompare(b, ctx.locale));
  const recebe = unicos(com.flatMap((x) => x.passos.map((p) => x.nomes(p.entradas))));
  const entrega = unicos(com.flatMap((x) => x.passos.map((p) => x.nomes(p.saidas))));
  const maisPassos = new Set([...com].sort((a, b) => b.passos.length - a.passos.length).slice(0, 3));
  const link = (x: PorDemanda, passo?: string): string =>
    `${ctx.href(x.pagina.route)}#${passo ? `no=${passo}&` : ''}papel=${papel}${passo ? '' : '&vista=passos'}`;
  const item = (x: PorDemanda, p: Passo): Html =>
    html`<li><a href="${link(x, p.id)}">${p.rotulo}</a> <span class="muted">${ctx.t(p.decide ? 'flow.passos.decide' : `flow.lente.${p.letra}`)}</span></li>`;
  return html`${facts(ctx, d, campos.facts)}<section class="papel-passos"><h2 id="meus-passos">${ctx.t(
    'papel.passos',
  )}</h2>${com.length === 0 && html`<p>${ctx.t('papel.sem_passos')}</p>`}${juntar(
    com.map(
      (x) =>
        html`<details${maisPassos.has(x) && html` open`}><summary>${x.pagina.nome} <span class="count">${x.passos.length}</span></summary><p><a href="${link(x)}">${ctx.t(
          'papel.ver_no_fluxo',
        )}</a></p><ol>${x.passos.map((p) => item(x, p))}</ol></details>`,
    ),
  )}${com.length > 0 && sem.length > 0 && html`<p class="muted">${ctx.t('papel.sem_passos_em')}: ${sem.map((x) => x.pagina.nome).join(', ')}.</p>`}</section>${
    (recebe.length > 0 || entrega.length > 0) &&
    html`<section><h2 id="recebo-e-entrego">${ctx.t('papel.recebe_entrega')}</h2><details><summary>${ctx.t('flow.mapa.recebe')} <span class="count">${recebe.length}</span></summary><p>${recebe.join(
      ', ',
    )}</p></details><details><summary>${ctx.t('flow.mapa.entrega')} <span class="count">${entrega.length}</span></summary><p>${entrega.join(', ')}</p></details></section>`
  }${iaDoPapel(ctx, papel)}${relations(ctx, d, campos.rels)}`;
}

/**
 * Tools of the categories the role's steps cite (spec experiencia-por-papel, Requirements 2 and 6), grouped by the catalog category
 * (the flow category when it has none), with a selector to see one at a time. Derived at build time, never declared on the tool.
 */
export function ferramentasDoPapel(ctx: Ctx, page: Page): Html {
  const papel = idDoGuiaDoPapel(page.id);
  const executa = (r: { R: string[]; A: string[] }): boolean => r.R.includes(papel) || r.A.includes(papel);
  const grupos = new Map<string, { nome: string; url: string | null; ferramentas: Map<string, { nome: string; url: string | null }> }>();
  for (const { fluxo } of fluxos(ctx)) {
    for (const no of fluxo.nos) {
      const partes = [no, ...no.subtarefas].filter((x) => executa(x.raci));
      for (const c of partes.flatMap((x) => x.categorias ?? [])) {
        const chave = c.catalogo?.id ?? c.id;
        const grupo = grupos.get(chave) ?? { nome: c.catalogo?.nome ?? c.nome, url: c.catalogo?.url ?? c.url, ferramentas: new Map() };
        for (const f of c.ferramentas ?? []) grupo.ferramentas.set(f.id, f);
        grupos.set(chave, grupo);
      }
    }
  }
  for (const f of ctx.index.ofTipo('ferramenta')) {
    const categorias = Array.isArray(f.entity.data.categorias) ? f.entity.data.categorias : [];
    for (const raw of categorias) grupos.get(parseWikilinks(String(raw))[0]?.id ?? '')?.ferramentas.set(f.id, { nome: f.nome, url: ctx.href(f.route) });
  }
  const porNome = (a: { nome: string }, b: { nome: string }): number => a.nome.localeCompare(b.nome, ctx.locale);
  const lista = [...grupos].filter(([, g]) => g.ferramentas.size).sort(([, a], [, b]) => porNome(a, b));
  if (!lista.length) return html``;
  return html`<section data-ferramentas-do-papel><h2 id="ferramentas-que-uso">${ctx.t('papel.ferramentas')}</h2><p class="papel-filtro" data-filtro hidden><label for="papel-categoria">${ctx.t(
    'papel.categoria',
  )}</label> <select id="papel-categoria"><option value="">${ctx.t('papel.categoria.todas')} (${lista.length})</option>${lista.map(
    ([id, g]) => html`<option value="${id}">${g.nome} (${g.ferramentas.size})</option>`,
  )}</select></p><ul class="cards papel-cards">${lista.map(
    ([id, g]) =>
      html`<li class="card-solto" data-categoria="${id}"><h3>${g.url ? html`<a href="${g.url}">${g.nome}</a>` : g.nome}</h3><ul>${[...g.ferramentas.values()]
        .sort(porNome)
        .map((f) => html`<li>${f.url ? html`<a href="${f.url}">${f.nome}</a>` : f.nome}</li>`)}</ul></li>`,
  )}</ul></section>`;
}

/** Cards in the style of the Skills ones: name, what it is and, when it comes from the flows, in how many steps of the role. */
function cartoes(ctx: Ctx, id: string, titulo: string, itens: Array<{ pagina: Page; passos?: number }>, dica?: string): Html {
  if (!itens.length) return html``;
  const ordenados = [...itens].sort((a, b) => (b.passos ?? 0) - (a.passos ?? 0) || a.pagina.nome.localeCompare(b.pagina.nome, ctx.locale));
  return html`<section><h2 id="${id}">${titulo}</h2>${dica && html`<p class="muted">${dica}</p>`}<ul class="cards papel-cards">${ordenados.map(
    ({ pagina, passos }) => {
      const d = String(pagina.entity.data.descricao ?? '');
      return html`<li class="card-link"><a href="${ctx.href(pagina.route)}">${pagina.nome}</a>${d && html`<span class="muted">${d.length > 160 ? `${d.slice(0, 157)}...` : d}</span>`}${
        passos !== undefined && html`<span class="count">${ctx.t('papel.em_passos', { n: passos })}</span>`
      }</li>`;
    },
  )}</ul></section>`;
}

/**
 * Techniques, what to study and rites of the role, in that order. "What to study" lists the journeys, certifications and cargos that
 * declare the role: nothing is guessed for the ones that do not.
 */
export function aprendizadoDoPapel(ctx: Ctx, page: Page): Html {
  const papel = idDoGuiaDoPapel(page.id);
  const executa = (r: { R: string[]; A: string[] }): boolean => r.R.includes(papel) || r.A.includes(papel);
  const tecnicas = new Map<string, Set<string>>();
  const ritos = new Map<string, Set<string>>();
  for (const { fluxo } of fluxos(ctx)) {
    const meus = new Set<string>();
    for (const no of fluxo.nos) {
      for (const parte of [no, ...no.subtarefas].filter((x) => executa(x.raci))) {
        meus.add(parte.id);
        for (const t of parte.tecnicas) tecnicas.set(t.id, (tecnicas.get(t.id) ?? new Set()).add(parte.id));
      }
    }
    for (const [id, rito] of Object.entries(fluxo.ritos)) {
      for (const no of rito.nos.filter((n) => meus.has(n))) ritos.set(id, (ritos.get(id) ?? new Set()).add(no));
    }
  }
  const comPagina = (mapa: Map<string, Set<string>>) =>
    [...mapa].flatMap(([id, passos]) => {
      const pagina = ctx.index.byId.get(id);
      return pagina ? [{ pagina, passos: passos.size }] : [];
    });
  /** Notes of a tipo that declare this role in `papeis`. */
  const doPapel = (tipo: string) =>
    ctx.index
      .ofTipo(tipo)
      .filter((p) =>
        (Array.isArray(p.entity.data.papeis) ? p.entity.data.papeis : []).some((w) => idDoGuiaDoPapel(parseWikilinks(String(w))[0]?.id ?? '') === papel),
      )
      .map((pagina) => ({ pagina }));
  const estudo: Array<[string, string, Array<{ pagina: Page }>]> = [
    ['jornadas-do-papel', 'papel.estudar.jornadas', doPapel('jornada')],
    ['certificacoes-do-papel', 'papel.estudar.certificacoes', doPapel('certificacao')],
    ['formacoes-do-papel', 'papel.estudar.formacoes', doPapel('formacao')],
    ['cargos-do-papel', 'papel.estudar.cargos', doPapel('cargo')],
  ];
  return html`${cartoes(ctx, 'tecnicas-do-papel', ctx.t('papel.tecnicas'), comPagina(tecnicas))}${
    estudo.some(([, , itens]) => itens.length) && html`<h2 id="o-que-estudar">${ctx.t('papel.estudar')}</h2><p class="muted">${ctx.t('papel.estudar.dica')}</p>`
  }${estudo.map(([id, chave, itens]) => cartoes(ctx, id, ctx.t(chave), itens))}${cartoes(ctx, 'ritos-do-papel', ctx.t('papel.ritos'), comPagina(ritos))}`;
}
