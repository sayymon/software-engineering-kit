// SPDX-License-Identifier: MIT
// Panel of SEK AI Bot, the guided conversation. The logic is in lib/common/guia; this module draws it and writes the words (i18n).
import { ASSUNTOS, type AssuntoDaCategoria, type ItemDoGuia } from '@lib/common/guia/busca';
import { type Estado, type Parte, responder } from '@lib/common/guia/conversa';
import type { Intencao } from '@lib/common/guia/entender';
import { BOTOES, paginaDe, relacionados, TODOS_OS_BOTOES } from '@lib/common/guia/pagina';
import { menosMovimento } from '../../common/scripts/movimento';
import { el } from './dom';
import { type Entrada, guardarMemoria, lerMemoria, ligarModelo, modeloLigado } from './guia-memoria';

const REPO = 'https://github.com/sayymon/software-engineering-kit';
/** Pages of the kit about what the bot uses. */
const CONCEITOS = [
  ['empresa', 'ai/companies/hugging_face_inc'],
  ['embeddings', 'ai/features/geracao_de_embeddings'],
  ['quantizacao', 'ai/features/quantizacao_de_modelos'],
  ['inferencia', 'ai/categories/inferencia_local'],
  ['guia_pratico', 'guides/criar_assistente_local_no_site'],
] as const;
const TRANSFORMERS = 'https://huggingface.co/docs/transformers.js/index';
/** Where to read more after each answer about the technology of the bot. */
const LEIA: Record<string, ReadonlyArray<string>> = {
  'tec.transformers': ['transformers', 'empresa', 'guia_pratico'],
  'tec.webassembly': ['transformers', 'inferencia'],
  'tec.webllm': ['guia_pratico'],
  'tec.embeddings': ['embeddings', 'guia_pratico'],
  'tec.quantizacao': ['quantizacao'],
  'tec.modelo': ['embeddings', 'quantizacao', 'empresa'],
};
const FICHA_DO_MODELO = 'https://huggingface.co/intfloat/multilingual-e5-small';
/** Opening words of a message for each intent that asks for a subject. */
const PEDIDO: Partial<Record<Intencao, string>> = {
  buscar_ferramenta: 'ferramentas sobre',
  buscar_tecnica: 'técnicas sobre',
  buscar_estudo: 'o que estudar em',
};
const AREAS = [
  ['fluxos', 'flows'],
  ['jornadas', 'journeys'],
  ['catalogo', 'datacenter'],
  ['ecossistema', 'ecossistema'],
  ['busca', 'search'],
] as const;

type Entendido = { ordem: Intencao[]; folga: number };
type Chip = [string, () => void];

/** A small robot head, drawn here so no image is requested. */
function robo(doc: Document): SVGSVGElement {
  const SVG = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(SVG, 'svg');
  const atributos = {
    viewBox: '0 0 24 24',
    width: '28',
    height: '28',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.7',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  };
  for (const [k, v] of Object.entries(atributos)) svg.setAttribute(k, v);
  const path = doc.createElementNS(SVG, 'path');
  path.setAttribute(
    'd',
    'M12 7V4M11 3.5h2M6.5 7h11A2.5 2.5 0 0 1 20 9.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-7A2.5 2.5 0 0 1 6.5 7M2 12v2M22 12v2M9 11.5v1M15 11.5v1M9.5 15.5c1.5 1 3.5 1 5 0',
  );
  svg.append(path);
  return svg;
}

type Config = { base: string; locale: string };

/** Only a path of this site or https becomes a link, always encoded: no address read from the page can run script. */
const endereco = (url: string): string => (/^(\/(?!\/)|https:\/\/)/.test(url) ? encodeURI(url) : '#');

/** Every page gets only the icon; words, data and panel come on the first open. */
export function iniciarGuia(doc: Document = document): void {
  const dados = doc.getElementById('guia-config');
  if (!dados) return;
  const config = JSON.parse(dados.textContent ?? '{}') as Config;
  const raiz = `${config.base.replace(/\/$/, '')}/${config.locale}`;
  const icone = el(doc, 'button', 'guia__abrir');
  icone.type = 'button';
  icone.append(robo(doc));
  icone.setAttribute('aria-label', 'SEK AI Bot');
  icone.setAttribute('aria-expanded', 'false');
  icone.title = 'SEK AI Bot';
  let painel: Promise<(sim?: boolean) => void> | undefined;
  icone.addEventListener('click', () => {
    painel ??= fetch(`${raiz}/guia-textos.json`)
      .then((r) => r.json() as Promise<Record<string, string>>)
      .then((textos) => montarPainel(doc, config.locale, raiz, textos, icone));
    painel.then(
      (alternar) => alternar(),
      () => {
        painel = undefined;
      },
    );
  });
  doc.body.append(icone);
}

function montarPainel(doc: Document, locale: string, raiz: string, textos: Record<string, string>, abrirBotao: HTMLButtonElement): (sim?: boolean) => void {
  const win = doc.defaultView as Window;
  const t = (chave: string, valores: Record<string, string | number> = {}) =>
    Object.entries(valores).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), textos[chave] ?? chave);
  const caminho = win.location.pathname.slice(win.location.pathname.indexOf(`${raiz}/`) + raiz.length + 1);
  const principal = doc.getElementById('main');
  const pagina = paginaDe(caminho, principal?.dataset.tipo ?? '');
  const titulo = principal?.querySelector('h1')?.textContent?.trim() ?? '';
  const memoria = lerMemoria(win, locale);
  const entradas: Entrada[] = [];
  let saudada = memoria?.pagina;

  let dados: { itens: ItemDoGuia[]; assuntos?: AssuntoDaCategoria[] } | undefined;
  let estado: Estado = memoria?.estado ?? { perfil: {} };
  let classificador: Worker | undefined;
  let pronto = false;
  let pedido = 0;
  const esperando = new Map<number, (r: Entendido | undefined) => void>();

  const botao = (nome: string, classe: string, aoClicar: () => void) => {
    const b = el(doc, 'button', classe, nome);
    b.type = 'button';
    b.addEventListener('click', aoClicar);
    return b;
  };
  const link = (nome: string, url: string, resumo = '') => {
    const a = el(doc, 'a', 'guia__cartao', nome);
    a.href = endereco(url);
    if (url.startsWith('http')) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    if (resumo) a.append(el(doc, 'small', '', resumo));
    return a;
  };

  const painel = el(doc, 'section', 'guia');
  painel.hidden = true;
  painel.setAttribute('aria-label', t('guia.titulo'));
  const sobreBotao = botao(t('guia.sobre'), 'guia__chip', () => alternarSobre());
  sobreBotao.setAttribute('aria-pressed', 'false');
  const nome = el(doc, 'span', 'guia__nome');
  nome.append(robo(doc), el(doc, 'strong', '', t('guia.titulo')), sobreBotao);
  // The tour is a walk: it is not offered to who asked for less motion.
  if (!menosMovimento()) nome.append(botao(t('guia.visita'), 'guia__chip', visitar));
  const topo = el(doc, 'header', 'guia__topo');
  const direita = el(doc, 'span', 'guia__nome');
  direita.append(
    botao(t('guia.nova'), 'guia__chip', () => novaConversa()),
    botao(t('guia.fechar'), 'guia__fechar', () => abrir(false)),
  );
  topo.append(nome, direita);

  // Conversation, download consent, options and field
  const conversa = el(doc, 'div', 'guia__conversa');
  conversa.setAttribute('role', 'log');
  conversa.setAttribute('aria-live', 'polite');
  // It scrolls when the panel is short: without focus a keyboard user could not reach the hidden messages (axe scrollable-region-focusable).
  conversa.tabIndex = 0;
  conversa.setAttribute('aria-label', t('guia.titulo'));
  const consentimento = el(doc, 'div', 'guia__consentimento');
  // Links of the explanation open in another tab, so the conversation is not lost.
  const noutraAba = (a: HTMLAnchorElement) => {
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };
  const aviso = el(doc, 'div', 'guia__convite');
  const modelo = el(doc, 'p', '', `${t('guia.convite.modelo')} `);
  const empresa = noutraAba(el(doc, 'a', '', t('guia.link.empresa')));
  empresa.href = endereco(`${raiz}/ai/companies/hugging_face_inc/`);
  const comoFazer = noutraAba(el(doc, 'a', '', t('guia.link.guia_pratico')));
  comoFazer.href = endereco(`${raiz}/guides/criar_assistente_local_no_site/`);
  modelo.append(empresa, '. ', comoFazer, '.');
  aviso.append(el(doc, 'strong', '', t('guia.convite.titulo')), el(doc, 'p', '', t('guia.convite')), modelo);
  const situacao = el(doc, 'p', 'guia__situacao');
  situacao.setAttribute('role', 'status');
  const baixar = botao(t('guia.baixar'), 'guia__chip guia__chip--destaque', () => carregar());
  consentimento.append(aviso, baixar, situacao);
  const opcoes = el(doc, 'div', 'guia__opcoes');
  const form = el(doc, 'form', 'guia__form');
  const campo = el(doc, 'input', 'guia__campo');
  campo.setAttribute('aria-label', t('guia.campo'));
  campo.placeholder = t('guia.campo');
  campo.autocomplete = 'off';
  campo.maxLength = 300;
  const enviarBotao = el(doc, 'button', 'guia__chip', t('guia.enviar'));
  enviarBotao.type = 'submit';
  form.append(campo, enviarBotao);

  // "Sobre mim"
  const apagado = el(doc, 'p', 'guia__situacao');
  apagado.setAttribute('role', 'status');
  const apagarModelo = async () => {
    classificador?.terminate();
    classificador = undefined;
    pronto = false;
    ligarModelo(win, false);
    await doc.defaultView?.caches?.delete('transformers-cache');
    situacao.textContent = '';
    apagado.textContent = t('guia.apagado');
    baixar.hidden = false;
    aviso.hidden = false;
  };
  const apagar = botao(t('guia.apagar'), 'guia__chip', () => void apagarModelo());
  const sobre = el(doc, 'div', 'guia__sobre');
  sobre.hidden = true;
  sobre.append(
    el(doc, 'p', '', t('guia.sobre.o_que')),
    el(doc, 'h3', '', t('guia.sobre.modelo_titulo')),
    el(doc, 'p', '', t('guia.sobre.modelo')),
    el(doc, 'p', '', t('guia.sobre.como_roda')),
    link(t('guia.link.modelo'), FICHA_DO_MODELO),
    el(doc, 'p', '', t('guia.privacidade')),
    apagar,
    apagado,
    el(doc, 'h3', '', t('guia.sobre.seu_site_titulo')),
    el(doc, 'p', '', t('guia.sobre.seu_site')),
    link(t('guia.link.guia_pratico'), `${raiz}/guides/criar_assistente_local_no_site/`),
    link(t('guia.link.repo'), REPO),
  );
  painel.append(topo, sobre, consentimento, conversa, opcoes, form);
  doc.body.append(painel);
  for (const e of memoria?.entradas ?? []) desenharEntrada(e);

  /** Guided tour of the data center: starts here when the page is the data center, or takes the person there. */
  function visitar(): void {
    if (!doc.querySelector('[data-island="datacenter"]')) {
      win.location.assign(`${raiz}/datacenter/?visita`);
      return;
    }
    abrir(false);
    win.dispatchEvent(new Event('sek:visita'));
  }

  function alternarSobre(): void {
    const mostrar = Boolean(sobre.hidden);
    sobre.hidden = !mostrar;
    for (const parte of [conversa, opcoes, form]) parte.hidden = mostrar;
    consentimento.hidden = mostrar || pronto;
    sobreBotao.textContent = t(mostrar ? 'guia.voltar' : 'guia.sobre');
    sobreBotao.setAttribute('aria-pressed', String(mostrar));
  }

  function abrir(sim: boolean): void {
    painel.hidden = !sim;
    abrirBotao.setAttribute('aria-expanded', String(sim));
    if (!sim) {
      abrirBotao.focus();
      return;
    }
    if (saudada !== caminho) saudar();
    else if (!opcoes.childElementCount) menu();
    // Turned on before: it comes back from the cache, without asking again.
    if (!classificador && modeloLigado(win)) void religar();
    campo.focus();
  }

  /** Greeting and buttons of the page being read. */
  function saudar(): void {
    saudada = caminho;
    const pergunta = t(`guia.pagina.${pagina}`, { nome: titulo });
    // Only the first message introduces the bot.
    fala(entradas.length ? pergunta : `${t('guia.intro')} ${pergunta}`);
    menu();
    guardar();
    conversa.scrollTop = conversa.scrollHeight;
  }

  function novaConversa(): void {
    entradas.length = 0;
    estado = { perfil: {} };
    saudada = undefined;
    conversa.replaceChildren();
    guardarMemoria(win, undefined);
    if (sobre.hidden === false) alternarSobre();
    saudar();
  }

  /** Only if the files are still there; a cache cleared by the browser asks for permission again. */
  async function religar(): Promise<void> {
    const guardado = await win.caches?.has('transformers-cache').catch(() => false);
    if (guardado) carregar(false);
    else ligarModelo(win, false);
  }

  // The clicked chip is replaced and the focus falls on the body, so Escape is heard on the document.
  doc.addEventListener('keydown', (e) => e.key === 'Escape' && !painel.hidden && abrir(false));

  /** Said in the conversation when the person asks for the download: what comes, where it stays and how to delete it. */
  function explicar(): void {
    fala(t('guia.explica.inicio'));
    const inicio = conversa.lastElementChild as HTMLElement;
    for (const parte of ['o_que', 'como', 'onde', 'apagar']) fala(t(`guia.explica.${parte}`));
    const apagarAqui = botao(t('guia.apagar'), 'guia__chip guia__apagar', async () => {
      await apagarModelo();
      consentimento.hidden = false;
      situacao.textContent = t('guia.apagado');
    });
    conversa.append(apagarAqui);
    fala(t('guia.explica.saiba_mais'));
    for (const [conceito, destino] of CONCEITOS) cartao(t(`guia.link.${conceito}`), `${raiz}/${destino}/`, '', true);
    conversa.scrollTop = inicio.offsetTop - conversa.offsetTop;
  }

  function carregar(explicando = true): void {
    if (explicando && !conversa.querySelector('.guia__apagar')) explicar();
    baixar.hidden = true;
    aviso.hidden = true;
    apagado.textContent = '';
    situacao.textContent = t('guia.baixando', { n: 0 });
    classificador = new Worker(new URL('./guia-worker.ts', import.meta.url), { type: 'module' });
    const falhou = () => {
      situacao.textContent = t('guia.falhou');
      baixar.hidden = false;
      for (const resolver of esperando.values()) resolver(undefined);
      esperando.clear();
    };
    classificador.onerror = falhou;
    classificador.onmessage = (e) => {
      const m = e.data as { tipo: string; n?: number; id?: number } & Entendido;
      if (m.tipo === 'progresso') situacao.textContent = t('guia.baixando', { n: m.n ?? 0 });
      else if (m.tipo === 'pronto') {
        pronto = true;
        consentimento.hidden = true;
        ligarModelo(win, true);
        if (explicando) fala(t('guia.pronto'));
        guardar();
      } else if (m.tipo === 'resultado') {
        esperando.get(m.id as number)?.({ ordem: m.ordem, folga: m.folga });
        esperando.delete(m.id as number);
      } else falhou();
    };
    classificador.postMessage({ tipo: 'carregar', base: raiz.slice(0, -`/${locale}`.length) });
  }

  const classificar = (texto: string): Promise<Entendido> =>
    new Promise((resolve) => {
      pedido += 1;
      esperando.set(pedido, (r) => resolve(r ?? { ordem: ['fora_do_escopo'], folga: 1 }));
      classificador?.postMessage({ tipo: 'classificar', id: pedido, texto });
    });

  /** Draws one entry with textContent only, also when it comes back from the memory of the tab. */
  function desenharEntrada(e: Entrada): void {
    entradas.push(e);
    if (e.tipo === 'fala') conversa.append(el(doc, 'p', e.eu ? 'guia__fala guia__fala--eu' : 'guia__fala', e.texto));
    else if (e.tipo === 'grupo') conversa.append(el(doc, 'h3', 'guia__grupo', e.texto));
    else {
      const a = link(e.nome, e.url, e.resumo);
      conversa.append(e.aba ? noutraAba(a) : a);
    }
  }
  const fala = (texto: string, eu = false) => desenharEntrada({ tipo: 'fala', texto, eu });
  const cartao = (nomeDoCartao: string, url: string, resumo = '', aba = false) => desenharEntrada({ tipo: 'cartao', nome: nomeDoCartao, url, resumo, aba });
  const guardar = () => guardarMemoria(win, { locale, pagina: saudada ?? caminho, estado, entradas });
  function chips(lista: Chip[]): void {
    opcoes.replaceChildren(...lista.map(([rotulo, acao]) => botao(rotulo, 'guia__chip', acao)));
  }
  const intencoes = (lista: readonly Intencao[]): Chip[] => lista.map((i) => [t(`guia.i.${i}`), () => acionar(i)]);
  /** Buttons of this page first; every other path stays one click away. */
  function menu(): void {
    const daPagina = intencoes(BOTOES[pagina]);
    if (pagina === 'nota') daPagina.unshift([t('guia.i.relacionados'), () => void mostrarRelacionados()]);
    chips(pagina === 'geral' ? daPagina : [...daPagina, [t('guia.inicio'), () => chips(intencoes(TODOS_OS_BOTOES))]]);
  }
  async function mostrarRelacionados(): Promise<void> {
    fala(t('guia.i.relacionados'), true);
    const achados = relacionados((await carregarIndice()).itens, win.location.pathname);
    if (!achados.length) fala(t('guia.sem_relacionados'));
    for (const i of achados) cartao(i.nome, i.url, i.resumo);
    menu();
    guardar();
    fim();
  }
  /** After a list: what continues it, and one way back to everything else. */
  const seguir = (mais: Chip[]) => chips([...mais, [t('guia.inicio'), menu]]);
  /** Shows the answer from its beginning: the last message of the person at the top. */
  const fim = () => {
    const minha = [...conversa.querySelectorAll<HTMLElement>('.guia__fala--eu')].pop();
    conversa.scrollTop = minha ? minha.offsetTop - conversa.offsetTop : conversa.scrollHeight;
  };

  /** A button of the guide: the person sees only the label, never the sentence behind it as theirs. */
  function acionar(intencao: Intencao): void {
    fala(t(`guia.i.${intencao}`), true);
    const abertura = PEDIDO[intencao];
    if (abertura) {
      fala(t('guia.qual_assunto'));
      chips(
        ASSUNTOS.filter((a) => a.id !== 'gof').map((a) => [
          a.nome,
          () => {
            fala(a.nome, true);
            void enviar(`${abertura} ${a.nome}`, false);
          },
        ]),
      );
    } else if (intencao === 'buscar_fundamento') {
      cartao(t('guia.link.fundamentos'), `${raiz}/hubs/hub_fundamentals/`);
      menu();
    } else if (intencao === 'buscar_fluxo') {
      fala(t('guia.qual_assunto'));
      void carregarIndice().then(({ itens }) =>
        chips(
          itens
            .filter((i) => i.tipo === 'demanda')
            .map((d) => [
              d.nome,
              () => {
                fala(d.nome, true);
                cartao(d.nome, d.url, d.resumo);
                menu();
                fim();
              },
            ]),
        ),
      );
    } else if (intencao === 'catalogo' || intencao === 'ajuda') {
      void enviar(intencao === 'catalogo' ? 'catalogo' : 'o que você faz', false);
      return;
    } else {
      fala(t('guia.sobre_o_site'));
      extras('sobre_o_site');
      menu();
    }
    fim();
  }

  /** Links that go with a fixed text. */
  function extras(chave: string): void {
    if (chave.startsWith('inj.') && chave !== 'inj.base') {
      cartao(t('guia.link.injecao'), `${raiz}/fundamentals/patterns/prompt_injection/`);
      cartao(t('guia.link.owasp'), 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/', '', true);
    }
    if (['q.seguro', 'q.gratis', 'q.usar', 'q.contribuir', 'q.afiliacao'].includes(chave)) cartao(t('guia.link.repo'), REPO, '', true);
    if (chave === 'q.contribuir') cartao(t('guia.link.contribuir'), `${REPO}/blob/main/CONTRIBUTING.md`, '', true);
    if (chave === 'q.melhor' || chave === 'q.fazer_trabalho') cartao(t('guia.link.catalogo'), `${raiz}/catalog/`);
    if (chave === 'q.sudo') cartao(t('guia.link.config_ambiente'), `${raiz}/guides/configurar_ide/`);
    for (const leitura of LEIA[chave] ?? []) {
      const conceito = CONCEITOS.find(([c]) => c === leitura);
      cartao(t(`guia.link.${leitura}`), conceito ? `${raiz}/${conceito[1]}/` : TRANSFORMERS, '', true);
    }
    if (chave === 'catalogo') cartao(t('guia.link.catalogo'), `${raiz}/catalog/`);
    if (chave === 'autoria') {
      cartao(t('guia.link.repo'), REPO);
      cartao(t('guia.link.contribuir'), `${REPO}/blob/main/CONTRIBUTING.md`);
    }
    if (chave === 'sobre_o_site') for (const [area, destino] of AREAS) cartao(t(`guia.link.${area}`), `${raiz}/${destino}/`);
  }

  /** Items come in titled groups, a few at a time, each with its own "more". */
  function desenhar(partes: Parte[]): void {
    const porVez = partes.filter((p) => p.parte === 'itens').length > 1 ? 2 : 3;
    const mais: Chip[] = [];
    for (const p of partes) {
      if (p.parte === 'texto') {
        fala(t(p.chave));
        extras(p.chave.replace('guia.', ''));
      } else if (p.parte === 'itens') {
        const grupo = p.tipo ? t(`guia.t.${p.tipo}`) : '';
        if (p.total) desenharEntrada({ tipo: 'grupo', texto: t('guia.grupo', { nome: grupo, total: p.total }) });
        let mostrados = 0;
        const proximos = () => {
          for (const i of p.itens.slice(mostrados, mostrados + porVez)) cartao(i.nome, i.url, i.resumo);
          mostrados += porVez;
        };
        proximos();
        if (p.itens.length <= porVez) continue;
        const entrada: Chip = [
          t('guia.mais', { nome: grupo.toLowerCase() }),
          () => {
            fala(entrada[0], true);
            proximos();
            if (mostrados >= p.itens.length) mais.splice(mais.indexOf(entrada), 1);
            seguir(mais);
            fim();
          },
        ];
        mais.push(entrada);
      } else if (p.parte === 'menu') {
        if (mais.length) seguir(mais);
        else menu();
      } else chips(p.opcoes.map((i) => [t(`guia.i.${i}`), () => acionar(i)]));
    }
  }

  async function carregarIndice(): Promise<{ itens: ItemDoGuia[]; assuntos: AssuntoDaCategoria[] }> {
    dados ??= (await (await fetch(`${raiz}/api/guia.json`)).json()) as { itens: ItemDoGuia[]; assuntos?: AssuntoDaCategoria[] };
    return { itens: dados.itens, assuntos: dados.assuntos ?? [] };
  }

  async function enviar(texto: string, mostrar = true): Promise<void> {
    if (mostrar) fala(texto, true);
    enviarBotao.disabled = true;
    const pensando = el(doc, 'p', 'guia__fala guia__pensando', t('guia.pensando'));
    conversa.append(pensando);
    try {
      const { itens, assuntos } = await carregarIndice();
      const r = await responder(texto, estado, { indice: itens, assuntos, ...(pronto ? { classificar } : {}) });
      estado = r.estado;
      pensando.remove();
      desenhar(r.partes);
    } catch {
      pensando.remove();
      fala(t('guia.nao_entendi'));
      menu();
    }
    enviarBotao.disabled = false;
    guardar();
    fim();
  }

  win.addEventListener('pagehide', () => {
    if (entradas.length) guardar();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = campo.value.trim();
    if (!texto || enviarBotao.disabled) return;
    campo.value = '';
    void enviar(texto);
  });

  return (sim = Boolean(painel.hidden)) => abrir(sim);
}
