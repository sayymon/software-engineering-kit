// SPDX-License-Identifier: MIT
// Demand flow pages: the interactive Diagrama island (demand selector, view tabs, legend), the textual alternative, raias with
// responsabilidade, playbooks and the build, buy or subscribe table read from the guide.
import type { Page } from '@lib/kit';
import { declaradoNaDemanda } from '@lib/flows/caminho';
import { rotaDoPlantao, temPlantao } from './plantao';
import { gerarGrafo, textoAcessivel } from '@lib/flows/graph';
import { type Html, html, juntar } from '../../common/render/html';
import { type Ctx, anchor, label, rotulo, section, dl, val } from '../../common/render/util';
import { gruposDeDemanda } from '../../common/render/areas';
import { idDoGuiaDoPapel } from '@lib/common/papel';
import { hierarquia, resumoDasRaias, type DestinoApi } from './api';
import { secaoDeContexto } from './contexto';
import { outrasDemandas } from './papel';
import { gerarEstrategiaDeBranch, gerarLinhaDaDemanda } from '@lib/flows/mermaid/vistas';

type Item = Record<string, any>;

/** Ordered list of nodes per lane with their transitions, generated from the Modelo_de_Grafo. Visible without JavaScript. */
export function textoAcessivelHtml(ctx: Ctx, demandaId: string): Html {
  const lanes = textoAcessivel(gerarGrafo(ctx.doc(), demandaId));
  return juntar(
    lanes.map((r) => {
      const items = r.nos.map((n) => {
        const out = n.transicoes.map(
          (t) =>
            html`<li>${ctx.t(t.tracejada ? 'flow.text.cross' : 'flow.text.to')} ${t.rotulo && html`${t.rotulo}: `}${t.destinoRotulo} (${t.destinoRaia})</li>`,
        );
        return html`<li><strong>${n.rotulo}</strong> <span class="muted">(${ctx.t(`node.${n.tipo}`)})</span>${out.length > 0 && html`<ul>${out}</ul>`}</li>`;
      });
      return html`<h3>${r.nome}</h3><ol>${items}</ol>`;
    }),
  );
}

/** UI strings the island needs on the client (progress and error messages of the redraw queue). Sent in the page, never bundled. */
export const CHAVES_DO_CLIENTE = [
  'flow.info.abrir',
  'flow.persp.passos.sem_papel',
  'flow.passos.titulo',
  'flow.persp.passos',
  'flow.passos.vazio',
  'flow.passos.outras',
  'flow.passos.decide',
  'flow.passos.abrir',
  'flow.passos.ver',
  'flow.mapa.recebe',
  'flow.mapa.entrega',
  'flow.lente.R',
  'flow.lente.A',
  'flow.lente.C',
  'flow.lente.I',
  'flow.lente.fora',
  'flow.lente.status',
  'flow.lente.semPassos',
  'flow.lente.escolher',
  'flow.lente.verTudo',
  'flow.lente.outras',
  'flow.lente.contagem',
  'flow.lente.contagem.um',
  'flow.lente.escolhido',
  'flow.min.botao',
  'flow.min.status',
  'flow.min.papel',
  'flow.min.semPassos',
  'flow.min.nota',
  'flow.min.fora',
  'flow.min.opcao',
  'flow.min.vazio',
  'flow.progress.drawing',
  'flow.progress.drawing.nodes',
  'flow.progress.elapsed',
  'flow.error.render',
  'flow.error.limit',
  'flow.error.retry',
  'flow.error.textual',
  'flow.error.graph',
  'flow.persp.label',
  'flow.persp.mermaid',
  'flow.persp.3d',
  'flow.persp.3d.sem',
  'flow.persp.3d.tarefa',
  'flow.persp.3d.tarefas',
  'flow.persp.3d.papeis',
  'flow.persp.3d.ligacoes',
  'flow.persp.3d.quem_chama',
  'flow.persp.3d.entra',
  'flow.persp.3d.sai',
  'flow.persp.texto',
  'flow.text.to',
  'flow.text.cross',
  'flow.gestures.help',
  'flow.gestures.help.texto',
  'flow.gestures.help.3d',
  'flow.expandir',
  'flow.expandir.rotulo',
  'flow.expandir.sair',
  'flow.expandir.sair.rotulo',
  'flow.zoom.group',
  'flow.zoom.in',
  'flow.zoom.out',
  'flow.zoom.reset',
  'flow.raias.group',
  'flow.raias.resumo',
  'flow.raias.expandir',
  'flow.raias.expandir.rotulo',
  'flow.raias.recolher',
  'flow.raias.recolher.rotulo',
  'flow.raias.abrir',
  'flow.raias.abrir.rotulo',
  'flow.raias.expandir_tudo',
  'flow.raias.recolher_tudo',
  'flow.raias.alternador',
  'flow.raias.alternador.rotulo',
  'flow.voltar',
  'flow.voltar.rotulo',
  'flow.copiar',
  'flow.copiar.feito',
  'flow.copiar.campo',
  'flow.contexto.resumo',
  'flow.contexto.aviso',
  'flow.contexto.aviso.um',
  'flow.contexto.resumo.um',
  'flow.contexto.convite',
  'flow.contexto.tirar',
  'flow.variantes.convite',
  'flow.variantes.resumo',
  'flow.variantes.mudou',
  'flow.variantes.mudou.etapa',
  'flow.variantes.nada',
  'flow.variantes.fora',
  'flow.variantes.fora.por',
  'flow.variantes.respondida',
  'flow.variantes.resposta',
  'flow.variantes.sai',
  'flow.variantes.saem',
  'flow.variantes.saem.um',
  'flow.variantes.mais',
  'flow.variantes.mais.um',
  'flow.variantes.mudam',
  'flow.variantes.mudam.um',
  'flow.variantes.conflito',
  'flow.variantes.conflito.um',
  'flow.variantes.item.artefato',
  'flow.variantes.item.tecnica',
  'flow.variantes.item.ferramenta',
  'flow.variantes.item.rito',
  'flow.variantes.item.papel',
  'flow.variantes.item.passo',
  'flow.variantes.no_passo',
  'flow.variantes.fontes',
  'flow.variantes.etapa',
  'flow.variantes.etapa.dica',
  'flow.variantes.etapa.igual',
  'flow.variantes.contradicao',
  'flow.conflito.resposta',
  'flow.conflito.mantido',
  'flow.conflito.corte',
  'flow.conflito.corte.regra',
  'flow.conflito.papel',
  'flow.menu.recolher',
  'flow.menu.configurar',
  'flow.menu.configurar.n',
  'flow.contagem',
  'flow.contagem.um',
  'flow.contagem.lido',
  'flow.contagem.lido.um',
  'flow.cluster.label',
  'flow.sub.group',
  'flow.sub.alternador',
  'flow.sub.alternador.rotulo',
  'flow.sub.aviso.completo',
  'flow.sub.resumo',
  'flow.sub.expandir',
  'flow.sub.recolher',
  'flow.sub.expandir.rotulo',
  'flow.sub.recolher.rotulo',
  'flow.sub.contagem',
  'flow.sub.contagem.um',
  'flow.no.rotulo_subtarefas',
  'flow.legend.inicio',
  'flow.legend.tarefa',
  'flow.legend.bifurcacao',
  'flow.legend.chamada',
  'flow.legend.fim',
  'flow.modal.tipo',
  'flow.modal.fechar',
  'flow.modal.fechar.rotulo',
  'flow.modal.voltar',
  'flow.modal.voltar.rotulo',
  'flow.legend.subtarefa',
  'flow.legend.subtarefa.cond',
  'flow.modal.carregando',
  'flow.modal.erro',
  'flow.modal.erro.tentar',
  'flow.modal.raia',
  'flow.modal.resumo',
  'flow.modal.fazer',
  'flow.modal.evitar',
  'flow.modal.perguntas',
  'flow.modal.entradas',
  'flow.modal.saidas',
  'flow.modal.tecnicas',
  'flow.modal.categorias',
  'flow.modal.guias',
  'flow.modal.skills',
  'flow.modal.papeis',
  'flow.modal.pergunta_decisao',
  'flow.modal.saidas_condicao',
  'flow.modal.sem_condicao',
  'flow.modal.decide',
  'flow.modal.por_contexto',
  'flow.modal.por_contexto.decide',
  'flow.modal.por_contexto.aprova',
  'flow.modal.por_contexto.apoio',
  'flow.modal.dispensa',
  'flow.modal.dispensa.aviso',
  'flow.modal.dispensa.motivo',
  'flow.modal.dispensa.risco',
  'flow.modal.dispensa.recomendacao',
  'flow.modal.dispensa.fontes',
  'flow.modal.indispensavel',
  'flow.modal.executar_quando',
  'flow.modal.nao_informado',
  'flow.modal.raia_chamada',
  'flow.modal.retornos',
  'flow.modal.abrir_raia',
  'flow.modal.abrir_raia.rotulo',
  'flow.modal.subtarefa_de',
  'flow.modal.sem_produtor',
  'flow.modal.artefato',
  'flow.modal.variavel',
  'flow.modal.papel',
  'flow.modal.tecnica',
  'flow.modal.pergunta',
  'flow.modal.rito',
  'flow.modal.fallback',
  'flow.modal.abrir_pagina',
  'flow.modal.atua_em',
  'flow.modal.usada_em',
  'flow.modal.acontece_em',
  'flow.modal.citada_em',
  'flow.modal.como_responder',
  'flow.modal.onde_registrar',
  'flow.modal.produtores',
  'flow.modal.consumidores',
  'flow.modal.nenhum',
  'flow.modal.outra_demanda',
  'flow.modal.ritos',
  'flow.modal.destacar',
  'flow.modal.destacar.rotulo',
  'f.exemplo',
  'f.variavel_tipo',
  'f.artefato_tipo',
  'f.subtipo',
  'flow.modal.raci.R',
  'flow.modal.raci.A',
  'flow.modal.raci.C',
  'flow.modal.raci.I',
  'flow.modal.raci.R.dica',
  'flow.modal.raci.A.dica',
  'flow.modal.raci.C.dica',
  'flow.modal.raci.I.dica',
  'flow.modal.raci.link',
  'flow.mapa.titulo',
  'flow.mapa.dica',
  'flow.mapa.pergunta',
  'flow.mapa.tecnicas',
  'flow.mapa.registra',
  'flow.mapa.recebe',
  'flow.mapa.ferramentas',
  'flow.mapa.nao_mapeado',
  'flow.mapa.subtarefas',
  'flow.mapa.quando',
  'flow.mapa.sempre',
  'flow.mapa.quem',
  'flow.mapa.entrega',
  'flow.mapa.sem_ferramenta',
  'flow.mapa.ver_catalogo',
  'flow.zoom.ajustar',
  'flow.modal.vizinhos',
  'flow.modal.anterior',
  'flow.modal.proximo',
  'flow.zoom.ajustar.rotulo',
  'flow.diagrama.ishikawa',
  'flow.diagrama.cynefin',
  'flow.diagrama.agentflow',
  'flow.diagrama.erro',
] as const;

const LEGENDA = ['inicio', 'tarefa', 'bifurcacao', 'chamada', 'fim', 'subtarefa', 'subtarefa.cond'] as const;

/** The Demandas of the selector: the guide order (`ordem_das_demandas`), library entries left out. */
export function demandasDoSeletor(ctx: Ctx): Page[] {
  // `ordem_das_demandas` lives in the `comum` entity (the merged guide document keeps only the demand list, in that same order).
  const ordem = ctx.index.byId.get('comum')?.entity.data.ordem_das_demandas;
  const doc = Array.isArray((ctx.doc() as Item).demandas) ? ((ctx.doc() as Item).demandas as Item[]).map((d) => String(d.id)) : [];
  const ids = (Array.isArray(ordem) ? (ordem as unknown[]).map(String) : doc).filter((id) => id !== 'comum');
  const pages: Page[] = [];
  for (const id of ids) {
    const p = ctx.index.byId.get(id);
    if (p && p.tipo === 'demanda' && p.entity.data.biblioteca !== true) pages.push(p);
  }
  return pages;
}

/** Chips "Orquestra" and "Pode fazer parte de" of a demand page (spec hierarquia-de-demandas, P4), each a link to the demand. */
function chipsDaHierarquia(ctx: Ctx, demandaId: string): Html | null {
  const h = hierarquia(ctx, demandaId);
  const linha = (chave: string, ids: string[]): Html | null => {
    const pages = ids.map((id) => ctx.index.byId.get(id)).filter((p): p is Page => p !== undefined);
    return pages.length
      ? html`<div class="demanda-hierarquia__linha"><span class="muted">${ctx.t(chave)}:</span><ul class="chips">${pages.map((p) => html`<li>${anchor(ctx, p)}</li>`)}</ul></div>`
      : null;
  };
  const linhas = [linha('flow.hierarquia.orquestra', h.filhas), linha('flow.hierarquia.parte_de', h.pais)].filter((l): l is Html => l !== null);
  return linhas.length ? html`<div class="demanda-hierarquia" data-demanda-hierarquia>${linhas}</div>` : null;
}

/** Island of the Diagrama. Server HTML only: the controls start `hidden` and the island shows them once it runs, so without
 *  JavaScript the page keeps the textual alternative and the playbooks (Requirement 2.10). The initially selected tab follows
 *  `viewInicial`: the orchestration lane when the Demanda has one (the owner asked the flow to always start there), the Visão
 *  geral otherwise. */
/**
 * Summary of each lane above its diagram (spec fluxo-de-demanda, 2.2): responsibility, roles (R, A, C) and the artifacts that
 * come in from outside and go out. One block per lane, all hidden but the one of the initial view; the island shows the one of
 * the selected tab.
 */
/**
 * correcoes-da-avaliacao D15: the guide has no `en` overlay, so its labels (lanes, nodes, roles) stay in Portuguese on the `en`
 * pages; the element that shows them says so (WCAG 3.1.2). Empty on the pt-BR pages.
 */
const linguaDoGuia = (ctx: Ctx): Html => (ctx.locale === 'pt-BR' ? html`` : html` lang="pt-BR"`);

function resumosDasRaias(ctx: Ctx, demandaId: string, viewInicial: string): Html {
  const links = (lista: DestinoApi[]): Html =>
    juntar(
      lista.map((d) => (d.url ? html`<a href="${d.url}">${d.nome}</a>` : html`${d.nome}`)),
      ', ',
    );
  // The role lens finds each role by its guide id and marks the chosen ones.
  const papeis = (lista: DestinoApi[]): Html =>
    juntar(
      lista.map((d) => html`<span data-papel-resumo="${idDoGuiaDoPapel(d.id)}">${links([d])}</span>`),
      ', ',
    );
  // An input is an artifact made inside the demand by another lane, so each one says where it comes from.
  const recebe = (lista: Array<DestinoApi & { de: string[] }>): Html =>
    juntar(
      lista.map((d) => {
        const origem = d.de.length ? ctx.t('flow.resumo.de', { raias: d.de.join(', ') }) : ctx.t('flow.resumo.de_fora');
        return html`${links([d])} <span class="muted">(${origem})</span>`;
      }),
      ', ',
    );
  return juntar(
    Object.entries(resumoDasRaias(ctx, demandaId)).map(([id, r]) => {
      const linhas = (
        [
          [ctx.t('flow.resumo.faz'), papeis(r.papeis.R), r.papeis.R.length],
          [ctx.t('flow.resumo.aprova'), papeis(r.papeis.A), r.papeis.A.length],
          [ctx.t('flow.resumo.consulta'), papeis(r.papeis.C), r.papeis.C.length],
          [ctx.t('flow.resumo.recebe'), recebe(r.entradas), r.entradas.length],
          [ctx.t('flow.resumo.entrega'), links(r.saidas), r.saidas.length],
        ] as Array<[string, Html, number]>
      ).filter(([, , n]) => n > 0);
      return html`<section class="flow-raia-resumo" data-raia-resumo="${id}"${viewInicial !== `raia:${id}` && html` hidden`}>${
        r.responsabilidade && html`<p class="flow-raia-resumo__missao"${linguaDoGuia(ctx)}>${r.responsabilidade}</p>`
      }<dl>${linhas.map(([k, v]) => html`<dt>${k}</dt><dd${linguaDoGuia(ctx)}>${v}</dd>`)}</dl></section>`;
    }),
  );
}

/**
 * Extra views of the overview (spec fluxo-de-demanda, 4): the Mermaid text of "Linha da demanda" and "Estratégia de branch", in
 * <template> elements; the island draws them in the block below the diagram when the overview tab is selected.
 */
/** The "why" of the branch strategy of a demand, shown as the caption of its gitGraph. */
function estrategiaPorque(doc: Item, demandaId: string): string {
  const d = (Array.isArray(doc.demandas) ? (doc.demandas as Item[]) : []).find((x) => x.id === demandaId);
  const e = d?.estrategia_de_branch as Item | undefined;
  return typeof e?.porque === 'string' ? e.porque : '';
}

function vistasExtras(ctx: Ctx, demandaId: string): Html {
  const doc = ctx.doc() as Item;
  const modelo = (chave: string, titulo: string, dica: string, gerar: () => string): Html | null => {
    let texto = '';
    try {
      texto = gerar();
    } catch {
      return null;
    }
    return texto ? html`<template data-flow-vista-texto="${chave}" data-titulo="${titulo}" data-dica="${dica}">${texto}</template>` : null;
  };
  const modelos = [
    modelo('geral', ctx.t('flow.vista.linha'), ctx.t('flow.vista.linha.dica'), () => gerarLinhaDaDemanda(doc, demandaId)),
    modelo('geral', ctx.t('flow.vista.branch'), estrategiaPorque(doc, demandaId) || ctx.t('flow.vista.branch.dica'), () => {
      const demanda = (Array.isArray(doc.demandas) ? (doc.demandas as Item[]) : []).find((d) => d.id === demandaId);
      return demanda ? gerarEstrategiaDeBranch(demanda) : '';
    }),
  ].filter((m): m is Html => m !== null);
  if (modelos.length === 0) return html``;
  return html`<section class="flow-vista" data-flow-vista hidden></section>${modelos}`;
}

/** A demand drawn by the island: one of the guide's libraries has no flow of its own. */
const temFluxo = (page: Page): boolean => page.entity.data.biblioteca !== true && Array.isArray(page.entity.data.raias) && page.entity.data.raias.length > 0;

/** The demand selector, in the breadcrumb (owner request, 2026-12-30). Without JavaScript the name of the demand stays in its place. */
export function seletorDeDemanda(ctx: Ctx, page: Page): Html {
  if (!temFluxo(page)) return html`${page.nome}`;
  const demandas = demandasDoSeletor(ctx);
  const opcao = (p: Page): Html => html`<option value="${ctx.href(p.route)}"${p.id === page.id && html` selected`}>${p.nome}</option>`;
  // Groups "Demandas" and "Projeto e programa" (spec hierarquia-de-demandas, P4), only when the guide has an orchestrating demand.
  const grupos = gruposDeDemanda(demandas);
  const opcoes =
    grupos.length > 1 ? grupos.map(([g, ps]) => html`<optgroup label="${ctx.t(`flow.grupo.${g}`)}">${ps.map(opcao)}</optgroup>`) : demandas.map(opcao);
  return html`<span data-flow-atual>${page.nome}</span><select id="flow-demanda" aria-label="${ctx.t('flow.demand.label')}" data-flow-select hidden>${opcoes}</select>`;
}

/** Where the island puts the icons of the Perspectivas, beside the name of the demand. */
export const lugarDaPerspectiva = (_ctx: Ctx, page: Page): Html => (temFluxo(page) ? html`<div data-flow-persp-lugar></div>` : html``);

/** Facts of the demand and summary of the lane in view, opened by the round "Info" button (client/info.ts). */
function painelDeInfo(ctx: Ctx, page: Page, fatos: Html, viewInicial: string): Html {
  return html`<aside id="flow-info" class="flow-info" data-flow-info aria-labelledby="flow-info-titulo" hidden><div class="flow-info__topo"><h2 id="flow-info-titulo">${ctx.t(
    'flow.info.titulo',
  )}</h2><button type="button" data-flow-info-fechar>${ctx.t('flow.info.fechar')}</button></div>${chipsDaHierarquia(ctx, page.id)}${fatos}${resumosDasRaias(ctx, page.id, viewInicial)}</aside>`;
}

// "What fits your context" sits right below the drawing it marks and before the extra views, outside the controls so it stays
// readable without JavaScript (owner request, 2026-12-26).
function ilhaDoDiagrama(ctx: Ctx, page: Page, raias: Item[], fatos: Html): Html {
  const orquestradora = raias.find((r) => r.orquestradora === true);
  const viewInicial = orquestradora ? `raia:${String(orquestradora.id)}` : 'geral';
  const aba = (view: string, texto: string, n: number, cor?: string): Html => {
    const ativa = view === viewInicial;
    return html`<button type="button" role="tab" id="flow-tab-${n}" class="flow-tab${cor ? ' flow-tab--raia' : ''}" data-view="${view}" aria-selected="${String(
      ativa,
    )}" aria-controls="flow-panel" tabindex="${ativa ? 0 : -1}"${cor && html` style="--raia-cor:${cor}"`}>${cor ? html`<span class="swatch" aria-hidden="true"></span> <span${linguaDoGuia(ctx)}>${texto}</span>` : texto}</button>`;
  };
  const abas = [
    aba('geral', ctx.t('flow.tab.geral'), 0),
    ...raias.map((r, i) => aba(`raia:${r.id}`, String(r.nome), i + 1, String(r.cor ?? '#888888'))),
    aba('completo', ctx.t('flow.tab.completo'), raias.length + 1),
  ];
  const abaInicial = viewInicial === 'geral' ? 0 : 1 + raias.findIndex((r) => r.id === orquestradora?.id);
  const legenda = LEGENDA.map(
    (k) =>
      html`<li><span class="flow-legend__icon flow-legend__icon--${k.replace('.', '-')}" aria-hidden="true"></span>${rotulo(ctx, `flow.legend.${k}`)}</li>`,
  );
  const textos = Object.fromEntries(CHAVES_DO_CLIENTE.map((k) => [k, ctx.t(k)]));
  return html`<div class="flow-app" data-island="flow" data-flow-id="${page.id}" data-flow-base="${ctx.base}" data-flow-locale="${ctx.locale}" data-flow-i18n="${JSON.stringify(
    textos,
  )}" data-flow-outras="${JSON.stringify(outrasDemandas(ctx, page.id))}"${declaradoNaDemanda(page.entity.data as Parameters<typeof declaradoNaDemanda>[0]) && html` data-flow-min`}><noscript><p class="muted">${ctx.t('flow.nojs')}</p></noscript><div class="flow-controls" data-flow-controls hidden><div class="flow-linha"><div class="flow-tabs" role="tablist" aria-label="${ctx.t(
    'flow.tabs.label',
  )}" data-flow-tabs>${abas}</div><div class="flow-acoes" data-flow-acoes></div></div></div><div class="flow-corpo"><div class="flow-corpo__palco" data-flow-corpo hidden><div id="flow-panel" class="flow-stage" role="tabpanel" tabindex="0" aria-labelledby="flow-tab-${abaInicial}" data-flow-stage${linguaDoGuia(ctx)}></div><div class="flow-legend"><h3>${ctx.t(
    'flow.legend.title',
  )}</h3><ul>${legenda}</ul></div></div>${secaoDeContexto(ctx, page.id)}</div>${vistasExtras(ctx, page.id)}<div class="flow-atalhos" data-flow-atalhos></div>${painelDeInfo(ctx, page, fatos, viewInicial)}</div>`;
}

/** Link from the flow to "AI and your role" (spec ia-e-carreira-por-papel, task 5): the roles whose note marks a step of this demand. */
function iaDosPapeis(ctx: Ctx, decisoes: Item[]): Html {
  const passos = new Set(decisoes.flatMap((n) => (Array.isArray(n.subtarefas) ? (n.subtarefas as Item[]).map((s) => String(s.id)) : [])));
  const notas = ctx.index
    .ofTipo('ia_no_papel')
    .filter((n) => ((n.entity.data.tarefas as Array<{ subtarefa: string }> | undefined) ?? []).some((t) => passos.has(t.subtarefa)));
  const porPapel = new Map(notas.map((n) => [String(n.entity.data.papel), n]));
  const links = ctx.index.ofTipo('papel').flatMap((p) => {
    const nota = porPapel.get(idDoGuiaDoPapel(p.id));
    return nota ? [anchor(ctx, nota, p.nome)] : [];
  });
  return links.length ? html`<p class="muted">${ctx.t('ia.secaoDoPapel')}: ${juntar(links, ', ')}</p>` : html``;
}

export function renderDemand(ctx: Ctx, page: Page): { html: Html; diagrams: number; flow: boolean } {
  const d = page.entity.data;
  const raias = Array.isArray(d.raias) ? (d.raias as Item[]) : [];
  const decisoes = Array.isArray(d.decisoes) ? (d.decisoes as Item[]) : [];
  const library = d.biblioteca === true;
  // The page is the diagram (spec fluxo-de-demanda): the text flow, the lanes table, the playbooks, the roles and the matrix
  // left the page, since the task panel shows each step with its roles and the "Texto" perspective reads the flow as text.
  const fatos = dl([
    [label(ctx, 'sigla'), val(ctx, d.sigla)],
    [ctx.t('col.nodes'), html`${decisoes.length}`],
    [ctx.t('col.lanes'), html`${raias.length}`],
  ]);
  const diagrama = temFluxo(page) ? ilhaDoDiagrama(ctx, page, raias, fatos) : null;
  const corpo = html`${!library && !diagrama && chipsDaHierarquia(ctx, page.id)}${temPlantao(page) && html`<p><a class="glass-btn" href="${ctx.href(rotaDoPlantao(page))}">${ctx.t('plantao.titulo')}</a></p>`}${!diagrama && fatos}${section(ctx.t('s.diagrams'), diagrama ? html`<p class="muted">${ctx.t('s.diagrams.hint')}</p>${diagrama}` : html``, 'diagrams')}${iaDosPapeis(ctx, decisoes)}`;
  return { html: corpo, diagrams: 0, flow: diagrama !== null };
}
