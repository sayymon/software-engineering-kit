// SPDX-License-Identifier: MIT
// The menu of a demand (specs passos-por-contexto and variantes-e-fluxos-3d): the variants change the flow (`var` in the address) and the
// context says what is left to skip (`ctx`). Both mark the drawing that is already there and fill the lists of the menu. Fields and rules
// come from the server, so without JavaScript every rule stays readable. Nothing is removed from the drawing.
import { avaliar, type Condicao } from '@lib/flows/contexto';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { Selecao } from '@lib/flows/variantes';
import { contarPorRaia, escreverConfiguracao, escreverVariantes, lerConfiguracao, lerVariantes, type Configuracao, type Pergunta } from './configuracao';
import { descricaoDoPasso, mostrarContagem, type MarcaDaEtapa, type MarcaDoPasso } from './contagem';
import { montarCampos, SELECAO_VAZIA } from './eixos';
import { calcular, fluxoAjustado, fluxoDoGrafo, type DadosDeVariantes, type FluxoComVariantes } from './fluxo-com-variantes';
import type { FluxoJson } from './loader';
import { listaDoQueMudou, mudancasDoPasso, nomesDasOpcoes, type Leitura } from './mudancas';

const ESTADOS = { true: 'dispensado', false: 'faca', undefined: 'depende' } as const;
/** Team structures that count on agents: they contradict "no agents". */
const COM_AGENTES: readonly string[] = ['pessoas_com_agentes', 'agentes_com_revisao'];

/** What the menu keeps in the address. */
export interface Escolhas {
  var?: string;
  ctx?: string;
}

export interface OpcoesDoContexto {
  t: (chave: string, vars?: Record<string, string | number>) => string;
  /** The graph with the raw returns of the guide, which the variants compare. */
  doGuia: ModeloDeGrafo;
  ler(): Escolhas;
  /** Writes the choices: `push` for an answer (Back undoes it), `replace` to correct an address with an option that no longer exists. */
  gravar(escolhas: Escolhas, modo: 'push' | 'replace'): void;
  /** Shows a step in the flow ("Ver no fluxo"). */
  verNoFluxo(id: string): void;
  /** How many choices were made. */
  aoMudar?(escolhas: number): void;
  /** Other variants: steps and roles are not the same any more. Not called for the ones the page opened with. */
  aoMudarFluxo?(): void;
}

export interface ContextoMontado {
  /** Reads the address again and updates the fields, the lists and the marks. Never redraws the flow. */
  aplicar(): void;
  /** The lane on the stage, or none on the overview and on the full flow. */
  verEtapa(raia: string | undefined): void;
  /** The flow data with the roles the variants change; `soQueFica` drops what left the flow. */
  ajustar(fluxo: FluxoJson, soQueFica: boolean): FluxoJson;
  mudancasDoPasso(id: string): { sai: boolean; blocos: Node[] } | undefined;
  destruir(): void;
}

const SEM_MENU: ContextoMontado = { aplicar: () => {}, verEtapa: () => {}, ajustar: (f) => f, mudancasDoPasso: () => undefined, destruir: () => {} };

function lerDados(secao: HTMLElement): DadosDeVariantes | undefined {
  const texto = secao.querySelector('[data-variantes-dados]')?.textContent;
  return texto ? (JSON.parse(texto) as DadosDeVariantes) : undefined;
}

/** Wires the menu to the stage and to the address. A demand without rules and without axes has no menu and nothing to do. */
export function montarContexto(
  secao: HTMLElement | null,
  raiz: HTMLElement,
  palco: HTMLElement,
  grafo: ModeloDeGrafo,
  opcoes: OpcoesDoContexto,
): ContextoMontado {
  const um = <T extends HTMLElement = HTMLElement>(nome: string): T | null => secao?.querySelector<T>(`[data-${nome}]`) ?? null;
  const form = um<HTMLFormElement>('contexto-form');
  const formDosEixos = um<HTMLFormElement>('eixos-form');
  if (!secao || (!form && !formDosEixos)) return SEM_MENU;
  const { t } = opcoes;
  const doc = secao.ownerDocument;
  const campos = [...(form?.querySelectorAll('select') ?? [])];
  const perguntas: Pergunta[] = campos.map((c) => ({ id: c.name, valores: [...c.options].map((o) => o.value).filter(Boolean) }));
  const itens = [...secao.querySelectorAll<HTMLElement>('[data-contexto-no]')];
  const resumo = um('contexto-resumo');
  const lista = um('contexto-escolhas');
  const limpar = um<HTMLButtonElement>('contexto-limpar');
  const aplicaveis = um('contexto-aplicaveis');
  const listaAplicaveis = aplicaveis?.querySelector('ul');
  const todas = um<HTMLDetailsElement>('contexto-todas');
  const listaTodas = todas?.querySelector('ul');
  const aviso = um('contexto-aviso');
  const resumoDasVariantes = um('variantes-resumo');
  const contradicao = um('variantes-contradicao');
  const daEtapa = um('variantes-etapa');
  const mudancas = um('mudancas');
  const raias = grafo.raias.map((r) => r.id);

  const dados = lerDados(secao);
  const eixos = dados?.eixos ?? [];
  const fluxo = fluxoDoGrafo(opcoes.doGuia, dados?.indispensaveis ?? []);
  const camposDosEixos = formDosEixos ? montarCampos(formDosEixos, daEtapa, eixos, grafo, t) : undefined;

  let atual: Configuracao = { respostas: {}, guardadas: {}, ignoradas: 0 };
  let selecao: Required<Selecao> = SELECAO_VAZIA;
  let textoDaSelecao: string | undefined;
  let com: FluxoComVariantes | undefined;
  let etapa: string | undefined;
  let dispensados = new Set<string>();
  let etapas = new Map<string, MarcaDaEtapa>();
  let passos = new Map<string, MarcaDoPasso>();
  let montado = false;

  const leitura = (): Leitura | undefined => (dados && com ? { doc, t, grafo, dados, com } : undefined);
  const recalcular = (): void => {
    com = dados && calcular(opcoes.doGuia, fluxo, dados, selecao);
    passos = new Map();
    if (!com) return;
    const r = com.resultado;
    for (const id of r.ficam) {
      const marca: MarcaDoPasso = {
        mais: r.complementos.get(id)?.length ?? 0,
        mudou: r.mudancas.has(id),
        respondida: r.respostas.has(id),
        conflitos: r.conflitos.filter((c) => c.passo === id).length,
      };
      if (marca.mais || marca.mudou || marca.respondida || marca.conflitos) passos.set(id, marca);
    }
  };

  const descricao = (id: string): string => {
    const l = leitura();
    const saiu = com?.resultado.saem.get(id);
    if (l && com?.fora.has(id)) return saiu?.length ? t('flow.variantes.fora.por', { opcoes: nomesDasOpcoes(l, saiu) }) : t('flow.variantes.fora');
    const marca = passos.get(id);
    return [dispensados.has(id) && (secao.dataset.textoDispensado ?? ''), marca && descricaoDoPasso(marca, t)].filter(Boolean).join(', ');
  };
  const marcar = (): void => {
    mostrarContagem(raiz, palco, raias, etapas, passos, t);
    for (const no of palco.querySelectorAll('[data-id]')) {
      const id = no.getAttribute('data-id') ?? '';
      no.toggleAttribute('data-dispensado', dispensados.has(id));
      no.toggleAttribute('data-fora', com?.fora.has(id) || com?.fora.has(`cluster:${id}`) || false);
      if (raias.includes(id.replace(/^cluster:/, ''))) continue; // the count describes the lanes
      const texto = descricao(id);
      if ((no.getAttribute('aria-description') ?? '') === texto) continue;
      if (texto) no.setAttribute('aria-description', texto);
      else no.removeAttribute('aria-description');
    }
  };

  const ficha = (rotulo: string, pergunta: string, valor: string, dataset: Record<string, string>): HTMLElement => {
    const li = doc.createElement('li');
    const b = doc.createElement('button');
    b.type = 'button';
    Object.assign(b.dataset, dataset);
    b.textContent = `${rotulo} ×`;
    b.setAttribute('aria-label', t('flow.contexto.tirar', { pergunta, valor }));
    li.append(b);
    return li;
  };
  /** The choices as chips on top of the menu: one click takes one out. */
  const mostrarEscolhas = (): void => {
    const doContexto = campos
      .filter((c) => c.value)
      .map((c) => {
        const valor = c.selectedOptions[0]?.textContent ?? c.value;
        const pergunta = c.labels?.[0]?.firstChild?.textContent?.trim() ?? c.name;
        return ficha(`${pergunta}: ${valor}`, pergunta, valor, { contextoTirar: c.name });
      });
    const dasVariantes = (camposDosEixos?.escolhas(selecao) ?? []).map(({ eixo, opcao, nome, raia }) =>
      ficha(nome, eixo.nome, nome, { varianteTirar: opcao, varianteEixo: eixo.id, ...(raia ? { varianteRaia: raia } : {}) }),
    );
    const fichas = [...dasVariantes, ...doContexto];
    lista?.replaceChildren(...fichas);
    if (lista) lista.hidden = !fichas.length;
    if (limpar) limpar.hidden = !fichas.length;
    opcoes.aoMudar?.(fichas.length);
  };
  const mostrarMudancas = (): void => {
    const l = leitura();
    if (resumoDasVariantes) {
      resumoDasVariantes.textContent = com
        ? t('flow.variantes.resumo', { ficam: com.resultado.ficam.size, total: com.resultado.base.size })
        : t('flow.variantes.convite');
    }
    if (contradicao) {
      const ha = selecao.demanda.modo_ia?.includes('sem_agentes') && COM_AGENTES.includes(atual.respostas.estrutura_do_time ?? '');
      contradicao.hidden = !ha;
      contradicao.textContent = ha ? t('flow.variantes.contradicao') : '';
    }
    if (!mudancas) return;
    const abertas = new Set([...mudancas.querySelectorAll<HTMLDetailsElement>('details[open]')].map((d) => d.dataset.mudancasEtapa));
    mudancas.hidden = !l;
    mudancas.replaceChildren(...(l ? listaDoQueMudou(l, etapa) : []));
    for (const d of mudancas.querySelectorAll('details')) d.open = abertas.has(d.dataset.mudancasEtapa);
  };
  const mostrarContexto = (): void => {
    for (const c of campos) c.value = atual.respostas[c.name] ?? '';
    dispensados = new Set();
    // What the variants took out is no longer a step to skip.
    const valem = itens.filter((i) => !com?.fora.has(i.dataset.contextoNo ?? ''));
    for (const item of itens) {
      const quando = JSON.parse(item.dataset.quando ?? '{}') as Condicao;
      const estado = ESTADOS[String(avaliar(quando, atual.respostas)) as keyof typeof ESTADOS];
      item.hidden = !valem.includes(item);
      item.dataset.estado = estado;
      for (const selo of item.querySelectorAll<HTMLElement>('[data-selo-contexto]')) selo.hidden = selo.dataset.seloContexto !== estado;
      if (estado === 'dispensado' && !item.hidden) dispensados.add(item.dataset.contextoNo ?? '');
    }
    // The server order is kept in both lists.
    listaAplicaveis?.append(...itens.filter((i) => i.dataset.estado === 'dispensado'));
    listaTodas?.append(...itens.filter((i) => i.dataset.estado !== 'dispensado'));
    if (aplicaveis) aplicaveis.hidden = !dispensados.size;
    if (todas) todas.hidden = dispensados.size === valem.length;
    if (resumo && form) {
      const respondeu = Object.keys(atual.respostas).length > 0;
      const n = dispensados.size;
      resumo.textContent = t(!respondeu ? 'flow.contexto.convite' : n === 1 ? 'flow.contexto.resumo.um' : 'flow.contexto.resumo', { n, total: valem.length });
    }
  };
  const mostrar = (): void => {
    camposDosEixos?.mostrar(selecao);
    mostrarContexto();
    const porRaia = contarPorRaia(dispensados, grafo);
    etapas = new Map(
      raias.flatMap((id) => {
        const c = com?.contagem.get(id);
        const n = porRaia.get(id) ?? 0;
        const fora = com?.raiasFora.has(id) ?? false;
        return c || n || fora ? [[id, { mais: c?.mais ?? 0, menos: c?.menos ?? 0, mudam: c?.mudam ?? 0, dispensaveis: n, fora }] as const] : [];
      }),
    );
    mostrarEscolhas();
    mostrarMudancas();
    marcar();
  };
  const avisar = (ignoradas: number): void => {
    if (!aviso) return;
    aviso.hidden = ignoradas === 0;
    aviso.textContent = ignoradas ? t(ignoradas === 1 ? 'flow.contexto.aviso.um' : 'flow.contexto.aviso', { n: ignoradas }) : '';
  };
  /** Takes the new variants in. The lens and the list of the role follow only when they really changed. */
  const adotar = (nova: Required<Selecao>): void => {
    const texto = escreverVariantes(nova, eixos, raias);
    const mudou = texto !== textoDaSelecao;
    selecao = nova;
    textoDaSelecao = texto;
    if (mudou) recalcular();
    mostrar();
    if (mudou && montado) opcoes.aoMudarFluxo?.();
  };
  const texto = (): Escolhas => ({ var: textoDaSelecao, ctx: escreverConfiguracao({ ...atual.guardadas, ...atual.respostas }) });
  const aplicar = (): void => {
    const endereco = opcoes.ler();
    atual = lerConfiguracao(endereco.ctx, perguntas);
    const lidas = lerVariantes(endereco.var, eixos, raias);
    const ignoradas = atual.ignoradas + lidas.ignoradas;
    avisar(ignoradas);
    if (ignoradas) opcoes.gravar({ var: escreverVariantes(lidas.selecao, eixos, raias), ctx: texto().ctx }, 'replace');
    adotar(lidas.selecao);
    montado = true;
  };
  const escolher = (nova: { respostas?: Record<string, string>; selecao?: Required<Selecao> }): void => {
    atual = { ...atual, respostas: nova.respostas ?? atual.respostas, ignoradas: 0 };
    const variantes = nova.selecao ?? selecao;
    // The address first: the lens and the list of the role read it.
    opcoes.gravar({ var: escreverVariantes(variantes, eixos, raias), ctx: texto().ctx }, 'push');
    avisar(0);
    adotar(variantes);
  };

  const aoMudar = (ev: Event): void => {
    if (form?.contains(ev.target as Node)) escolher({ respostas: Object.fromEntries(campos.filter((c) => c.value).map((c) => [c.name, c.value])) });
    else if (camposDosEixos && (formDosEixos?.contains(ev.target as Node) || daEtapa?.contains(ev.target as Node)))
      escolher({ selecao: camposDosEixos.ler(selecao) });
  };
  const aoClicar = (ev: Event): void => {
    const botao = (ev.target as Element).closest<HTMLElement>('button');
    const { contextoTirar, varianteTirar, varianteEixo, varianteRaia, contextoVer } = botao?.dataset ?? {};
    if (contextoTirar) {
      const { [contextoTirar]: _fora, ...resto } = atual.respostas;
      escolher({ respostas: resto });
      campos.find((c) => c.name === contextoTirar)?.focus(); // the chip is gone: its question takes the focus
    } else if (varianteTirar && varianteEixo && camposDosEixos) {
      escolher({ selecao: camposDosEixos.sem(selecao, { eixo: varianteEixo, opcao: varianteTirar, raia: varianteRaia }) });
      camposDosEixos.focar(varianteEixo);
    } else if (botao && botao === limpar) {
      escolher({ respostas: {}, selecao: SELECAO_VAZIA });
      secao.querySelector<HTMLElement>('form :is(select, input)')?.focus();
    } else if (contextoVer) opcoes.verNoFluxo(contextoVer);
  };

  // The stage is redrawn on every view change; only added nodes matter, so the marks never trigger this again.
  const observador = new MutationObserver(marcar);
  observador.observe(palco, { childList: true, subtree: true });
  for (const e of [form, formDosEixos, um('contexto-titulo')]) if (e) e.hidden = false;
  if (todas) todas.open = false; // open only without JavaScript, when it is the whole content
  for (const b of secao.querySelectorAll<HTMLElement>('[data-contexto-ver]')) b.hidden = false;
  secao.addEventListener('click', aoClicar);
  secao.addEventListener('change', aoMudar);
  return {
    aplicar,
    verEtapa(raia) {
      camposDosEixos?.abrirEtapa(raia, selecao);
      if (raia === etapa) return;
      etapa = raia;
      mostrarMudancas();
    },
    ajustar: (f, soQueFica) => (dados ? fluxoAjustado(f, opcoes.doGuia, dados, com, soQueFica) : f),
    mudancasDoPasso(id) {
      const l = leitura();
      const blocos = l && mudancasDoPasso(l, id);
      return blocos && { sai: com?.resultado.saem.has(id) ?? false, blocos };
    },
    destruir() {
      observador.disconnect();
      secao.removeEventListener('change', aoMudar);
      secao.removeEventListener('click', aoClicar);
      dispensados = new Set();
      com = undefined;
      etapas = new Map();
      passos = new Map();
      marcar();
    },
  };
}
