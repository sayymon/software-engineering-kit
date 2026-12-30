// SPDX-License-Identifier: MIT
// Role lens on the diagram (spec experiencia-por-papel, Requirements 3 and 14). Applied after each draw without redrawing Mermaid:
// a badge with the letter inside the node, the others greyed and dashed, a legend and a status line. Rules live in lib/flows/papel.
import { contagemPorRaia, marcasDosPapeis, passosDosPapeis, type Marca } from '@lib/flows/papel';
import { foraDoCaminho } from '@lib/flows/caminho';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import { criarAtalho } from './info';
import type { FluxoJson } from './loader';

type Traduzir = (chave: string, vars?: Record<string, string | number>) => string;

const SVG = 'http://www.w3.org/2000/svg';
const MARCAS = ['R', 'A', 'C', 'I'] as const;
/** One colour per selected role, in the order of the selection (they repeat after the sixth). The letter never depends on it. */
export const CORES = ['#ffb000', '#648fff', '#ff5fa8', '#fe6100', '#9b7bff', '#00a88f'];
/** Badges drawn on a node; the rest becomes `+n`, still named in the tooltip and to screen readers. */
const MAXIMO_NO_NO = 3;

export interface PapelNaLente {
  id: string;
  nome: string;
  marcas: Map<string, Marca>;
}

interface Selo {
  papel: string;
  nome: string;
  letra: Exclude<Marca, 'fora'>;
  cor: string;
}

function seloNoDiagrama(doc: Document, no: SVGGraphicsElement, caixa: DOMRect, selos: Selo[], dica: string): void {
  const visiveis = selos.slice(0, MAXIMO_NO_NO);
  const resto = selos.length - visiveis.length;
  const itens = [...visiveis, ...(resto ? [undefined] : [])];
  const g = doc.createElementNS(SVG, 'g');
  g.setAttribute('class', 'flow-selos');
  g.setAttribute('aria-hidden', 'true');
  const titulo = doc.createElementNS(SVG, 'title');
  titulo.textContent = dica;
  g.append(titulo);
  itens.forEach((selo, i) => {
    const x = caixa.x + caixa.width - (itens.length - 1 - i) * 20;
    const um = doc.createElementNS(SVG, 'g');
    um.setAttribute('class', 'flow-selo');
    const circulo = doc.createElementNS(SVG, 'circle');
    circulo.setAttribute('cx', String(x));
    circulo.setAttribute('cy', String(caixa.y));
    circulo.setAttribute('r', '11');
    const texto = doc.createElementNS(SVG, 'text');
    texto.setAttribute('x', String(x));
    texto.setAttribute('y', String(caixa.y + 4));
    texto.setAttribute('text-anchor', 'middle');
    if (selo) {
      um.setAttribute('data-selo', selo.letra);
      um.setAttribute('data-papel', selo.papel);
      um.style.setProperty('--papel-cor', selo.cor);
      texto.textContent = selo.letra;
    } else texto.textContent = `+${resto}`;
    um.append(circulo, texto);
    g.append(um);
  });
  no.append(g);
}

/** The same badges after a line of the text perspective, with the role names for screen readers. */
function seloNoTexto(doc: Document, alvo: Element, selos: Selo[], dica: string): void {
  const grupo = doc.createElement('span');
  grupo.className = 'flow-selos-texto';
  grupo.title = dica;
  for (const selo of selos) {
    const um = doc.createElement('span');
    um.className = 'flow-lente__marca';
    um.dataset.selo = selo.letra;
    um.dataset.papel = selo.papel;
    um.style.setProperty('--papel-cor', selo.cor);
    um.setAttribute('aria-hidden', 'true');
    um.textContent = selo.letra;
    grupo.append(um);
  }
  const lido = doc.createElement('span');
  lido.className = 'sr-only';
  lido.textContent = dica;
  grupo.append(lido);
  alvo.after(grupo);
}

/**
 * Marks (or clears, with no roles) every node of the stage: the Mermaid drawing or the lines of the text perspective. `fora` holds what
 * the minimum path leaves out: greyed whatever the role.
 */
export function marcarPalco(palco: HTMLElement, t: Traduzir, papeis: readonly PapelNaLente[], fora?: ReadonlySet<string>): void {
  const doc = palco.ownerDocument;
  for (const velho of palco.querySelectorAll('.flow-selos, .flow-selos-texto')) velho.remove();
  const nos = [...palco.querySelectorAll<SVGGraphicsElement>('[data-id]')];
  // Every box is read before the first write: reading one after drawing a badge makes the browser lay out the whole drawing again,
  // once per node (seconds on the full view with subtasks).
  const caixas = new Map(nos.flatMap((no) => (papeis.length && no.namespaceURI === SVG && no.getBBox ? [[no, no.getBBox()] as const] : [])));
  for (const no of nos) {
    no.removeAttribute('data-papel-letra');
    no.removeAttribute('data-papel-fora');
    const rotulo = no.getAttribute('data-rotulo');
    if (rotulo !== null) no.setAttribute('aria-label', rotulo);
    const id = no.getAttribute('data-id') ?? '';
    if (fora?.has(id)) {
      no.setAttribute('data-papel-fora', '');
      const nome = rotulo ?? no.getAttribute('aria-label');
      if (nome && no.namespaceURI === SVG) {
        no.setAttribute('data-rotulo', nome);
        no.setAttribute('aria-label', `${nome}, ${t('flow.min.fora')}`);
      }
      continue;
    }
    if (!papeis.some((p) => p.marcas.has(id))) continue; // start, end or not part of the flow data
    const selos: Selo[] = papeis.flatMap((p, i) => {
      const letra = p.marcas.get(id);
      return letra && letra !== 'fora' ? [{ papel: p.id, nome: p.nome, letra, cor: CORES[i % CORES.length]! }] : [];
    });
    if (selos.length === 0) {
      no.setAttribute('data-papel-fora', '');
      continue;
    }
    no.setAttribute('data-papel-letra', MARCAS.find((m) => selos.some((s) => s.letra === m))!);
    const dica = selos.map((s) => `${s.nome} ${t(`flow.lente.${s.letra}`)}`).join('; ');
    if (no.namespaceURI !== SVG) {
      seloNoTexto(doc, no, selos, dica);
      continue;
    }
    const caixa = caixas.get(no);
    if (caixa) seloNoDiagrama(doc, no, caixa, selos, dica);
    const atual = rotulo ?? no.getAttribute('aria-label') ?? '';
    no.setAttribute('data-rotulo', atual);
    no.setAttribute('aria-label', `${atual}, ${dica}`);
  }
}

/** Number of steps of the selection on each lane tab. An empty map clears them. */
export function marcarAbas(raiz: ParentNode, t: Traduzir, contagem: ReadonlyMap<string, number>): void {
  for (const aba of raiz.querySelectorAll<HTMLElement>('[role="tab"][data-view^="raia:"]')) {
    aba.querySelector('.flow-tab__conta')?.remove();
    const n = contagem.get(aba.dataset.view!.slice('raia:'.length));
    if (!n) continue;
    const doc = aba.ownerDocument;
    const conta = doc.createElement('span');
    conta.className = 'flow-tab__conta';
    const numero = doc.createElement('span');
    numero.setAttribute('aria-hidden', 'true');
    numero.textContent = String(n);
    const lido = doc.createElement('span');
    lido.className = 'sr-only';
    lido.textContent = ` (${n === 1 ? t('flow.lente.contagem.um') : t('flow.lente.contagem', { n })})`;
    conta.title = lido.textContent.trim().slice(1, -1);
    conta.append(numero, lido);
    aba.append(conta);
  }
}

/** Marks one mention of a chosen role with its colour and, for screen readers, in words. */
export function marcarMencao(alvo: HTMLElement, t: Traduzir, cor: string): void {
  const doc = alvo.ownerDocument;
  alvo.dataset.papelEscolhido = '';
  alvo.style.setProperty('--papel-cor', cor);
  const lido = doc.createElement('span');
  lido.className = 'sr-only';
  lido.dataset.lido = '';
  lido.textContent = ` (${t('flow.lente.escolhido')})`;
  alvo.append(lido);
}

/** Marks the chosen roles in the lane summaries ("Faz", "Aprova", "Consulta"). An empty selection clears them. */
export function marcarResumos(raiz: ParentNode, t: Traduzir, papeis: readonly string[]): void {
  for (const m of raiz.querySelectorAll<HTMLElement>('[data-papel-resumo]')) {
    delete m.dataset.papelEscolhido;
    m.style.removeProperty('--papel-cor');
    m.querySelector('[data-lido]')?.remove();
    const i = papeis.indexOf(m.dataset.papelResumo ?? '');
    if (i >= 0) marcarMencao(m, t, CORES[i % CORES.length]!);
  }
}

type Outras = Record<string, Array<{ nome: string; url: string; n: number }>>;

function lerOutras(raiz: HTMLElement): Outras {
  try {
    return JSON.parse(raiz.dataset.flowOutras ?? '{}') as Outras;
  } catch {
    return {};
  }
}

/** The flow data without what the minimum path leaves out, so marks, counts and the list only see the path. */
export const soDoCaminho = (fluxo: FluxoJson, fora: ReadonlySet<string>): FluxoJson => ({
  ...fluxo,
  nos: fluxo.nos.filter((n) => !fora.has(n.id)).map((n) => ({ ...n, subtarefas: n.subtarefas.filter((s) => !fora.has(s.id)) })),
});

export interface Lente {
  /** Applies the selection and the minimum path to the current drawing. With neither, removes every mark. */
  aplicar(papeis: readonly string[], min?: boolean): Promise<void>;
  destruir(): void;
}

export function montarLente(opcoes: {
  raiz: HTMLElement;
  palco: HTMLElement;
  grafo: ModeloDeGrafo;
  t: Traduzir;
  carregar(): Promise<FluxoJson>;
  verTudo(): void;
  alternarMin(): void;
}): Lente {
  const { raiz, palco, grafo, t, carregar, verTudo, alternarMin } = opcoes;
  const doc = raiz.ownerDocument;
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, classe: string, texto = ''): HTMLElementTagNameMap[K] => {
    const e = doc.createElement(tag);
    e.className = classe;
    e.textContent = texto;
    return e;
  };
  const barra = el('div', 'flow-lente');
  barra.hidden = true;
  const status = el('p', 'flow-lente__status');
  status.setAttribute('role', 'status');
  const escolher = criarAtalho(doc, 'papeis', t('flow.lente.escolher'));
  const quantos = el('span', 'flow-atalho__conta');
  quantos.setAttribute('aria-hidden', 'true'); // the status line says the roles
  quantos.hidden = true;
  escolher.append(quantos);
  escolher.dataset.prefsAbrir = '';
  const limpar = el('button', 'flow-lente__botao', t('flow.lente.verTudo'));
  limpar.type = 'button';
  limpar.addEventListener('click', verTudo);
  const legenda = el('ul', 'flow-lente__legenda');
  for (const m of [...MARCAS, 'fora'] as const) {
    const item = el('li', '');
    const texto = el('span', '', t(`flow.lente.${m}`));
    texto.dataset.marca = m;
    item.append(el('span', `flow-lente__marca flow-lente__marca--${m}`, m === 'fora' ? '' : m), ' ', texto);
    legenda.append(item);
  }
  const cores = el('ul', 'flow-lente__legenda flow-lente__cores');
  const outras = el('div', 'flow-lente__outras');
  const nota = el('p', 'flow-lente__nota');
  // Only in a demand whose outcome was reviewed (`desfecho_principal` in the guide).
  const temMin = raiz.dataset.flowMin !== undefined;
  const botaoMin = el('button', 'flow-lente__botao flow-lente__min', t('flow.min.botao'));
  botaoMin.type = 'button';
  botaoMin.hidden = !temMin;
  botaoMin.setAttribute('aria-pressed', 'false');
  botaoMin.addEventListener('click', alternarMin);
  const demandasDe = lerOutras(raiz);
  // Both are there before any role is chosen (Requirement 1): the roles float on the right, the minimum path follows the tabs.
  const atalhos = raiz.querySelector('[data-flow-atalhos]');
  const acoes = raiz.querySelector('[data-flow-acoes]');
  barra.append(status, limpar, nota, outras, cores, legenda);
  if (atalhos) atalhos.append(escolher);
  else status.after(escolher);
  if (acoes) acoes.prepend(botaoMin);
  else status.after(botaoMin);
  // Below the drawing and above the diagram legend (owner request, 2026-12-07).
  palco.after(barra);
  let vez = 0;

  return {
    async aplicar(papeis, pedido = false) {
      const min = pedido && temMin;
      const minha = ++vez;
      botaoMin.setAttribute('aria-pressed', String(min));
      quantos.hidden = papeis.length === 0;
      quantos.textContent = String(papeis.length);
      if (papeis.length === 0 && !min) {
        barra.hidden = true;
        marcarPalco(palco, t, []);
        marcarAbas(raiz, t, new Map());
        marcarResumos(raiz, t, []);
        return;
      }
      let fluxo: FluxoJson;
      try {
        fluxo = await carregar();
      } catch {
        return; // without the flow data the diagram stays as it is
      }
      if (minha !== vez) return;
      const escolhidos = new Set(papeis);
      const caminho = min ? fluxo.caminhoMinimo : undefined;
      const noFluxo = new Set(fluxo.nos.map((n) => n.id)); // the variants may have taken steps out
      const fora = caminho && foraDoCaminho(grafo, caminho);
      if (fora) fluxo = soDoCaminho(fluxo, fora);
      // A role without a part in this demand is not in its data: the preferences box lists every role by name.
      const nomeDe = (id: string): string =>
        fluxo.papeis.find((p) => p.id === id)?.nome ??
        [...doc.querySelectorAll<HTMLInputElement>('[data-prefs] input')].find((i) => i.value === id)?.parentElement?.textContent?.trim() ??
        id;
      const naLente = papeis.map((id) => ({ id, nome: nomeDe(id), marcas: marcasDosPapeis(fluxo, grafo, new Set([id])) }));
      marcarPalco(palco, t, naLente, fora);
      const nomes = naLente.map((p) => p.nome).join(', ');
      // With a single role the legend names it; with more, the colours above say who is who.
      for (const frase of legenda.querySelectorAll<HTMLElement>('[data-marca]')) {
        const verbo = t(`flow.lente.${frase.dataset.marca}`);
        const deQuem = naLente.length === 1 ? `${naLente[0]!.nome} ${verbo}` : verbo;
        const ehFora = frase.dataset.marca === 'fora';
        frase.textContent = !ehFora || !caminho ? deQuem : naLente.length ? `${deQuem}, ${t('flow.min.fora')}` : t('flow.min.fora');
        // Without a role there are no letters on the drawing, so the legend only explains the greyed nodes.
        frase.parentElement!.hidden = !ehFora && naLente.length === 0;
      }
      // With two or more roles the legend also says which colour is whose.
      cores.replaceChildren(
        ...(naLente.length > 1
          ? naLente.map((p, i) => {
              const item = el('li', '');
              const bola = el('span', 'flow-lente__marca');
              bola.style.setProperty('--papel-cor', CORES[i % CORES.length]!);
              item.append(bola, ` ${p.nome}`);
              return item;
            })
          : []),
      );
      const lista = passosDosPapeis(fluxo, grafo, escolhidos);
      const passos = lista.length;
      marcarAbas(raiz, t, contagemPorRaia(lista));
      marcarResumos(raiz, t, papeis);
      // Nobody of the selection has a step here: say where each one does.
      outras.replaceChildren(
        ...(passos ? [] : naLente).flatMap((p) => {
          const demandas = demandasDe[p.id] ?? [];
          if (!demandas.length) return [];
          const linha = el('p', '', `${t('flow.lente.outras', { nome: p.nome })} `);
          demandas.forEach((d, i) => {
            const a = el('a', '', `${d.nome} (${d.n})`);
            a.href = d.url;
            linha.append(...(i ? [', '] : []), a);
          });
          return [linha];
        }),
      );
      const chave = `${caminho ? 'flow.min' : 'flow.lente'}.${passos ? (caminho ? 'papel' : 'status') : 'semPassos'}`;
      const total = grafo.nos.filter((n) => n.tipo === 'tarefa' && noFluxo.has(n.id)).length;
      const texto = naLente.length ? t(chave, { nomes, n: passos }) : t('flow.min.status', { n: caminho?.tarefas ?? 0, total });
      nota.hidden = !caminho;
      nota.textContent = caminho ? t('flow.min.nota', { desfecho: grafo.nos.find((n) => n.id === caminho.desfecho)?.rotulo ?? '' }) : '';
      if (caminho?.observacao) {
        const aviso = el('span', '', ` ${caminho.observacao}`);
        aviso.lang = 'pt-BR'; // guide text, without a translation
        nota.append(aviso);
      }
      if (status.textContent !== texto) status.textContent = texto;
      barra.hidden = false;
    },
    destruir() {
      vez++;
      marcarAbas(raiz, t, new Map());
      marcarResumos(raiz, t, []);
      escolher.remove();
      botaoMin.remove();
      barra.remove();
    },
  };
}
