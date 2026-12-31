// SPDX-License-Identifier: MIT
// "What changed" (spec variantes-e-fluxos-3d): the list in the menu of the demand and the block of a step in its panel. Both say which
// variant caused each change and why. Every text reaches the page through textContent.
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { Conflito, ContagemDaEtapa, Item, Resultado } from '@lib/flows/variantes';
import type { DadosDeVariantes, FluxoComVariantes } from './fluxo-com-variantes';
import { el } from './modal-dom';

type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

export interface Leitura {
  doc: Document;
  t: Traduzir;
  grafo: ModeloDeGrafo;
  dados: DadosDeVariantes;
  com: FluxoComVariantes;
}

const juntarNomes = (doc: Document, nomes: readonly string[]): string => {
  try {
    return new Intl.ListFormat(doc.documentElement.lang || 'pt-BR').format([...new Set(nomes)]);
  } catch {
    return [...new Set(nomes)].join(', ');
  }
};

/** Names of `eixo:opcao` ids, in the language of the page. */
export function nomesDasOpcoes({ doc, dados }: Pick<Leitura, 'doc' | 'dados'>, origens: readonly string[]): string {
  const nome = (origem: string): string => {
    const [eixo, opcao] = origem.split(':');
    return dados.eixos.find((e) => e.id === eixo)?.opcoes.find((o) => o.id === opcao)?.nome ?? origem;
  };
  return juntarNomes(doc, origens.map(nome));
}

const rotuloDe = (l: Leitura, id: string): string => l.grafo.nos.find((n) => n.id === id)?.rotulo ?? id;
/** Guide text: always in Portuguese. */
const doGuia = <T extends HTMLElement>(l: Leitura, e: T): T => {
  if (l.doc.documentElement.lang !== 'pt-BR') e.lang = 'pt-BR';
  return e;
};
const textoDoItem = (l: Leitura, i: Item): string => `${l.t(`flow.variantes.item.${i.item}`)}: ${i.texto}`;
const respostaDe = (l: Leitura, gate: string, para: string): string =>
  l.grafo.transicoes?.find((t) => t.origem === gate && t.destino === para)?.rotulo || rotuloDe(l, para);

export function textoDoConflito(l: Leitura, c: Conflito): string {
  const [primeira = '', ...resto] = c.opcoes;
  // Without a rule the team decides, whatever the kind of meeting.
  const chave = c.regra === undefined ? 'corte' : c.tipo === 'corte' ? 'corte.regra' : c.tipo;
  return l.t(`flow.conflito.${chave}`, {
    opcoes: nomesDasOpcoes(l, c.opcoes),
    primeira: nomesDasOpcoes(l, [primeira]),
    resto: nomesDasOpcoes(l, resto),
  });
}

/** The meeting in words. When a rule of the guide settles a cut, its text follows. */
function linhaDoConflito(l: Leitura, c: Conflito): HTMLElement {
  const p = el(l.doc, 'p', 'mudancas__conflito', textoDoConflito(l, c));
  p.dataset.conflito = c.tipo;
  const regra = c.tipo === 'corte' ? l.dados.regras.find((r) => r.id === c.regra) : undefined;
  if (regra) p.append(' ', doGuia(l, el(l.doc, 'span', undefined, `${regra.texto}.`)));
  return p;
}

const encontros = (l: Leitura, id: string): HTMLElement[] => l.com.resultado.conflitos.filter((c) => c.passo === id).map((c) => linhaDoConflito(l, c));

function porque(l: Leitura, origens: readonly string[], motivo?: string): HTMLElement {
  const p = el(l.doc, 'p', 'mudancas__porque muted');
  p.append(el(l.doc, 'strong', undefined, nomesDasOpcoes(l, origens)));
  if (motivo) p.append(': ', doGuia(l, el(l.doc, 'span', undefined, motivo)));
  return p;
}

const verNoFluxo = (l: Leitura, id: string): HTMLElement => {
  const b = doGuia(l, el(l.doc, 'button', 'mudancas__passo', rotuloDe(l, id)));
  b.type = 'button';
  b.dataset.contextoVer = id;
  return b;
};

/** Steps that left for the same reason go together: "3 steps leave", their names and one reason. */
function queSairam(l: Leitura, ids: readonly string[]): HTMLElement[] {
  const grupos = new Map<string, { ids: string[]; origens: string[]; motivo?: string }>();
  for (const id of ids) {
    const razao = l.com.resultado.razoes.get(id)?.[0];
    const origens = razao?.origens ?? l.com.resultado.saem.get(id) ?? [];
    const chave = `${origens.join()}|${razao?.motivo ?? ''}`;
    const grupo = grupos.get(chave) ?? { ids: [], origens, motivo: razao?.motivo };
    grupo.ids.push(id);
    grupos.set(chave, grupo);
  }
  return [...grupos.values()].map((g) => {
    const li = el(l.doc, 'li');
    li.dataset.mudanca = 'sai';
    const nomes = el(l.doc, 'ul');
    nomes.append(
      ...g.ids.map((id) => {
        const item = el(l.doc, 'li');
        item.append(verNoFluxo(l, id), ...encontros(l, id));
        return item;
      }),
    );
    li.append(
      el(l.doc, 'strong', undefined, l.t(g.ids.length === 1 ? 'flow.variantes.saem.um' : 'flow.variantes.saem', { n: g.ids.length })),
      nomes,
      porque(l, g.origens, g.motivo),
    );
    return li;
  });
}

function doPasso(l: Leitura, id: string): HTMLElement[] {
  const r = l.com.resultado;
  const linhas: HTMLElement[] = [];
  const resposta = r.respostas.get(id);
  if (resposta) {
    const p = el(l.doc, 'p', undefined, `${l.t('flow.variantes.resposta')}: `);
    p.append(doGuia(l, el(l.doc, 'span', undefined, respostaDe(l, id, resposta.segue_por))));
    linhas.push(p, porque(l, resposta.origens, resposta.motivo));
  }
  for (const item of [...(r.complementos.get(id) ?? []), ...(r.mudancas.get(id) ?? [])])
    linhas.push(doGuia(l, el(l.doc, 'p', undefined, textoDoItem(l, item))), porque(l, item.origens, item.motivo));
  linhas.push(...encontros(l, id));
  return linhas;
}

function daEtapa(l: Leitura, raia: string): HTMLElement | undefined {
  const r = l.com.resultado;
  const passos = l.grafo.nos.filter((n) => n.raia === raia).map((n) => n.id);
  const itens = queSairam(
    l,
    passos.filter((id) => r.saem.has(id)),
  );
  for (const id of passos.filter((p) => !r.saem.has(p))) {
    const linhas = doPasso(l, id);
    if (!linhas.length) continue;
    const li = el(l.doc, 'li');
    li.dataset.mudanca = id;
    li.append(verNoFluxo(l, id), ...linhas);
    itens.push(li);
  }
  if (!itens.length) return undefined;
  const ul = el(l.doc, 'ul', 'mudancas');
  ul.append(...itens);
  return ul;
}

const resumoDaEtapa = (l: Leitura, raia: string, c: ContagemDaEtapa | undefined): string =>
  l.com.raiasFora.has(raia) ? l.t('flow.variantes.fora') : [c?.mais && `+${c.mais}`, c?.menos && `−${c.menos}`].filter(Boolean).join(' ') || '•';

/** The open lane alone, or every changed lane folded, in the order of the flow. */
export function listaDoQueMudou(l: Leitura, etapa: string | undefined): Node[] {
  const h3 = el(
    l.doc,
    'h3',
    undefined,
    etapa ? l.t('flow.variantes.mudou.etapa', { nome: l.grafo.raias.find((r) => r.id === etapa)?.nome ?? etapa }) : l.t('flow.variantes.mudou'),
  );
  if (etapa) return [h3, daEtapa(l, etapa) ?? el(l.doc, 'p', 'muted', l.t('flow.variantes.nada'))];
  const etapas = l.grafo.raias.flatMap((r) => {
    const lista = daEtapa(l, r.id);
    if (!lista) return [];
    const d = el(l.doc, 'details');
    d.dataset.mudancasEtapa = r.id;
    const s = el(l.doc, 'summary');
    s.append(doGuia(l, el(l.doc, 'span', undefined, r.nome)), ' ', el(l.doc, 'span', 'mudancas__conta', resumoDaEtapa(l, r.id, l.com.contagem.get(r.id))));
    d.append(s, lista);
    return [d];
  });
  return [h3, ...etapas];
}

/** Block of a step in its panel, one group per variant. Undefined when the variants do not touch the step. */
export function mudancasDoPasso(l: Leitura, id: string): HTMLElement[] | undefined {
  const r: Resultado = l.com.resultado;
  const origens = r.saem.get(id);
  if (origens) {
    const razoes = r.razoes.get(id) ?? [];
    return [
      el(l.doc, 'p', 'mudancas__conflito', l.t('flow.variantes.fora.por', { opcoes: nomesDasOpcoes(l, origens) })),
      ...razoes.map((z) => porque(l, z.origens, z.motivo)),
      ...encontros(l, id),
    ];
  }
  const grupos = new Map<string, HTMLElement[]>();
  const somar = (de: readonly string[], texto: string, motivo: string, fontes: readonly string[]): void => {
    const li = el(l.doc, 'li');
    li.append(doGuia(l, el(l.doc, 'strong', undefined, texto)), ' ', doGuia(l, el(l.doc, 'span', 'muted', motivo)));
    const links = fontes.flatMap((f) => l.dados.fontes[f] ?? []);
    if (links.length) {
      const linha = el(l.doc, 'span', 'mudancas__fontes muted', `${l.t('flow.variantes.fontes')}: `);
      links.forEach((f, i) => {
        const a = el(l.doc, 'a', undefined, f.nome);
        a.href = '/';
        a.pathname = f.url; // a source is always a page of this site: the path cannot change the scheme nor the host
        linha.append(...(i ? [', '] : []), a);
      });
      li.append(linha);
    }
    const chave = nomesDasOpcoes(l, de);
    grupos.set(chave, [...(grupos.get(chave) ?? []), li]);
  };
  const resposta = r.respostas.get(id);
  if (resposta) somar(resposta.origens, `${l.t('flow.variantes.resposta')}: ${respostaDe(l, id, resposta.segue_por)}.`, resposta.motivo, []);
  for (const i of [...(r.complementos.get(id) ?? []), ...(r.mudancas.get(id) ?? [])]) somar(i.origens, `${textoDoItem(l, i)}.`, i.motivo, i.fontes);
  const blocos: HTMLElement[] = [...grupos].flatMap(([nome, itens]) => {
    const h = el(l.doc, 'h4', undefined, nome);
    const ul = el(l.doc, 'ul');
    ul.append(...itens);
    return [h, ul];
  });
  blocos.push(...encontros(l, id));
  return blocos.length ? blocos : undefined;
}
