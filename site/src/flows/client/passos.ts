// SPDX-License-Identifier: MIT
// "Meus passos" view (spec experiencia-por-papel, Requirement 3): the tasks and decisions of the selected roles, in order, grouped by
// lane. It takes the place of the stage. Order and content come from lib/flows/papel.
import type { Passo } from '@lib/flows/papel';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { FluxoJson } from './loader';

type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

export interface AcoesDosPassos {
  /** With the minimum path on: tasks that are one of the equivalent options. Absent without it. */
  alternativas?: readonly string[];
  abrir(id: string, origem: HTMLElement): void;
  verNoDiagrama(id: string): void;
}

export function htmlDosPassos(
  doc: Document,
  t: Traduzir,
  grafo: ModeloDeGrafo,
  fluxo: FluxoJson,
  passos: readonly Passo[],
  papeis: readonly { id: string; nome: string; cor: string }[],
  acoes: AcoesDosPassos,
): HTMLElement {
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texto = ''): HTMLElementTagNameMap[K] => {
    const e = doc.createElement(tag);
    if (classe) e.className = classe;
    if (texto) e.textContent = texto;
    return e;
  };
  const botao = (texto: string, nome: string, ao: (b: HTMLButtonElement) => void): HTMLButtonElement => {
    const b = el('button', 'flow-lente__botao', texto);
    b.type = 'button';
    b.setAttribute('aria-label', `${texto}: ${nome}`);
    b.addEventListener('click', () => ao(b));
    return b;
  };
  const raiz = el('div', 'flow-passos');
  const titulo = el('h3', 'flow-passos__titulo', t('flow.passos.titulo'));
  titulo.tabIndex = -1;
  raiz.append(titulo);
  if (passos.length === 0) {
    raiz.append(el('p', 'muted', t(acoes.alternativas ? 'flow.min.vazio' : 'flow.passos.vazio')));
    // The role page lists the demands where the role does have steps; its address comes from the preferences box.
    for (const p of papeis) {
      const href = [...doc.querySelectorAll<HTMLInputElement>('[data-prefs] input')].find((i) => i.value === p.id)?.dataset.href;
      if (!href) continue;
      const a = el('a', '', t('flow.passos.outras', { nome: p.nome }));
      a.href = href;
      raiz.append(el('p'));
      raiz.lastElementChild!.append(a);
    }
    return raiz;
  }
  const nomes = (ids: readonly { id: string }[]): string => ids.map((d) => fluxo.dados[d.id]?.nome ?? d.id).join(', ');
  let raia = '';
  let lista: HTMLOListElement | undefined;
  let numero = 0;
  for (const passo of passos) {
    if (passo.raia !== raia || !lista) {
      raia = passo.raia;
      raiz.append(el('h4', 'flow-passos__raia', grafo.raias.find((r) => r.id === raia)?.nome ?? raia));
      lista = el('ol');
      lista.start = numero + 1;
      raiz.append(lista);
    }
    numero++;
    const li = el('li', 'flow-passos__item');
    li.dataset.passo = passo.id;
    const cabeca = el('p', 'flow-passos__cabeca');
    cabeca.append(el('strong', '', passo.rotulo));
    // Colour per role, the same of the diagram; the words next to it never depend on the colour.
    for (const p of papeis.filter((p) => passo.papeis.includes(p.id))) {
      const bola = el('span', 'flow-lente__marca');
      bola.style.setProperty('--papel-cor', p.cor);
      bola.title = p.nome;
      bola.setAttribute('aria-hidden', 'true');
      cabeca.append(bola);
    }
    // One phrase per role, with its name ("Dev faz · QA aprova"). On a decision, only who decides.
    const frases = papeis
      .filter((p) => (passo.decide ? p.id === passo.decide : passo.letras[p.id]))
      .map((p) => `${p.nome} ${t(passo.decide ? 'flow.passos.decide' : `flow.lente.${passo.letras[p.id]}`)}`);
    cabeca.append(el('span', 'muted', frases.join(' · ')));
    if (acoes.alternativas?.includes(passo.id)) cabeca.append(el('span', 'flow-passos__opcao', t('flow.min.opcao')));
    li.append(cabeca);
    if (passo.entradas.length) li.append(el('p', 'flow-passos__dado', `${t('flow.mapa.recebe')}: ${nomes(passo.entradas)}`));
    if (passo.saidas.length) li.append(el('p', 'flow-passos__dado', `${t('flow.mapa.entrega')}: ${nomes(passo.saidas)}`));
    if (passo.subtarefas.length) {
      const ul = el('ul', 'flow-passos__subtarefas');
      for (const s of passo.subtarefas) {
        const item = el('li', '', s.rotulo);
        if (s.quando) item.append(' ', el('span', 'muted', `(${s.quando})`));
        ul.append(item);
      }
      li.append(ul);
    }
    const botoes = el('p', 'flow-passos__acoes');
    botoes.append(
      botao(t('flow.passos.abrir'), passo.rotulo, (b) => acoes.abrir(passo.id, b)),
      botao(t('flow.passos.ver'), passo.rotulo, () => acoes.verNoDiagrama(passo.id)),
    );
    li.append(botoes);
    lista.append(li);
  }
  return raiz;
}
