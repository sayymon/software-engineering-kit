// SPDX-License-Identifier: MIT
// Content of the Modal_de_Playbook per Nó type (Requirements 6.1, 6.2, 6.3, 6.4, 4.1, 4.2, 8.1, 8.5, 8.6, 8.7, 6.12).
//  - tarefa: name, type, Raia, summary, Fazer, Evitar, key questions (guide order), inputs, outputs, techniques, roles with the RACI letter;
//  - bifurcacao (gateway): decision question, exits with their condition, the role that decides;
//  - Subtarefa: the same items of the task, plus "Executar quando" when it is conditional;
//  - chamada: the called Raia, its possible returns and a button that opens the View of that Raia.
// The text comes from `api/flows/<id>.json`, fetched on the first opening (loader.ts); the shell shows a loading state meanwhile.
// Every guide string reaches the DOM through `textContent`, never `innerHTML`.
// Related items (role, technique, artefact, variable, rito, key question) are buttons wired to `ctx.abrirItem`; their detail (modal-itens.ts)
// is pushed on the Historico_do_Modal. Each Nó also offers "Destacar no Diagrama" (Requirement 8.3).
import type { NoDoGrafo, SubtarefaGrafo } from '@lib/flows/schema/grafo';
import type { LetrasRaci, NoApi, RefDado, RefTecnica, SubtarefaApi } from '../render/api';
import type { DecisaoJson, FatosDaPagina, FluxoJson, PlaybookJson } from './loader';
import { resolverNo, TIPO_NO, type ContextoDoModal, type RenderizarConteudo } from './modal';
import { botaoItem, el, juntar, limpar, lista, meta, secao, secaoDeDestinos, semWikilinks } from './modal-dom';
import { botaoDestacar, detalheDoItem, secaoDeRitos } from './modal-itens';
import { categoriasNoMapa, mapaDaTarefa } from './modal-mapa';
import { diagramaDaTarefa } from './modal-diagrama';
import { CORES, marcarMencao } from './lente';
import { juntarDados, juntarRaci, resumoDaRaia } from './resumo-da-raia';
import { letraRaci, ligarTermos, type TermosDoPainel } from './termos';

export { semWikilinks };

export interface OpcoesDoConteudo {
  /** Resolves the content of the Demanda (cached by the loader). Called on every opening, so a failure can be retried. */
  carregar(): Promise<FluxoJson>;
  /** Facts of a Pagina_Canonica, read when an artefact or variable opens (loader.ts `carregarFatos`). Absent: the detail skips them. */
  carregarFatos?(url: string): Promise<FatosDaPagina>;
  /** Terms of the glossary. Absent, or when it fails: the text stays without links. */
  carregarTermos?(): Promise<TermosDoPainel>;
  /** Roles chosen in the lens, in order: their line in the roles section is marked. */
  papeisDaLente?(): readonly string[];
  /** What the chosen variants change in a step. Undefined when they do not touch it. */
  mudancasDoPasso?(id: string): { sai: boolean; blocos: Node[] } | undefined;
}

const LETRAS = ['R', 'A', 'C', 'I'] as const;

function textos(doc: Document, valores: string[] | undefined, chave: string, titulo: string): HTMLElement | undefined {
  const itens = (valores ?? []).filter((v) => typeof v === 'string' && v !== '');
  if (itens.length === 0) return undefined;
  return secao(
    doc,
    titulo,
    chave,
    lista(
      doc,
      itens.map((v) => doc.createTextNode(limpar(v))),
    ),
  );
}

const nomeDoPapel = (f: FluxoJson, id: string): string => f.papeis.find((p) => p.id === id)?.nome ?? id;

function papeisComLetra(doc: Document, ctx: ContextoDoModal, f: FluxoJson, raci: LetrasRaci): HTMLElement | undefined {
  const porPapel = new Map<string, string[]>();
  for (const letra of LETRAS) for (const id of raci[letra]) porPapel.set(id, [...(porPapel.get(id) ?? []), letra]);
  if (porPapel.size === 0) return undefined;
  const itens = [...porPapel].map(([id, letras]) => {
    const linha = el(doc, 'span', 'flow-modal__papel');
    linha.dataset.papel = id;
    const marcas = letras.map((letra) => letraRaci(doc, ctx, letra));
    for (const [botao] of marcas) linha.append(botao!, ' ');
    linha.append(botaoItem(doc, ctx, 'papel', id, nomeDoPapel(f, id)), ...marcas.map(([, dica]) => dica!));
    return linha;
  });
  return secao(doc, ctx.t('flow.modal.papeis'), 'papeis', lista(doc, itens));
}

function dados(
  doc: Document,
  ctx: ContextoDoModal,
  f: FluxoJson,
  refs: RefDado[],
  chave: string,
  titulo: string,
  avisarSemProdutor: boolean,
): HTMLElement | undefined {
  if (refs.length === 0) return undefined;
  const itens = refs.map((r) => {
    const d = f.dados[r.id];
    const linha = el(doc, 'span', 'flow-modal__dado');
    linha.dataset.tipoDado = r.tipo;
    if (d?.tipoArtefato) linha.dataset.artefatoTipo = d.tipoArtefato; // the chip color follows the artifact type
    // The name is a chip: the colored dot says the type at a glance and the button look says it opens the detail.
    const botao = botaoItem(doc, ctx, r.tipo, r.id, d?.nome ?? r.id);
    botao.classList.add('flow-modal__dado-btn');
    const ponto = el(doc, 'span', 'flow-modal__dado-dot');
    ponto.setAttribute('aria-hidden', 'true');
    botao.prepend(ponto);
    linha.appendChild(botao);
    const detalhe = [ctx.t(`flow.modal.${r.tipo}`), d?.rotuloTipoArtefato ?? d?.tipoArtefato, d?.rotuloSubtipo ?? d?.subtipo]
      .filter((x): x is string => !!x)
      .join(' · ');
    linha.append(' ', el(doc, 'span', 'muted', `(${detalhe})`));
    if (avisarSemProdutor && d?.semProdutor) {
      const aviso = el(doc, 'span', 'flow-modal__aviso', ctx.t('flow.modal.sem_produtor'));
      aviso.dataset.semProdutor = '';
      linha.append(' ', aviso);
    }
    return linha;
  });
  return secao(doc, titulo, chave, lista(doc, itens));
}

function tecnicas(doc: Document, ctx: ContextoDoModal, refs: RefTecnica[]): HTMLElement | undefined {
  if (refs.length === 0) return undefined;
  const itens = refs.map((t) => {
    const linha = el(doc, 'span', 'flow-modal__tecnica');
    linha.appendChild(botaoItem(doc, ctx, 'tecnica', t.id, t.nome));
    if (t.uso) linha.append(' ', el(doc, 'span', 'muted', `(${t.uso})`));
    return linha;
  });
  return secao(doc, ctx.t('flow.modal.tecnicas'), 'tecnicas', lista(doc, itens));
}

function perguntas(doc: Document, ctx: ContextoDoModal, f: FluxoJson, pb: PlaybookJson | undefined): HTMLElement | undefined {
  const ids = pb?.perguntas_chave ?? [];
  if (ids.length === 0) return undefined;
  const itens = ids.map((id) => botaoItem(doc, ctx, 'pergunta', id, limpar(f.perguntas?.[id]?.texto ?? id)));
  return secao(doc, ctx.t('flow.modal.perguntas'), 'perguntas', lista(doc, itens, true)); // guide order
}

/** Techniques of a task that its map leaves out: they answer no key question and no Subtarefa uses them. */
function tecnicasForaDoMapa(f: FluxoJson, pb: PlaybookJson | undefined, api: NoApi): RefTecnica[] {
  const noMapa = new Set([
    ...(pb?.perguntas_chave ?? []).flatMap((id) => (f.perguntas?.[id]?.respondeCom ?? []).map((t) => t.id)),
    ...api.subtarefas.flatMap((s) => s.tecnicas.map((t) => t.id)),
  ]);
  return api.tecnicas.filter((t) => !noMapa.has(t.id));
}

/** Tool categories and practical guides declared by the items, once each. Categories the task map already shows are left out. */
function ligacoes(
  doc: Document,
  ctx: ContextoDoModal,
  itens: Array<NoApi | SubtarefaApi | undefined>,
  jaNoMapa: Set<string> = new Set(),
): Array<HTMLElement | undefined> {
  const unicos = (chave: 'categorias' | 'guias') => [...new Map(itens.flatMap((i) => i?.[chave] ?? []).map((d) => [d.id, d])).values()];
  return [
    secaoDeDestinos(
      doc,
      ctx.t('flow.modal.categorias'),
      'categorias',
      unicos('categorias').filter((c) => !jaNoMapa.has(c.id)),
    ),
    secaoDeDestinos(doc, ctx.t('flow.modal.guias'), 'guias', unicos('guias')),
  ];
}

/** Skills of the given items, once each. */
function skills(doc: Document, ctx: ContextoDoModal, f: FluxoJson, ids: string[]): HTMLElement | undefined {
  const unicas = new Map(ids.flatMap((id) => f.skills?.[id] ?? []).map((s) => [s.id, s]));
  return secaoDeDestinos(doc, ctx.t('flow.modal.skills'), 'skills', [...unicas.values()]);
}

function nomeDaRaia(ctx: ContextoDoModal, id: string): string {
  return ctx.grafo.raias.find((r) => r.id === id)?.nome ?? id;
}

/** "Raia chamada" of a chamada Nó: the called lane and the button that opens its View (Requirement 4.2). */
function conteudoDaChamada(doc: Document, ctx: ContextoDoModal, no: NoDoGrafo): HTMLElement | undefined {
  if (no.tipo !== 'chamada' || !no.raiaChamada) return undefined;
  const alvo = no.raiaChamada;
  const corpo: Node[] = [el(doc, 'p', 'flow-modal__raia-chamada', nomeDaRaia(ctx, alvo))];
  if (ctx.abrirRaia) {
    const b = el(doc, 'button', 'flow-modal__abrir-raia', ctx.t('flow.modal.abrir_raia'));
    b.type = 'button';
    b.dataset.flowAbrirRaia = alvo;
    b.setAttribute('aria-label', ctx.t('flow.modal.abrir_raia.rotulo', { nome: nomeDaRaia(ctx, alvo) }));
    b.addEventListener('click', () => ctx.abrirRaia?.(alvo));
    if (ctx.cabecalho) ctx.cabecalho(b);
    else corpo.push(b);
  }
  return secao(doc, ctx.t('flow.modal.raia_chamada'), 'raia-chamada', ...corpo);
}

/** "Retornos possíveis" of a chamada Nó: what the called lane gives back. Rendered beside the "Saídas" (both are what leaves the Nó). */
function retornosDaChamada(doc: Document, ctx: ContextoDoModal, no: NoDoGrafo): HTMLElement | undefined {
  if (no.tipo !== 'chamada' || !no.raiaChamada) return undefined;
  const retornos = ctx.grafo.nos.filter((n) => n.raia === no.raiaChamada && n.tipo === 'fim').map((n) => limpar(n.retorno ?? n.rotulo));
  const unicos = [...new Set(retornos)];
  if (!unicos.length) return undefined;
  return secao(
    doc,
    ctx.t('flow.modal.retornos'),
    'retornos',
    lista(
      doc,
      unicos.map((r) => doc.createTextNode(r)),
    ),
  );
}

function conteudoDoGateway(doc: Document, ctx: ContextoDoModal, f: FluxoJson, no: NoDoGrafo, decisao: DecisaoJson | undefined): Node[] {
  const pergunta = el(doc, 'p', 'flow-modal__pergunta', limpar(decisao?.condicao || no.rotulo));
  const saidas = (decisao?.proximo ?? []).map((p) => {
    const destino = ctx.grafo.nos.find((n) => n.id === p.para);
    const linha = el(doc, 'span', 'flow-modal__saida');
    linha.append(el(doc, 'strong', 'flow-modal__condicao', limpar(p.condicao || ctx.t('flow.modal.sem_condicao'))), ' → ', destino?.rotulo ?? p.para);
    return linha;
  });
  const decide = decisao?.papel ? el(doc, 'p', 'flow-modal__decide') : undefined;
  decide?.appendChild(botaoItem(doc, ctx, 'papel', decisao?.papel as string, nomeDoPapel(f, decisao?.papel as string)));
  return juntar(
    secao(doc, ctx.t('flow.modal.pergunta_decisao'), 'pergunta', pergunta),
    saidas.length ? secao(doc, ctx.t('flow.modal.saidas_condicao'), 'saidas-condicao', lista(doc, saidas)) : undefined,
    decide ? secao(doc, ctx.t('flow.modal.decide'), 'decide', decide) : undefined,
    porContexto(
      doc,
      ctx,
      f,
      f.nos.find((n) => n.id === no.id),
    ),
  );
}

/**
 * Who decides and approves the gateway under each context condition (spec novas-demandas, R2.3; owner decision D14): one line
 * per condition, with its roles and the example of how the decision happens there. The flow has no branch per context, so this
 * is the only place the difference shows.
 */
function porContexto(doc: Document, ctx: ContextoDoModal, f: FluxoJson, api: NoApi | undefined): HTMLElement | undefined {
  const itens = api?.porContexto ?? [];
  if (!itens.length) return undefined;
  const papeis = (rotulo: string, ids: string[]): Array<Node | string> =>
    ids.length ? [` · ${rotulo} `, ...ids.flatMap((id, i) => [...(i ? [', '] : []), botaoItem(doc, ctx, 'papel', id, nomeDoPapel(f, id))])] : [];
  const linhas = itens.map((pc) => {
    const linha = el(doc, 'span', 'flow-modal__contexto');
    linha.dataset.variaveis = pc.variaveis.join(' ');
    const apoio = pc.raci.R.filter((id) => id !== pc.decide);
    linha.append(
      el(doc, 'strong', undefined, limpar(pc.quando)),
      ...papeis(ctx.t('flow.modal.por_contexto.decide'), pc.decide ? [pc.decide] : []),
      ...papeis(ctx.t('flow.modal.por_contexto.aprova'), pc.raci.A),
      ...papeis(ctx.t('flow.modal.por_contexto.apoio'), apoio),
    );
    if (pc.exemplo) linha.append(el(doc, 'span', 'flow-modal__contexto-exemplo muted', limpar(pc.exemplo)));
    return linha;
  });
  return secao(doc, ctx.t('flow.modal.por_contexto'), 'por-contexto', lista(doc, linhas));
}

/** Contexts that can skip the step, each with the risk and what to do instead; or why no context may (spec passos-por-contexto). */
function dispensa(doc: Document, ctx: ContextoDoModal, api: NoApi | undefined): HTMLElement | undefined {
  if (api?.indispensavel) return secao(doc, ctx.t('flow.modal.indispensavel'), 'indispensavel', el(doc, 'p', undefined, limpar(api.indispensavel)));
  const regras = api?.dispensavel ?? [];
  if (!regras.length) return undefined;
  const linhas = regras.map((regra) => {
    const linha = el(doc, 'span', 'flow-modal__contexto');
    linha.dataset.variaveis = regra.variaveis.join(' ');
    linha.append(el(doc, 'strong', undefined, limpar(regra.quando)));
    for (const campo of ['motivo', 'risco', 'recomendacao'] as const) {
      const parte = el(doc, 'span', 'flow-modal__contexto-exemplo');
      parte.dataset.campo = campo;
      parte.append(el(doc, 'strong', undefined, `${ctx.t(`flow.modal.dispensa.${campo}`)}: `), limpar(regra[campo]));
      linha.append(parte);
    }
    const fontes = el(doc, 'span', 'flow-modal__contexto-exemplo muted', `${ctx.t('flow.modal.dispensa.fontes')}: `);
    regra.fontes.forEach((f, i) => {
      const a = el(doc, 'a', undefined, f.nome);
      if (f.url) a.href = f.url;
      fontes.append(...(i ? [', '] : []), a);
    });
    linha.append(fontes);
    return linha;
  });
  return secao(doc, ctx.t('flow.modal.dispensa'), 'dispensa', el(doc, 'p', 'muted', ctx.t('flow.modal.dispensa.aviso')), lista(doc, linhas));
}

function acaoDestacar(doc: Document, ctx: ContextoDoModal, id: string, nome: string): HTMLElement | undefined {
  const b = botaoDestacar(doc, ctx, id, nome);
  if (!b) return undefined;
  // In the header beside "Fechar" when the modal offers it (spec fluxo-de-demanda); in the body otherwise.
  if (ctx.cabecalho) {
    ctx.cabecalho(b);
    return undefined;
  }
  const p = el(doc, 'p', 'flow-modal__acoes');
  p.appendChild(b);
  return p;
}

/**
 * Shortcuts to the previous and the next steps of the flow (spec fluxo-de-demanda): the Nós linked to this one by a transition.
 * A gateway has one next step per exit, named with its condition. Each opens in the panel, and "Voltar" returns.
 */
function passosVizinhos(doc: Document, ctx: ContextoDoModal, no: NoDoGrafo): HTMLElement | undefined {
  const transicoes = ctx.grafo.transicoes ?? [];
  const anteriores = [...new Set(transicoes.filter((a) => a.destino === no.id && a.origem !== no.id).map((a) => a.origem))].map((id) => ({ id }));
  const proximos = transicoes.filter((a) => a.origem === no.id && a.destino !== no.id).map((a) => ({ id: a.destino, condicao: a.rotulo }));
  return navegacao(doc, ctx, anteriores, proximos);
}

/**
 * Shortcuts of a Subtarefa: the previous Subtarefa (the task itself for the first one) and the next one (the steps after the task
 * for the last one), so the whole task can be walked step by step.
 */
function subtarefasVizinhas(doc: Document, ctx: ContextoDoModal, no: NoDoGrafo, sub: SubtarefaGrafo): HTMLElement | undefined {
  const irmas = no.subtarefas;
  const i = irmas.findIndex((s) => s.id === sub.id);
  const transicoes = ctx.grafo.transicoes ?? [];
  const anteriores = i > 0 ? [{ id: irmas[i - 1].id }] : [{ id: no.id }];
  const proximos =
    i >= 0 && i < irmas.length - 1
      ? [{ id: irmas[i + 1].id }]
      : transicoes.filter((a) => a.origem === no.id && a.destino !== no.id).map((a) => ({ id: a.destino, condicao: a.rotulo }));
  return navegacao(doc, ctx, anteriores, proximos);
}

/** The "← Anterior" and "Próximo →" rows: one button per step, named with the condition of its exit when there is one. */
function navegacao(
  doc: Document,
  ctx: ContextoDoModal,
  anteriores: Array<{ id: string }>,
  proximos: Array<{ id: string; condicao?: string }>,
): HTMLElement | undefined {
  const nome = (id: string): string | undefined => {
    const achado = resolverNo(ctx.grafo, id);
    return achado ? (achado.subtarefa?.rotulo ?? achado.no.rotulo) : undefined;
  };
  const botao = (id: string, condicao?: string) => {
    const rotulo = nome(id);
    return rotulo ? botaoItem(doc, ctx, TIPO_NO, id, limpar(rotulo) + (condicao ? ` (${limpar(condicao)})` : '')) : undefined;
  };
  const doTipo = (lista: Array<{ id: string; condicao?: string }>) => lista.map((p) => botao(p.id, p.condicao)).filter((b): b is HTMLButtonElement => !!b);
  const antes = doTipo(anteriores);
  const depois = doTipo(proximos);
  if (!antes.length && !depois.length) return undefined;
  const nav = el(doc, 'nav', 'flow-modal__vizinhos');
  nav.setAttribute('aria-label', ctx.t('flow.modal.vizinhos'));
  const grupo = (titulo: string, classe: string, botoes: HTMLButtonElement[]) => {
    if (!botoes.length) return;
    const g = el(doc, 'div', classe);
    g.append(el(doc, 'span', 'muted', titulo), ...botoes);
    nav.appendChild(g);
  };
  grupo(ctx.t('flow.modal.anterior'), 'flow-modal__anteriores', antes);
  grupo(ctx.t('flow.modal.proximo'), 'flow-modal__proximos', depois);
  nav.dataset.flowSecao = 'vizinhos';
  return nav;
}

/** A step that calls a lane has no roles or artifacts of its own: it shows the ones of the lane, without the steps the variants took out. */
function comARaiaChamada(ctx: ContextoDoModal, f: FluxoJson, no: NoDoGrafo, api: NoApi | undefined, sai: (id: string) => boolean): NoApi | undefined {
  if (!api || !no.raiaChamada) return api;
  const r = resumoDaRaia(ctx.grafo, f, no.raiaChamada, (id) => !sai(id));
  return {
    ...api,
    raci: juntarRaci(api.raci, r.raci),
    entradas: juntarDados(api.entradas, r.entradas),
    saidas: juntarDados(api.saidas, r.saidas),
  };
}

function conteudoDoNo(
  doc: Document,
  ctx: ContextoDoModal,
  f: FluxoJson,
  no: NoDoGrafo,
  mudancasDoPasso: NonNullable<OpcoesDoConteudo['mudancasDoPasso']> = () => undefined,
): Node[] {
  const mudancas = mudancasDoPasso(no.id);
  const decisao = f.decisoes.find((d) => d.id === no.id);
  const idDoPlaybook = decisao?.playbook ?? f.comuns?.decisoes.find((d) => d.id === no.id)?.playbook;
  const pb = idDoPlaybook ? [...f.playbooks, ...(f.comuns?.playbooks ?? [])].find((p) => p.id === idDoPlaybook) : undefined;
  const api = comARaiaChamada(
    ctx,
    f,
    no,
    f.nos.find((n) => n.id === no.id),
    (id) => mudancasDoPasso(id)?.sai ?? false,
  );
  const gateway = no.tipo === 'bifurcacao';
  // A task shows its map (spec fluxo-de-demanda, 3): questions, techniques, artifacts and tools linked, then the Subtarefas.
  const mapa = no.tipo === 'tarefa' ? mapaDaTarefa(doc, ctx, f, pb, api) : [];
  const comMapa = mapa.length > 0;
  return juntar(
    meta(doc, [[ctx.t('flow.modal.raia'), nomeDaRaia(ctx, no.raia)]]),
    acaoDestacar(doc, ctx, no.id, no.rotulo),
    passosVizinhos(doc, ctx, no),
    ...(gateway ? conteudoDoGateway(doc, ctx, f, no, decisao) : []),
    conteudoDaChamada(doc, ctx, no),
    // A step the variants took out is not a step the context can skip.
    mudancas ? secao(doc, ctx.t('flow.variantes.no_passo'), 'variantes', ...mudancas.blocos) : undefined,
    mudancas?.sai ? undefined : dispensa(doc, ctx, api),
    pb?.resumo ? secao(doc, ctx.t('flow.modal.resumo'), 'resumo', el(doc, 'p', undefined, limpar(pb.resumo))) : undefined,
    // Who takes part comes right after the summary (spec fluxo-de-demanda): the roles with their RACI letter.
    gateway ? undefined : api ? papeisComLetra(doc, ctx, f, api.raci) : undefined,
    textos(doc, pb?.fazer, 'fazer', ctx.t('flow.modal.fazer')),
    textos(doc, pb?.evitar, 'evitar', ctx.t('flow.modal.evitar')),
    ...mapa,
    no.tipo === 'tarefa' ? diagramaDaTarefa(doc, ctx, api) : undefined,
    comMapa ? undefined : perguntas(doc, ctx, f, pb),
    // A decision shows its RACI below the key questions (owner request, 2026-12-07), besides who decides.
    gateway && api ? papeisComLetra(doc, ctx, f, api.raci) : undefined,
    dados(doc, ctx, f, api?.entradas ?? [], 'entradas', ctx.t('flow.modal.entradas'), true),
    dados(doc, ctx, f, api?.saidas ?? [], 'saidas', ctx.t('flow.modal.saidas'), false),
    retornosDaChamada(doc, ctx, no), // beside the Saídas: both are what leaves the Nó
    // With the map, only the techniques it does not show: not answering a question and not in a Subtarefa.
    tecnicas(doc, ctx, comMapa && api ? tecnicasForaDoMapa(f, pb, api) : (api?.tecnicas ?? [])),
    ...ligacoes(doc, ctx, [api, ...(api?.subtarefas ?? [])], comMapa && api ? categoriasNoMapa(f, pb, api) : undefined),
    skills(doc, ctx, f, [no.id, ...no.subtarefas.map((s) => s.id)]),
    secaoDeRitos(doc, ctx, f, [no.id, ...no.subtarefas.map((s) => s.id)]),
  );
}

function conteudoDaSubtarefa(doc: Document, ctx: ContextoDoModal, f: FluxoJson, no: NoDoGrafo, sub: SubtarefaGrafo): Node[] {
  const api: SubtarefaApi | undefined = f.nos.find((n) => n.id === no.id)?.subtarefas.find((s) => s.id === sub.id);
  const tarefa = botaoItem(doc, ctx, TIPO_NO, no.id, no.rotulo);
  return juntar(
    meta(doc, [
      [ctx.t('flow.modal.raia'), nomeDaRaia(ctx, no.raia)],
      [ctx.t('flow.modal.subtarefa_de'), tarefa],
    ]),
    acaoDestacar(doc, ctx, sub.id, sub.rotulo),
    subtarefasVizinhas(doc, ctx, no, sub),
    api ? papeisComLetra(doc, ctx, f, api.raci) : undefined,
    sub.condicional
      ? secao(
          doc,
          ctx.t('flow.modal.executar_quando'),
          'executar-quando',
          el(doc, 'p', 'flow-modal__quando', sub.quando ? limpar(sub.quando) : ctx.t('flow.modal.nao_informado')),
        )
      : undefined,
    dados(doc, ctx, f, api?.entradas ?? [], 'entradas', ctx.t('flow.modal.entradas'), true),
    dados(doc, ctx, f, api?.saidas ?? [], 'saidas', ctx.t('flow.modal.saidas'), false),
    tecnicas(doc, ctx, api?.tecnicas ?? []),
    ...ligacoes(doc, ctx, [api]),
    skills(doc, ctx, f, [sub.id]),
    secaoDeRitos(doc, ctx, f, [sub.id]),
  );
}

/**
 * Builds the content renderer for the modal. The returned function is synchronous (the shell's contract): it hands back a container
 * with a loading state and fills it when `carregar` resolves.
 */
export function criarRenderizadorDeConteudo(opcoes: OpcoesDoConteudo): RenderizarConteudo {
  return (item, ctx) => {
    const doc = ctx.doc;
    const container = el(doc, 'div', 'flow-modal__conteudo');
    container.dataset.flowConteudo = item.tipo;
    container.tabIndex = -1;

    const preencher = (nos: Node[]): void => {
      const tinhaFoco = container.contains(doc.activeElement) && doc.activeElement !== container;
      container.replaceChildren(...nos);
      const escolhidos = opcoes.papeisDaLente?.() ?? [];
      for (const linha of container.querySelectorAll<HTMLElement>('.flow-modal__papel[data-papel]')) {
        const i = escolhidos.indexOf(linha.dataset.papel ?? '');
        if (i >= 0) marcarMencao(linha, ctx.t, CORES[i % CORES.length]!);
      }
      container.removeAttribute('aria-busy');
      if (tinhaFoco) container.focus();
      opcoes.carregarTermos?.().then(
        (termos) => ligarTermos(container, termos),
        () => {},
      );
    };

    const iniciar = (): void => {
      container.setAttribute('aria-busy', 'true');
      const carregando = el(doc, 'p', 'muted', ctx.t('flow.modal.carregando'));
      carregando.setAttribute('role', 'status');
      container.replaceChildren(carregando);
      opcoes
        .carregar()
        .then((f) => {
          const nos: Node[] = [];
          if (f.fallback) {
            const aviso = el(doc, 'p', 'flow-modal__fallback', ctx.t('flow.modal.fallback'));
            aviso.dataset.fallback = 'true';
            nos.push(aviso);
          }
          if (item.tipo === TIPO_NO) {
            const achado = resolverNo(ctx.grafo, item.id);
            if (achado)
              nos.push(
                ...(achado.subtarefa
                  ? conteudoDaSubtarefa(doc, ctx, f, achado.no, achado.subtarefa)
                  : conteudoDoNo(doc, ctx, f, achado.no, opcoes.mudancasDoPasso)),
              );
          } else {
            nos.push(...detalheDoItem(doc, ctx, f, item, { carregarFatos: opcoes.carregarFatos }));
          }
          preencher(nos);
        })
        .catch(() => {
          const erro = el(doc, 'div', 'flow-erro');
          erro.setAttribute('role', 'alert');
          const tentar = el(doc, 'button', undefined, ctx.t('flow.modal.erro.tentar'));
          tentar.type = 'button';
          tentar.dataset.flowModalTentar = '';
          tentar.addEventListener('click', iniciar);
          erro.append(el(doc, 'p', undefined, ctx.t('flow.modal.erro')), tentar);
          preencher([erro]);
        });
    };
    iniciar();
    return container;
  };
}
