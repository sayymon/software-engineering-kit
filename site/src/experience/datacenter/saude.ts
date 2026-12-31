// SPDX-License-Identifier: MIT
// Health board: what the person sees on the dashboard of the lobby and of the server room. Downloaded only when it is opened, and the
// status pages of the providers are contacted only then.
import {
  enderecoDoEstado,
  enderecoDosIncidentes,
  type Incidente,
  lerEstado,
  lerIncidentes,
  type Nivel,
  PROVEDORES,
  porDia,
  type Provedor,
  type Saude,
} from '@lib/experience/datacenter/saude';
import type { FerramentaDeMonitoramento, SaudeApi } from '@lib/experience/datacenter/saude-api';

type Situacao = Nivel | 'lendo' | 'falha' | 'sem';
interface Opcoes {
  t(chave: string, vars?: Record<string, string | number>): string;
  base: string;
  locale: string;
  fechar(): void;
}
const ICONES: Record<Situacao, string> = { ok: '✓', leve: '!', grave: '✕', manutencao: '~', lendo: '…', falha: '?', sem: '?' };
const A_CADA = 120_000;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texto = ''): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
};
async function baixar(url: string): Promise<string> {
  const r = await fetch(url, { signal: AbortSignal.timeout(12_000), credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

export function abrir(host: HTMLElement, { t, base, locale, fechar }: Opcoes): void {
  const s = (chave: string, vars?: Record<string, string | number>) => t(`dc.ui.saude.${chave}`, vars);
  const quando = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const soDia = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' });
  const situacoes = new Map<string, Situacao>();
  const lidos = new Map<string, Saude>();
  const marcas = new Map<string, HTMLElement[]>();
  let links: Record<string, string> = {};
  let escolhido: Provedor | undefined;

  const situacaoDe = (p: Provedor): Situacao => (p.leitura ? (situacoes.get(p.id) ?? 'lendo') : 'sem');
  function pintar(p: Provedor): void {
    const v = situacaoDe(p);
    for (const m of marcas.get(p.id) ?? []) {
      m.dataset.nivel = v;
      const icone = el('span', 'sd-icone', ICONES[v]);
      icone.setAttribute('aria-hidden', 'true');
      m.replaceChildren(icone, s(`nivel.${v}`));
    }
  }
  function marca(p: Provedor): HTMLElement {
    const m = el('span', 'sd-estado');
    marcas.set(p.id, [...(marcas.get(p.id) ?? []), m]);
    pintar(p);
    return m;
  }
  const externo = (href: string, texto: string): HTMLAnchorElement => {
    const a = el('a', '', texto);
    a.href = href;
    if (/^https:/.test(href)) a.rel = 'noopener';
    return a;
  };

  // ---- top ----
  const topo = el('header', 'sd-topo');
  const titulo = el('h2', '', s('titulo'));
  titulo.id = 'sd-titulo';
  titulo.tabIndex = -1;
  const resumo = el('p', 'sd-resumo');
  resumo.setAttribute('role', 'status');
  const botao = (texto: string, fazer: () => void) => {
    const b = el('button', '', texto);
    b.type = 'button';
    b.onclick = fazer;
    return b;
  };
  const acoes = el('p', 'dc-acoes');
  acoes.append(
    botao(s('atualizar'), () => void lerTodos()),
    botao(s('fechar'), fechar),
  );
  topo.append(titulo, acoes, resumo);

  // ---- providers ----
  const detalhe = el('section', 'sd-detalhe');
  detalhe.setAttribute('aria-live', 'polite');
  detalhe.hidden = true;
  const cartoes = new Map<string, HTMLButtonElement>();
  const grupo = (id: 'nuvem' | 'servico'): HTMLElement => {
    const g = el('section');
    const ul = el('ul', 'sd-grade');
    for (const p of PROVEDORES.filter((x) => x.grupo === id)) {
      const b = botao('', () => escolher(escolhido === p ? undefined : p));
      b.className = 'sd-cartao';
      b.dataset.provedor = p.id;
      b.setAttribute('aria-expanded', 'false');
      b.append(el('strong', '', p.nome), marca(p));
      cartoes.set(p.id, b);
      const li = el('li');
      li.append(b);
      ul.append(li);
    }
    g.append(el('h3', '', s(id)), ul);
    return g;
  };

  function escolher(p: Provedor | undefined): void {
    escolhido = p;
    for (const [id, b] of cartoes) b.setAttribute('aria-expanded', String(id === p?.id));
    detalhe.hidden = !p;
    if (!p) return;
    cartoes.get(p.id)!.closest('section')!.append(detalhe);
    desenharDetalhe(p, s(p.leitura ? 'lendo' : 'semLeitura', { nome: p.nome }));
    if (p.leitura) void lerDetalhe(p);
  }
  async function lerDetalhe(p: Provedor): Promise<void> {
    try {
      const url = enderecoDosIncidentes(p);
      const incidentes = url ? lerIncidentes(JSON.parse(await baixar(url))) : (lidos.get(p.id) ?? lerEstado(p, await baixar(enderecoDoEstado(p)))).incidentes!;
      if (escolhido === p) desenharDetalhe(p, '', incidentes);
    } catch (e) {
      console.warn(e);
      if (escolhido === p) desenharDetalhe(p, s('falhou', { nome: p.nome }));
    }
  }
  function desenharDetalhe(p: Provedor, aviso: string, incidentes?: Incidente[]): void {
    const pe = el('p', 'sd-links');
    pe.append(externo(p.pagina, s('oficial')));
    if (links[p.item]) pe.append(externo(links[p.item]!, s('noCatalogo', { nome: p.nome })));
    const partes: HTMLElement[] = [el('h4', '', p.nome)];
    if (aviso) partes.push(el('p', '', aviso));
    if (incidentes) {
      const dias = porDia(incidentes, Date.now());
      const maior = Math.max(1, ...dias.map((d) => d.total));
      const grafico = el('div', 'sd-dias');
      grafico.setAttribute('role', 'img');
      grafico.setAttribute('aria-label', s('grafico', { nome: p.nome, dias: dias.filter((d) => d.total).length }));
      for (const d of dias) {
        const coluna = el('span');
        coluna.dataset.dica = s('dia', { dia: soDia.format(d.dia), total: d.total });
        const barra = el('i');
        barra.style.height = `${(d.total / maior) * 100}%`;
        coluna.append(barra);
        grafico.append(coluna);
      }
      const eixo = el('p', 'sd-eixo');
      eixo.append(
        el('span', '', soDia.format(dias[0]!.dia)),
        el('span', '', s('maximo', { total: Math.max(0, ...dias.map((d) => d.total)) })),
        el('span', '', s('hoje')),
      );
      partes.push(el('p', 'sd-legenda', s('trinta')), grafico, eixo);
      // The open ones always, and then the last ones of the month.
      const abertos = incidentes.filter((i) => i.fim === undefined);
      const lista = [...abertos, ...incidentes.filter((i) => i.fim !== undefined && i.fim >= dias[0]!.dia)].slice(0, Math.max(6, abertos.length));
      if (!lista.length) partes.push(el('p', '', s('nenhum')));
      const ul = el('ul', 'sd-incidentes');
      for (const i of lista) {
        const li = el('li');
        const nome = el('span', '', i.nome);
        nome.lang = 'en';
        li.append(
          el('strong', '', s(i.fim === undefined ? 'aberto' : 'resolvido')),
          nome,
          el('small', '', i.fim === undefined ? s('desde', { inicio: quando.format(i.inicio) }) : `${quando.format(i.inicio)} – ${quando.format(i.fim)}`),
        );
        ul.append(li);
      }
      partes.push(ul);
    }
    detalhe.replaceChildren(...partes, pe);
  }

  // ---- reading ----
  function resumir(): void {
    const comLeitura = PROVEDORES.filter((p) => p.leitura);
    const lidas = comLeitura.filter((p) => !['lendo', 'falha'].includes(situacaoDe(p)));
    if (comLeitura.some((p) => situacaoDe(p) === 'lendo')) return;
    const ruins = lidas.filter((p) => ['leve', 'grave'].includes(situacaoDe(p))).length;
    resumo.textContent = lidas.length
      ? s('resumo', { ruins, total: lidas.length, hora: new Intl.DateTimeFormat(locale, { timeStyle: 'short' }).format(Date.now()) })
      : s('semRede');
  }
  async function lerTodos(): Promise<void> {
    resumo.textContent = s('lendoTodos');
    await Promise.all(
      PROVEDORES.filter((p) => p.leitura).map(async (p) => {
        try {
          const saude = lerEstado(p, await baixar(enderecoDoEstado(p)));
          lidos.set(p.id, saude);
          situacoes.set(p.id, saude.nivel);
        } catch (e) {
          console.warn(p.id, e);
          // An old answer is not kept as if it were the state of now.
          lidos.delete(p.id);
          situacoes.set(p.id, 'falha');
        }
        pintar(p);
      }),
    );
    resumir();
  }

  // ---- tools of the catalog ----
  const ferramentas = el('section', 'sd-ferramentas');
  async function lerCatalogo(): Promise<void> {
    const h = el('h3', '', s('ferramentas'));
    try {
      const api = JSON.parse(await baixar(`${base}/${locale}/api/saude.json`)) as SaudeApi;
      links = api.links;
      let categoria = '';
      const rotulo = el('label', 'sr-only', s('filtrar'));
      const campo = el('input');
      campo.type = 'search';
      campo.id = 'sd-filtro';
      campo.placeholder = s('filtrar');
      campo.autocomplete = 'off';
      rotulo.htmlFor = campo.id;
      const conta = el('p', 'sd-conta');
      conta.setAttribute('role', 'status');
      const ul = el('ul', 'sd-lista');
      const linhas = api.ferramentas.map((f) => [f, linha(f)] as const);
      ul.append(...linhas.map(([, li]) => li));
      const limpo = (x: string) => x.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
      const filtrar = (): void => {
        const busca = limpo(campo.value.trim());
        let n = 0;
        for (const [f, li] of linhas) {
          const fica = (!categoria || f.categorias.some((c) => c === categoria)) && limpo(`${f.nome} ${f.resumo ?? ''}`).includes(busca);
          li.hidden = !fica;
          if (fica) n++;
        }
        conta.textContent = s('conta', { n, total: linhas.length });
      };
      campo.oninput = filtrar;
      const filtros = el('div', 'sd-filtros');
      const botoes = [{ id: '', nome: s('todas') }, ...api.categorias].map((c) => {
        const b = botao(c.nome, () => {
          categoria = c.id;
          for (const x of botoes) x.setAttribute('aria-pressed', String(x === b));
          filtrar();
        });
        b.setAttribute('aria-pressed', String(!c.id));
        return b;
      });
      filtros.append(rotulo, campo, ...botoes);
      filtrar();
      ferramentas.replaceChildren(h, filtros, conta, ul);
    } catch (e) {
      console.warn(e);
      ferramentas.replaceChildren(
        h,
        el('p', '', t('dc.ui.falha')),
        botao(t('dc.ui.tentar'), () => void lerCatalogo()),
      );
    }
  }
  function linha(f: FerramentaDeMonitoramento): HTMLElement {
    const li = el('li');
    const topoDaLinha = el('div');
    topoDaLinha.append(f.url ? externo(f.url, f.nome) : el('strong', '', f.nome));
    const p = PROVEDORES.find((x) => x.item === f.id);
    if (p) topoDaLinha.append(marca(p));
    li.append(topoDaLinha);
    if (f.resumo) {
      const r = el('p', '', f.resumo);
      if (f.idioma) r.lang = f.idioma;
      li.append(r);
    }
    return li;
  }

  const corpo = el('div', 'sd-corpo');
  const provedores = el('div');
  provedores.append(grupo('nuvem'), grupo('servico'));
  corpo.append(provedores, ferramentas, el('p', 'sd-nota', s('nota')));
  host.replaceChildren(topo, corpo);
  host.hidden = false;
  host.onkeydown = (e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    fechar();
  };
  titulo.focus({ preventScroll: true });
  void lerTodos();
  void lerCatalogo();
  const relogio = setInterval(() => {
    if (host.hidden || !topo.isConnected) clearInterval(relogio);
    else if (!document.hidden) void lerTodos();
  }, A_CADA);
}
