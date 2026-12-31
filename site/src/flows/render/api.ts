// SPDX-License-Identifier: MIT
// Static JSON API of a flow (/api/flows/<id>.json): lanes, nodes, roles, data, rites and questions, read by the flow island.
import type { Page } from '@lib/kit';
import { eixosDaDemanda, variantesDaDemanda } from './variantes';
import { caminhoMinimo, declaradoNaDemanda } from '@lib/flows/caminho';
import { comRotulosLegiveis, gerarGrafo } from '@lib/flows/graph';
import { type Hierarquia, hierarquiaDoGuia } from '@lib/flows/hierarquia';
import { gerarDiagramaDoGrafo, mostrarIdNoRotulo } from '@lib/flows/mermaid';
import { gerarDiagramaDaTarefa } from '@lib/flows/mermaid/vistas';
import { contexto, isMap } from '@lib/flows/graph/contexto';
import { descreverCondicao, lacunasDeDados, rastrearDados } from '@lib/flows/guide/rastreio';
import { raciDoContexto } from '@lib/flows/guide/validate/raci';
import { selosVisiveis } from '@lib/catalog';
import { parseWikilinks } from '@lib/common/wikilinks';
import type { Ctx } from '../../common/render/util';
import { faixasDaCategoria } from '../../catalog';

// The types of the payload come from the contract in lib/flows/api.ts (Zod is the source; schema/api has the JSON Schema).
export type {
  CategoriaApi,
  DadoApi,
  DestinoApi,
  ExternoApi,
  FluxoApi,
  LetrasRaci,
  NoApi,
  PapelApi,
  PerguntaApi,
  RefDado,
  RefTecnica,
  RitoApi,
  SubtarefaApi,
} from '@lib/flows/api';
import type {
  CategoriaApi,
  DadoApi,
  DestinoApi,
  ExternoApi,
  FluxoApi,
  LetrasRaci,
  NoApi,
  PapelApi,
  PerguntaApi,
  RefDado,
  RefTecnica,
  RitoApi,
  SubtarefaApi,
} from '@lib/flows/api';

/** A list of raw guide items, as the guide schema validated it. */
const doGuia = (v: unknown): Array<Record<string, unknown>> => (Array.isArray(v) ? (v as Array<Record<string, unknown>>) : []);
const strs = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const uniq = (xs: string[]): string[] => [...new Set(xs)];

/** R = papel + apoio, A = aprova, C = consultado, I = informado (same reading as the RACI validator). */
function raciDe(item: Record<string, unknown>): LetrasRaci {
  return {
    R: uniq([...(typeof item.papel === 'string' && item.papel ? [item.papel] : []), ...strs(item.apoio)]),
    A: typeof item.aprova === 'string' && item.aprova ? [item.aprova] : [],
    C: uniq(strs(item.consultado)),
    I: uniq(strs(item.informado)),
  };
}

/**
 * A gateway's RACI per context condition (spec novas-demandas, R2.3; owner decision D14); absent when the gateway does not
 * vary. `legivel` turns the condition into the text people read (variable names instead of ids).
 */
function porContextoDe(no: Record<string, unknown>, legivel: (texto: string) => string): { porContexto?: NonNullable<NoApi['porContexto']> } {
  const itens = doGuia(no.por_contexto).filter((pc) => isMap(pc.quando));
  if (!itens.length) return {};
  return {
    porContexto: itens.map((pc) => {
      const efetivo = raciDoContexto(no, pc) as Record<string, unknown>;
      const quando = pc.quando as Record<string, unknown>;
      const termos = doGuia([...(Array.isArray(quando.todos) ? quando.todos : []), ...(Array.isArray(quando.algum) ? quando.algum : [])]);
      return {
        quando: legivel(descreverCondicao(quando)),
        variaveis: uniq(termos.map((t) => t.var).filter((v): v is string => typeof v === 'string')),
        raci: raciDe(efetivo),
        ...(typeof efetivo.papel === 'string' && efetivo.papel ? { decide: efetivo.papel } : {}),
        ...(typeof pc.exemplo === 'string' && pc.exemplo ? { exemplo: pc.exemplo } : {}),
      };
    }),
  };
}

/** Rules that let a context skip the step, and the reason no context may (spec passos-por-contexto). */
function dispensaDe(
  no: Record<string, unknown>,
  legivel: (texto: string) => string,
  destinos: (v: unknown) => DestinoApi[],
): Pick<NoApi, 'dispensavel' | 'indispensavel'> {
  const regras = doGuia(no.dispensavel_quando).filter((regra) => isMap(regra.quando));
  return {
    ...(regras.length
      ? {
          dispensavel: regras.map((regra) => {
            const quando = regra.quando as Record<string, unknown>;
            const termos = doGuia([...(Array.isArray(quando.todos) ? quando.todos : []), ...(Array.isArray(quando.algum) ? quando.algum : [])]);
            return {
              quando: legivel(descreverCondicao(quando)),
              variaveis: uniq(termos.map((t) => t.var).filter((v): v is string => typeof v === 'string')),
              motivo: String(regra.motivo),
              risco: String(regra.risco),
              recomendacao: String(regra.recomendacao),
              fontes: destinos(regra.fontes),
              ...(typeof regra.segue_por === 'string' ? { seguePor: regra.segue_por } : {}),
            };
          }),
        }
      : {}),
    ...(typeof no.indispensavel === 'string' ? { indispensavel: no.indispensavel } : {}),
  };
}

function uniaoRaci(partes: LetrasRaci[]): LetrasRaci {
  const saida: LetrasRaci = { R: [], A: [], C: [], I: [] };
  for (const l of ['R', 'A', 'C', 'I'] as const) saida[l] = uniq(partes.flatMap((p) => p[l]));
  return saida;
}

/** RACI per node, inputs and outputs, and data tracing for one demand. References only: entity text stays on the entity pages. */
function dadosDoFluxo(
  ctx: Ctx,
  demandaId: string,
): { papeis: PapelApi[]; nos: NoApi[]; dados: Record<string, DadoApi>; ritos: Record<string, RitoApi>; externos: Record<string, ExternoApi> } {
  const doc = ctx.doc() as Record<string, unknown>;
  const c = contexto(doc, demandaId);
  const rastro = rastrearDados(doc);
  const lacunas = lacunasDeDados(doc);
  const artefatos = new Map<string, Record<string, unknown>>();
  for (const a of Array.isArray(doc.artefatos) ? doc.artefatos : []) if (isMap(a) && typeof a.id === 'string') artefatos.set(a.id, a);
  const url = (id: string): string | null => {
    const page = ctx.index.byId.get(id);
    return page ? ctx.href(page.route) : null;
  };
  const nome = (id: string): string => ctx.index.byId.get(id)?.nome ?? id;
  // D22: a tool note points to the techniques it carries out; the panel reads the link the other way round.
  const ferramentasDaTecnica = new Map<string, DestinoApi[]>();
  for (const p of ctx.index.pages) {
    if (p.tipo !== 'ferramenta') continue;
    for (const raw of Array.isArray(p.entity.data.tecnicas) ? p.entity.data.tecnicas : []) {
      const alvo = ctx.index.resolve(parseWikilinks(String(raw))[0]?.id ?? '')?.id;
      if (alvo) ferramentasDaTecnica.set(alvo, [...(ferramentasDaTecnica.get(alvo) ?? []), { id: p.id, nome: p.nome, url: ctx.href(p.route) }]);
    }
  }
  const ferramentasDe = (id: string): { ferramentas?: DestinoApi[] } => {
    const lista = ferramentasDaTecnica.get(ctx.index.resolve(id)?.id ?? id);
    return lista?.length ? { ferramentas: [...lista].sort((a, b) => a.nome.localeCompare(b.nome)) } : {};
  };
  const tecnicasDe = (...fontes: unknown[]): RefTecnica[] => {
    const vistas = new Map<string, RefTecnica>();
    for (const fonte of fontes)
      for (const v of Array.isArray(fonte) ? fonte : []) {
        const id = typeof v === 'string' ? v : isMap(v) && typeof v.tecnica === 'string' ? v.tecnica : '';
        if (!id || vistas.has(id)) continue;
        const uso = isMap(v) && typeof v.uso === 'string' ? v.uso : undefined;
        vistas.set(id, { id, nome: nome(id), url: url(id), ...(uso ? { uso } : {}), ...ferramentasDe(id) });
      }
    return [...vistas.values()];
  };
  const destinos = (v: unknown): DestinoApi[] => strs(v).map((id) => ({ id, nome: nome(id), url: url(id) }));
  /** The condition as people read it: variable ids become their names, enum values lose the underscores. */
  const condicaoLegivel = (texto: string): string =>
    texto.replace(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g, (t) => (ctx.index.byId.get(t)?.tipo === 'variavel' ? nome(t) : t.replace(/_/g, ' ')));
  const categoriasDoGuia = new Map<string, Record<string, unknown>>();
  for (const cf of Array.isArray(doc.categorias_ferramenta) ? doc.categorias_ferramenta : [])
    if (isMap(cf) && typeof cf.id === 'string') categoriasDoGuia.set(cf.id, cf);
  /** Editorial picks of a catalog category, in this order: essential, best value, cheapest, top quality. Only notes that exist. */
  const escolhasDoCatalogo = (catId: string): DestinoApi[] => {
    const page = ctx.index.byId.get(catId);
    const faixas = page ? faixasDaCategoria(ctx, page) : undefined;
    const vistos = new Set<string>();
    const saida: DestinoApi[] = [];
    for (const campo of ['essenciais', 'custoBeneficio', 'maisBarata', 'qualidadeMaxima'] as const)
      for (const raw of faixas?.[campo] ?? []) {
        const alvo = parseWikilinks(raw)[0]?.id;
        if (!alvo || vistos.has(alvo) || saida.length >= 3 || ctx.index.byId.get(alvo)?.tipo !== 'ferramenta') continue;
        vistos.add(alvo);
        saida.push({ id: alvo, nome: nome(alvo), url: url(alvo) });
      }
    return saida;
  };
  const categorias = (v: unknown): CategoriaApi[] =>
    destinos(v).map((d) => {
      const catId = categoriasDoGuia.get(d.id)?.categoria_catalogo;
      if (typeof catId !== 'string' || !ctx.index.byId.has(catId)) return d;
      return { ...d, catalogo: { id: catId, nome: nome(catId), url: url(catId) }, ferramentas: selosVisiveis() ? escolhasDoCatalogo(catId) : [] };
    });
  const ligacoes = (item: Record<string, unknown>): { categorias?: CategoriaApi[]; guias?: DestinoApi[] } => ({
    ...(strs(item.categorias_ferramenta).length ? { categorias: categorias(item.categorias_ferramenta) } : {}),
    ...(strs(item.guias_praticos).length ? { guias: destinos(item.guias_praticos) } : {}),
  });
  const diagramaDe = (no: Record<string, unknown>): { diagrama?: NoApi['diagrama'] } => {
    const d = no.diagrama;
    if (!isMap(d) || typeof d.tipo !== 'string') return {};
    const texto = gerarDiagramaDaTarefa(no, nome);
    return texto ? { diagrama: { tipo: d.tipo, texto, ...(typeof d.porque === 'string' ? { porque: d.porque } : {}) } } : {};
  };
  const usados = new Set<string>();
  const refs = (v: unknown): RefDado[] =>
    strs(v).flatMap((id) => {
      const r = rastro[id];
      if (!r) return [];
      usados.add(id);
      return [{ id, tipo: r.tipo, url: url(id) }];
    });
  const nos: NoApi[] = c.ordemNos.map((id) => {
    const no = c.nos.get(id) as Record<string, unknown>;
    const subs = (Array.isArray(no.subtarefas) ? no.subtarefas : []).filter(isMap).filter((s) => typeof s.id === 'string');
    const subtarefas: SubtarefaApi[] = subs.map((s) => {
      const quando = condicaoLegivel(descreverCondicao(s.quando));
      return {
        id: String(s.id),
        ...(typeof s.rotulo === 'string' ? { rotulo: s.rotulo } : {}),
        ...(typeof s.porque === 'string' ? { porque: s.porque } : {}),
        ...(quando ? { quando } : {}),
        ...(s.sem_ferramenta === true ? { semFerramenta: true } : {}),
        raci: raciDe(s),
        entradas: refs(s.entradas),
        saidas: refs(s.saidas),
        tecnicas: tecnicasDe(s.tecnicas),
        ...ligacoes(s),
      };
    });
    return {
      id,
      tipo: String(no.tipo),
      raia: String(no.raia),
      raci: uniaoRaci([raciDe(no), ...subtarefas.map((s) => s.raci)]),
      entradas: refs(no.entradas),
      saidas: refs(no.saidas),
      tecnicas: tecnicasDe(no.tecnicas, ...subs.map((s) => s.tecnicas)),
      ...ligacoes(no),
      subtarefas,
      ...(no.sem_ferramenta === true ? { semFerramenta: true } : {}),
      ...diagramaDe(no),
      ...porContextoDe(no, condicaoLegivel),
      ...dispensaDe(no, condicaoLegivel, destinos),
    };
  });
  // Roles that only take part in one work context still need a name on the page.
  const comPapel = new Set(nos.flatMap((n) => [n.raci, ...(n.porContexto ?? []).map((pc) => pc.raci)].flatMap((r) => Object.values(r).flat())));
  const papeis: PapelApi[] = (Array.isArray(doc.papeis) ? doc.papeis : [])
    .filter((p) => isMap(p) && typeof p.id === 'string' && comPapel.has(p.id))
    .map((p) => ({
      id: String((p as Record<string, unknown>).id),
      nome: nome(String((p as Record<string, unknown>).id)),
      url: url(String((p as Record<string, unknown>).id)),
    }));
  const dados: Record<string, DadoApi> = {};
  for (const id of Object.keys(rastro)) {
    if (!usados.has(id)) continue;
    const r = rastro[id];
    const dado: DadoApi = {
      tipo: r.tipo,
      nome: nome(id),
      url: url(id),
      produzidoPor: r.produzido_por,
      consumidoPor: r.consumido_por,
      semProdutor: (lacunas[id] ?? []).includes('produtor'),
    };
    const art = artefatos.get(id);
    if (r.tipo === 'artefato' && art) {
      if (typeof art.tipo === 'string') {
        dado.tipoArtefato = art.tipo;
        if (ctx.t?.has(`v.artefato_tipo.${art.tipo}`)) dado.rotuloTipoArtefato = ctx.t(`v.artefato_tipo.${art.tipo}`);
      }
      if (typeof art.subtipo === 'string') {
        dado.subtipo = art.subtipo;
        if (ctx.t?.has(`v.subtipo.${art.subtipo}`)) dado.rotuloSubtipo = ctx.t(`v.subtipo.${art.subtipo}`);
      }
    }
    dados[id] = dado;
  }
  return { papeis, nos, dados, ...ritosEExternos(ctx, doc, c, nos, dados, url, nome) };
}

/** Summary of a lane shown above its diagram (spec fluxo-de-demanda, 2.2). */
export type ResumoDaRaia = {
  responsabilidade: string;
  /** Roles of the lane Nós: who does (R), who approves (A), who is consulted (C). */
  papeis: { R: DestinoApi[]; A: DestinoApi[]; C: DestinoApi[] };
  /** Artifacts the lane needs that it does not produce itself, each with the names of the lanes of the demand that produce it
   *  (empty when nothing in the demand produces it), and the artifacts the lane produces. */
  entradas: Array<DestinoApi & { de: string[] }>;
  saidas: DestinoApi[];
};

export function resumoDasRaias(ctx: Ctx, demandaId: string): Record<string, ResumoDaRaia> {
  const { nos } = dadosDoFluxo(ctx, demandaId);
  const raias = ((ctx.doc().raias as unknown[] | undefined) ?? []).filter(isMap).filter((r) => r.demanda === demandaId);
  const destino = (id: string): DestinoApi => {
    const page = ctx.index.byId.get(id);
    return { id, nome: page?.nome ?? id, url: page ? ctx.href(page.route) : null };
  };
  const saida: Record<string, ResumoDaRaia> = {};
  for (const r of raias) {
    const daRaia = nos.filter((n) => n.raia === r.id);
    const itens = daRaia.flatMap((n) => [n, ...n.subtarefas]);
    const artefatos = (lista: RefDado[]) => lista.filter((d) => d.tipo === 'artefato').map((d) => d.id);
    const produz = uniq(itens.flatMap((i) => artefatos(i.saidas)));
    const precisa = uniq(itens.flatMap((i) => artefatos(i.entradas))).filter((id) => !produz.includes(id));
    const produtoras = (id: string) =>
      raias
        .filter((o) => o.id !== r.id && o.orquestradora !== true)
        .filter((o) => nos.filter((n) => n.raia === o.id).some((n) => [n, ...n.subtarefas].some((i) => artefatos(i.saidas).includes(id))))
        .map((o) => (typeof o.nome === 'string' ? o.nome : String(o.id)));
    const papel = (letra: 'R' | 'A' | 'C') => uniq(daRaia.flatMap((n) => n.raci[letra])).map(destino);
    saida[String(r.id)] = {
      responsabilidade: typeof r.responsabilidade === 'string' ? r.responsabilidade : '',
      papeis: { R: papel('R'), A: papel('A'), C: papel('C') },
      entradas: precisa.map((id) => ({ ...destino(id), de: produtoras(id) })),
      saidas: produz.map(destino),
    };
  }
  return saida;
}

/**
 * Ritos and out-of-demand producers/consumers that the modal needs to name. Producers and consumers are ids of Nós, Subtarefas,
 * Raias or ritos of the whole guide; the ones that are not in this demand are listed once, with name and page only.
 */
function ritosEExternos(
  ctx: Ctx,
  doc: Record<string, unknown>,
  c: ReturnType<typeof contexto>,
  nos: NoApi[],
  dados: Record<string, DadoApi>,
  url: (id: string) => string | null,
  nome: (id: string) => string,
): { ritos: Record<string, RitoApi>; externos: Record<string, ExternoApi> } {
  const locais = new Set(nos.flatMap((n) => [n.id, ...n.subtarefas.map((s) => s.id)]));
  const ritosDoGuia = new Map<string, Record<string, unknown>>();
  for (const r of Array.isArray(doc.ritos) ? doc.ritos : []) if (isMap(r) && typeof r.id === 'string') ritosDoGuia.set(r.id, r);
  const citados = new Set(Object.values(dados).flatMap((d) => [...d.produzidoPor, ...d.consumidoPor]));
  const ritos: Record<string, RitoApi> = {};
  for (const [id, r] of ritosDoGuia) {
    const aqui = strs(r.acontece_em).filter((x) => locais.has(x));
    if (aqui.length === 0 && !citados.has(id)) continue;
    ritos[id] = { nome: nome(id), url: url(id), nos: aqui };
  }
  const externos: Record<string, ExternoApi> = {};
  // Subtarefas have no page of their own (and some Nós, like the ends of a lane, neither): name them by their label and, for a
  // Subtarefa, link the page of the Nó that owns it.
  const semPagina = new Map<string, { rotulo: string; url: string | null; tipo: string }>();
  for (const d of Array.isArray(doc.decisoes) ? doc.decisoes : [])
    if (isMap(d) && typeof d.id === 'string') {
      semPagina.set(d.id, { rotulo: String(d.rotulo ?? d.id), url: url(d.id), tipo: 'no' });
      for (const s of Array.isArray(d.subtarefas) ? d.subtarefas : [])
        if (isMap(s) && typeof s.id === 'string') semPagina.set(s.id, { rotulo: String(s.rotulo ?? s.id), url: url(d.id), tipo: 'subtarefa' });
    }
  for (const id of citados) {
    if (locais.has(id) || c.raias.has(id) || ritosDoGuia.has(id)) continue;
    const page = ctx.index.byId.get(id);
    const alt = semPagina.get(id);
    if (page) externos[id] = { nome: page.nome, url: url(id), tipo: page.tipo };
    else if (alt) externos[id] = { nome: alt.rotulo, url: alt.url, tipo: alt.tipo };
  }
  return { ritos, externos };
}

/**
 * Texts of the key questions the playbooks of this demand cite. Questions are anchors of the guide (no page of their own), so the text
 * is read from the guide and stored once here, keyed by id; the playbook keeps the ids and their order.
 */
function perguntasDoFluxo(ctx: Ctx, playbooks: unknown): Record<string, PerguntaApi> {
  const doGuia = new Map<string, Record<string, unknown>>();
  for (const q of Array.isArray(ctx.doc().perguntas) ? (ctx.doc().perguntas as unknown[]) : [])
    if (isMap(q) && typeof q.id === 'string' && typeof q.texto === 'string') doGuia.set(q.id, q);
  const destinos = (ids: string[]): DestinoApi[] =>
    ids.map((id) => {
      const page = ctx.index.resolve(id);
      return { id, nome: page?.nome ?? id, url: page ? ctx.href(page.route) : null };
    });
  const saida: Record<string, PerguntaApi> = {};
  for (const pb of Array.isArray(playbooks) ? playbooks : [])
    for (const id of isMap(pb) ? strs(pb.perguntas_chave) : []) {
      const q = doGuia.get(id);
      if (q === undefined) continue;
      const pergunta: PerguntaApi = { texto: String(q.texto) };
      if (strs(q.responde_com).length) pergunta.respondeCom = destinos(strs(q.responde_com));
      if (strs(q.registra_em).length) pergunta.registraEm = destinos(strs(q.registra_em));
      saida[id] = pergunta;
    }
  return saida;
}

const hierarquias = new WeakMap<object, Map<string, Hierarquia>>();

/** Level, children and parents of a demand (spec hierarquia-de-demandas), computed once per guide document. */
export function hierarquia(ctx: Ctx, demandaId: string): Hierarquia {
  const doc = ctx.doc() as object;
  let mapa = hierarquias.get(doc);
  if (!mapa) {
    mapa = hierarquiaDoGuia(doc as Record<string, unknown>);
    hierarquias.set(doc, mapa);
  }
  return mapa.get(demandaId) ?? { nivel: 'execucao', filhas: [], pais: [] };
}

/** The minimum path of a demand that declares its outcome; the `caminho` check guarantees it can be derived. */
export function caminhoDaDemanda(ctx: Ctx, demandaId: string): Pick<FluxoApi, 'caminhoMinimo'> {
  const doc = ctx.doc() as Record<string, unknown>;
  const demanda = (Array.isArray(doc.demandas) ? doc.demandas : []).filter(isMap).find((d) => d.id === demandaId);
  const declarado = declaradoNaDemanda(demanda as Parameters<typeof declaradoNaDemanda>[0]);
  if (!declarado) return {};
  const caminho = caminhoMinimo(gerarGrafo(doc, demandaId), declarado.desfecho, declarado.passaPor, declarado.evita);
  return caminho ? { caminhoMinimo: { desfecho: declarado.desfecho, ...caminho, ...(declarado.observacao ? { observacao: declarado.observacao } : {}) } } : {};
}

export function flowJson(ctx: Ctx, page: Page): FluxoApi {
  const d = page.entity.data;
  const library = d.biblioteca === true;
  const raias = Array.isArray(d.raias) ? d.raias : [];
  const diagrams: Record<string, string> = {};
  if (!library && raias.length) {
    const grafo = gerarGrafo(ctx.doc(), page.id);
    // Same labels as the island (no id); the guide notes built in the same run keep the default.
    mostrarIdNoRotulo(false);
    try {
      for (const view of ['visao', 'completo']) diagrams[view] = gerarDiagramaDoGrafo(comRotulosLegiveis(grafo), view, false).texto;
    } finally {
      mostrarIdNoRotulo(true);
    }
  }
  const extra = !library && raias.length ? dadosDoFluxo(ctx, page.id) : { papeis: [], nos: [], dados: {}, ritos: {}, externos: {} };
  const eixos = library ? [] : eixosDaDemanda(ctx, page.id);
  const comuns = !library && raias.length ? playbooksComuns(ctx, extra.nos) : { decisoes: [], playbooks: [] };
  return {
    id: page.id,
    tipo: page.tipo,
    locale: ctx.locale,
    nome: page.nome,
    sigla: typeof d.sigla === 'string' ? d.sigla : null,
    biblioteca: library,
    ...hierarquia(ctx, page.id),
    ...caminhoDaDemanda(ctx, page.id),
    raias,
    // Raw guide items: their shape is the contract of schema/flows.schema.json, which the `flows` check validates.
    decisoes: doGuia(d.decisoes),
    playbooks: doGuia(d.playbooks),
    ...(eixos.length ? { variantes: variantesDaDemanda(ctx, eixos) as unknown as FluxoApi['variantes'] } : {}),
    /** True when this locale has no translation of the guide content and the pt-BR text is served (Requirements 6.12, 15.5). */
    fallback: page.entity.fallback,
    perguntas: !library && raias.length ? perguntasDoFluxo(ctx, [...(Array.isArray(d.playbooks) ? d.playbooks : []), ...comuns.playbooks]) : {},
    /** Decisions and playbooks of the common lanes this demand calls (kept apart from the demand's own). */
    comuns,
    diagrams,
    papeis: extra.papeis,
    nos: extra.nos,
    dados: extra.dados,
    ritos: extra.ritos,
    externos: extra.externos,
    skills: skillsPorItem(ctx, extra.nos),
  };
}

/** Playbooks of the Nós that belong to the common library, with the decision-to-playbook link the Modal needs. */
function playbooksComuns(ctx: Ctx, nos: NoApi[]): { decisoes: Array<{ id: string; playbook: string }>; playbooks: Array<Record<string, unknown>> } {
  const dados = ctx.index.byId.get('comum')?.entity.data;
  const ids = new Set(nos.map((n) => n.id));
  const lista = (v: unknown): Array<Record<string, unknown>> => (Array.isArray(v) ? v.filter(isMap) : []);
  const decisoes = lista(dados?.decisoes)
    .filter((d) => ids.has(String(d.id)) && typeof d.playbook === 'string')
    .map((d) => ({ id: String(d.id), playbook: String(d.playbook) }));
  const usados = new Set(decisoes.map((d) => d.playbook));
  return { decisoes, playbooks: lista(dados?.playbooks).filter((p) => usados.has(String(p.id))) };
}

/** Skills that point to each Nó and Subtarefa of the demand, derived from the inverse index; items without skills are left out. */
function skillsPorItem(ctx: Ctx, nos: NoApi[]): Record<string, DestinoApi[]> {
  const saida: Record<string, DestinoApi[]> = {};
  for (const id of nos.flatMap((n) => [n.id, ...n.subtarefas.map((s) => s.id)])) {
    const lista = ctx.index
      .inbound(id)
      .filter((i) => i.page.tipo === 'skill')
      .map((i) => ({ id: i.page.id, nome: i.page.nome, url: ctx.href(i.page.route) }));
    if (lista.length) saida[id] = [...new Map(lista.map((s) => [s.id, s])).values()].sort((a, b) => a.id.localeCompare(b.id));
  }
  return saida;
}
