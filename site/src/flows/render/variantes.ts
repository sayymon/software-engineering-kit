// SPDX-License-Identifier: MIT
// Axes of variants of a demand (spec variantes-e-fluxos-3d) in its menu: one field per axis, the data the client calculates with and,
// for a page without JavaScript, every rule as text. The guide has no overlay, so only the names of axes and options are translated.
import { declaradoNaDemanda } from '@lib/flows/caminho';
import type { Condicao } from '@lib/flows/contexto';
import { comRotulosLegiveis, gerarGrafo } from '@lib/flows/graph';
import { alvosDoDelta, type Delta, type EixoDeVariante, type RegraDeConflito } from '@lib/flows/variantes';
import { type Html, html, juntar, raw } from '../../common/render/html';
import type { Ctx } from '../../common/render/util';

type No = { id: string; indispensavel?: string; subtarefas?: Array<{ id: string; quando?: Condicao }> };
type Demanda = Parameters<typeof declaradoNaDemanda>[0] & { id: string; eixos_aceitos?: string[] };
interface Guia {
  demandas: Demanda[];
  decisoes: No[];
  eixos_de_variante?: EixoDeVariante[];
  conflitos_de_variantes?: RegraDeConflito[];
}

/** The axes the demand accepts, in its order. Empty for a demand without variants. */
export function eixosDaDemanda(ctx: Ctx, demandaId: string): EixoDeVariante[] {
  const doc = ctx.doc() as unknown as Guia;
  const aceitos = doc.demandas.find((d) => d.id === demandaId)?.eixos_aceitos ?? [];
  return aceitos.flatMap((id) => doc.eixos_de_variante?.filter((e) => e.id === id) ?? []);
}

const nomeDoEixo = (ctx: Ctx, e: EixoDeVariante): string => ctx.t(`flow.eixo.${e.id}`);
const nomeDaOpcao = (ctx: Ctx, e: EixoDeVariante, opcao: string): string => ctx.t(`flow.eixo.${e.id}.${opcao}`);

/** The axes with their names in the language of the page and the rules between their options, as the page and the API give them. */
export function variantesDaDemanda(ctx: Ctx, eixos: readonly EixoDeVariante[]): { eixos: EixoDeVariante[]; conflitos: RegraDeConflito[] } {
  const origens = new Set(eixos.flatMap((e) => e.opcoes.map((o) => `${e.id}:${o.id}`)));
  return {
    eixos: eixos.map((e) => ({ ...e, nome: nomeDoEixo(ctx, e), opcoes: e.opcoes.map((o) => ({ ...o, nome: nomeDaOpcao(ctx, e, o.id) })) })),
    conflitos: ((ctx.doc() as unknown as Guia).conflitos_de_variantes ?? []).filter((r) => r.opcoes.every((o) => origens.has(o))),
  };
}

/** One field per axis: a list for one option, checkboxes for several. */
export function camposDosEixos(ctx: Ctx, eixos: readonly EixoDeVariante[]): Html {
  const campos = eixos.map((e) =>
    e.selecao === 'uma'
      ? html`<div data-eixo="${e.id}"><label>${nomeDoEixo(ctx, e)} <select name="${e.id}" autocomplete="off"><option value="">${ctx.t(
          'flow.contexto.escolha',
        )}</option>${e.opcoes.map((o) => html`<option value="${o.id}">${nomeDaOpcao(ctx, e, o.id)}</option>`)}</select></label></div>`
      : html`<fieldset data-eixo="${e.id}"><legend>${nomeDoEixo(ctx, e)}</legend><div class="contexto__opcoes">${e.opcoes.map(
          (o) => html`<label><input type="checkbox" name="${e.id}" value="${o.id}" autocomplete="off"> ${nomeDaOpcao(ctx, e, o.id)}</label>`,
        )}</div></fieldset>`,
  );
  return html`<form data-eixos-form hidden>${campos}</form>`;
}

/** Everything the client needs to apply the variants to the graph it already has. */
export function dadosDasVariantes(ctx: Ctx, demandaId: string, eixos: readonly EixoDeVariante[]): Html {
  const doc = ctx.doc() as unknown as Guia;
  const grafo = gerarGrafo(ctx.doc() as Parameters<typeof gerarGrafo>[0], demandaId);
  const doFluxo = new Set(grafo.nos.map((n) => n.id));
  const nos = doc.decisoes.filter((n) => doFluxo.has(n.id));
  const { eixos: comNomes, conflitos: regras } = variantesDaDemanda(ctx, eixos);
  const preenchidas = new Set(eixos.flatMap((e) => e.opcoes.flatMap((o) => Object.keys(o.preenche ?? {}))));
  const subtarefas = nos
    .flatMap((n) => n.subtarefas ?? [])
    .flatMap((s) => ((s.quando?.todos ?? s.quando?.algum ?? []).some((t) => preenchidas.has(t.var)) ? [[s.id, s.quando] as const] : []));
  const fontes = [...new Set([...regras, ...eixos.flatMap((e) => e.opcoes.flatMap((o) => o.deltas))].flatMap((d) => d.fontes))].flatMap((id) => {
    const p = ctx.index.byId.get(id);
    return p ? [[id, { nome: p.nome, url: ctx.href(p.route) }] as const] : [];
  });
  const dados = {
    eixos: comNomes,
    regras,
    indispensaveis: nos.filter((n) => n.indispensavel).map((n) => n.id),
    fontes: Object.fromEntries(fontes),
    subtarefas: Object.fromEntries(subtarefas),
    caminho: declaradoNaDemanda(doc.demandas.find((d) => d.id === demandaId)),
  };
  return html`<script type="application/json" data-variantes-dados>${raw(JSON.stringify(dados).replace(/</g, '\\u003c'), 'json-em-script')}</script>`;
}

/** The rules as text, one block per option, for a page without JavaScript. */
export function regrasDasVariantes(ctx: Ctx, demandaId: string, eixos: readonly EixoDeVariante[]): Html {
  const grafo = comRotulosLegiveis(gerarGrafo(ctx.doc() as Parameters<typeof gerarGrafo>[0], demandaId));
  const rotulo = new Map(grafo.nos.map((n) => [n.id, n.rotulo]));
  const saida = (de: string, para: string): string =>
    grafo.transicoes?.find((t) => t.origem === de && t.destino === para)?.rotulo || (rotulo.get(para) ?? para);
  const efeito = (d: Delta): string => {
    if ('responde' in d) return `${ctx.t('flow.variantes.resposta')}: ${saida(d.responde, d.segue_por)}`;
    if ('remove' in d) return ctx.t('flow.variantes.sai');
    if ('precisa' in d) return ctx.t('flow.variantes.fica');
    return 'complementa' in d ? `${ctx.t(`flow.variantes.item.${d.item}`)}: ${d.texto}` : d.texto;
  };
  const guia = ctx.locale === 'pt-BR' ? html`` : html` lang="pt-BR"`;
  const daOpcao = (e: EixoDeVariante, o: EixoDeVariante['opcoes'][number]): Html =>
    html`<h4>${nomeDoEixo(ctx, e)}: ${nomeDaOpcao(ctx, e, o.id)}</h4><p class="muted"${guia}>${o.descricao}</p><ul>${o.deltas.map(
      (d) =>
        html`<li><strong${guia}>${alvosDoDelta(d)
          .map((id) => rotulo.get(id) ?? id)
          .join('; ')}</strong>: <span${guia}>${efeito(d)}. ${d.motivo}</span></li>`,
    )}</ul>`;
  return html`<noscript><h3>${ctx.t('flow.variantes.regras')}</h3>${juntar(eixos.flatMap((e) => e.opcoes.map((o) => daOpcao(e, o))))}</noscript>`;
}
