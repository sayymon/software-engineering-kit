// SPDX-License-Identifier: MIT
// How AI changes the work of a role (spec ia-e-carreira-por-papel): drawn on the note's own page and on the page of the role.
import { type Html, html } from './html';
import { type Ctx, anchor, inline, linkList } from './util';

type Leitura = {
  nivel_de_evidencia: string;
  fonte?: string;
  url?: string;
  recorte?: string;
  metodo?: string;
  fora_do_brasil?: boolean;
};
type Afirmacao = { texto: string; momento?: string[]; oQueFazer?: string; relacionados?: string[]; leituras: Leitura[]; verificado_em: string };
type MarcaDeTarefa = { subtarefa: string; efeito_da_ia: string; momento?: string[]; leituras: Leitura[]; verificado_em: string };

/** The evidence level is written in words next to the claim, never only by color (spec ia-e-carreira-por-papel, R7). */
const selo = (ctx: Ctx, l: Leitura): Html =>
  html`<span class="badge${l.nivel_de_evidencia === 'leitura_do_kit' ? '' : ' badge-strong'}">${ctx.t(`ia.nivel.${l.nivel_de_evidencia}`)}</span>`;

const momentos = (ctx: Ctx, m?: string[]): Html => (m?.length ? html`${m.map((x) => html`<span class="badge">${ctx.t(`ia.momento.${x}`)}</span> `)}` : html``);

function detalheDaLeitura(ctx: Ctx, l: Leitura): Html {
  return html`<span class="muted">${l.url ? html`<a href="${l.url}" rel="noopener">${l.fonte ?? l.url}</a>` : (l.fonte ?? '')}. ${l.recorte ?? ''}${
    l.metodo ? html` ${ctx.t('ia.metodo')}: ${l.metodo}.` : null
  }${l.fora_do_brasil ? html` ${ctx.t('ia.foraDoBrasil')}` : null}</span>`;
}

/**
 * The sources of a claim: the badge and the source; two or more sit side by side. A claim that is only the kit's own reading
 * carries no mark (owner's decision of 2026-12-12): what has a badge is published data or a projection.
 */
function leituras(ctx: Ctx, todas: Leitura[]): Html {
  const ls = todas.filter((l) => l.nivel_de_evidencia !== 'leitura_do_kit');
  if (ls.length === 0) return html``;
  if (ls.length === 1) return html`<p>${selo(ctx, ls[0] as Leitura)} ${detalheDaLeitura(ctx, ls[0] as Leitura)}</p>`;
  return html`<p class="muted">${ctx.t('ia.divergem')}</p><div class="table-wrap"><table><thead><tr><th>${ctx.t('ia.nivel')}</th><th>${ctx.t('ia.fonteERecorte')}</th></tr></thead><tbody>${ls.map(
    (l) => html`<tr><td>${selo(ctx, l)}</td><td>${detalheDaLeitura(ctx, l)}</td></tr>`,
  )}</tbody></table></div>`;
}

function afirmacoes(ctx: Ctx, lista: Afirmacao[]): Html {
  if (lista.length === 0) return html``;
  return html`<ul class="links ia-afirmacoes">${lista.map(
    (a) =>
      html`<li><p>${inline(ctx, a.texto)}</p><p>${momentos(ctx, a.momento)}</p>${leituras(ctx, a.leituras)}${
        a.oQueFazer ? html`<p><strong>${ctx.t('ia.oQueFazer')}:</strong> ${inline(ctx, a.oQueFazer)}</p>` : null
      }</li>`,
  )}</ul>`;
}

/** A section with an id, so the side index "On this page" of the note can link to it. */
const secaoComAncora = (nivel: 2 | 3, id: string, titulo: string, corpo: Html): Html => {
  if (!corpo.__html.trim()) return html``;
  return nivel === 2
    ? html`<section class="block"><h2 id="${id}">${titulo}</h2>${corpo}</section>`
    : html`<section><h3 id="${id}">${titulo}</h3>${corpo}</section>`;
};

type EtapaDoGuia = { rotulo: string; demanda?: string };

/** Label and demand of each step of the flows, by the step id: the guide is the only list of tasks (R5). */
function etapasDoGuia(ctx: Ctx): Map<string, EtapaDoGuia> {
  const doc = ctx.doc() as unknown as {
    raias?: Array<{ id: string; demanda?: string }>;
    decisoes?: Array<{ raia: string; subtarefas?: Array<{ id: string; rotulo: string }> }>;
  };
  const demanda = new Map((doc.raias ?? []).map((r) => [r.id, r.demanda]));
  return new Map((doc.decisoes ?? []).flatMap((n) => (n.subtarefas ?? []).map((s) => [s.id, { rotulo: s.rotulo, demanda: demanda.get(n.raia) }] as const)));
}

/** Page of "AI at work of a role" (spec ia-e-carreira-por-papel, R1 to R9): the four perspectives, the mark of each task and the evidence of each claim. */
export function corpoIaNoPapel(ctx: Ctx, d: Record<string, unknown>, nivel: 2 | 3 = 2): Html {
  const chaves = ['muda_o_trabalho', 'ganha_relevancia', 'riscos', 'caminhos'] as const;
  const lista = (k: string): Afirmacao[] => (Array.isArray(d[k]) ? (d[k] as Afirmacao[]) : []);
  const marcas = Array.isArray(d.tarefas) ? (d.tarefas as MarcaDeTarefa[]) : [];
  const relacionados = [...new Set(chaves.flatMap((k) => lista(k).flatMap((a) => a.relacionados ?? [])))];
  const etapas = etapasDoGuia(ctx);
  const item = (m: MarcaDeTarefa): Html => {
    const etapa = etapas.get(m.subtarefa);
    const demanda = etapa?.demanda ? ctx.index.byId.get(etapa.demanda) : undefined;
    const rotulo = etapa?.rotulo ?? m.subtarefa;
    // The flow page opens the step and lights up the role (`no` and `papel` of its fragment).
    return demanda
      ? html`<li>${anchor(ctx, demanda, rotulo, `no=${m.subtarefa}&papel=${String(d.papel)}`)} <span class="muted">(${demanda.nome})</span></li>`
      : html`<li>${rotulo}</li>`;
  };
  const tarefas = marcas.length
    ? html`<p class="muted">${ctx.t('ia.tarefasLede')}</p>${(['complementa', 'substitui', 'segue_humana'] as const).map((efeito) => {
        const doEfeito = marcas.filter((m) => m.efeito_da_ia === efeito);
        return doEfeito.length
          ? html`${nivel === 2 ? html`<h3>${ctx.t(`ia.efeito.${efeito}`)} <span class="count">${doEfeito.length}</span></h3>` : html`<p><strong>${ctx.t(`ia.efeito.${efeito}`)}</strong> <span class="count">${doEfeito.length}</span></p>`}<ul class="links">${doEfeito.map(item)}</ul>`
          : html``;
      })}`
    : html``;
  // One date for the whole page: the oldest one, so no claim looks fresher than it is (R9).
  const datas = [String(d.verificado_em ?? ''), ...chaves.flatMap((k) => lista(k).map((a) => a.verificado_em)), ...marcas.map((m) => m.verificado_em)];
  const verificado = datas.filter(Boolean).sort()[0] ?? '';
  return html`<p class="muted">${ctx.t('ia.aviso')}</p>${chaves.map((k) => secaoComAncora(nivel, `ia-${k}`, ctx.t(`ia.secao.${k}`), afirmacoes(ctx, lista(k))))}${secaoComAncora(
    nivel,
    'ia-relacionados',
    ctx.t('ia.relacionados'),
    relacionados.length ? linkList(ctx, relacionados) : html``,
  )}${secaoComAncora(nivel, 'ia-tarefas', ctx.t('ia.secao.tarefas'), tarefas)}<p class="muted">${ctx.t('ia.verificadoEm')} ${verificado}</p>`;
}
