// SPDX-License-Identifier: MIT
// Data center as a list: one level at a time (reception, room, rack, item), kept in the address. Every step is a real link, so
// Back, "open in a new tab" and sharing come from the browser. The rooms and racks are already in the HTML of the page.
import { acima, ler, resolver, serializar, type Lugar, type RackDoEndereco } from '@lib/experience/datacenter/estado';
import type { ItemDaSala, SalaApi } from '@lib/experience/datacenter/payload';
import type { SalaId } from '@lib/experience/datacenter/salas';
import type { ItemDoGuia } from '@lib/common/guia/busca';
import { criarPalco } from './palco';
import type { Estado } from './renderer';

const raiz = document.querySelector<HTMLElement>('[data-island="datacenter"]');
if (raiz) iniciar(raiz);

function iniciar(host: HTMLElement): void {
  const { base = '', locale = 'pt-BR' } = host.dataset;
  const textos = JSON.parse(document.getElementById('dc-i18n')?.textContent ?? '{}') as Record<string, string>;
  const t = (chave: string, vars: Record<string, string | number> = {}) =>
    (textos[chave] ?? chave).replace(/\{(\w+)\}/g, (_m, n: string) => String(vars[n] ?? `{${n}}`));
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, texto = '', classe = '') => {
    const e = document.createElement(tag);
    if (texto) e.textContent = texto;
    if (classe) e.className = classe;
    return e;
  };
  const elo = (texto: string, para: Lugar | string, classe = '') => {
    const a = el('a', texto, classe);
    a.href = typeof para === 'string' ? para : `#${serializar(para)}`;
    return a;
  };
  const porId = (id: string) => document.getElementById(id)!;
  const recepcao = porId('dc-recepcao');
  const painel = porId('dc-painel');
  const trilha = porId('dc-trilha');
  const aviso = porId('dc-aviso');
  const secoes = new Map([...host.querySelectorAll<HTMLElement>('.dc-sala')].map((s) => [s.dataset.sala as SalaId, s]));
  const titulo = (s: HTMLElement) => s.querySelector<HTMLElement>('h2')!;
  const cartoes = (sala: SalaId) => [...(secoes.get(sala)?.querySelectorAll<HTMLElement>('[data-rack]') ?? [])];
  for (const sala of secoes.keys()) for (const c of cartoes(sala)) c.querySelector('a')!.href = `#${serializar({ sala, rack: c.dataset.rack })}`;

  // ---- data: one file per room, once ----
  const pedidos = new Map<SalaId, Promise<SalaApi>>();
  const prontas = new Map<SalaId, SalaApi>();
  function baixar(sala: SalaId): Promise<SalaApi> {
    const feito = pedidos.get(sala);
    if (feito) return feito;
    const p = fetch(`${base}/${locale}/api/datacenter/${sala}.json`).then(async (r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const dados = (await r.json()) as SalaApi;
      prontas.set(sala, dados);
      return dados;
    });
    pedidos.set(sala, p);
    // A failure is not kept: the next try asks again.
    p.catch(() => pedidos.delete(sala));
    return p;
  }
  const racksDa = (sala: SalaId): readonly RackDoEndereco[] =>
    prontas.get(sala)?.racks ?? cartoes(sala).map((c) => ({ id: c.dataset.rack!, chave: c.dataset.chave! }));

  // ---- scene ----
  const nomeDo = (c: HTMLElement) => c.querySelector('a')!.textContent!;
  const irPara = (l: Lugar): void => {
    const hash = serializar(l);
    if (hash) location.hash = hash;
    else if (location.hash) {
      // An empty hash would scroll to the top and leave a "#" in the address.
      history.pushState(null, '', location.pathname + location.search);
      void ir();
    }
  };
  let indice: Promise<ItemDoGuia[]> | undefined;
  const palco = criarPalco(host, {
    t,
    ir: irPara,
    racks: [...secoes.keys()].flatMap((sala) =>
      cartoes(sala).map((c) => ({
        sala,
        id: c.dataset.rack!,
        chave: c.dataset.chave!,
        nome: nomeDo(c),
        descricao: c.querySelector('.muted')?.textContent ?? '',
      })),
    ),
    // The same index of the SEK AI Bot, downloaded when the person starts to ask. What they type stays here.
    itens() {
      indice ??= fetch(`${base}/${locale}/api/guia.json`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return ((await r.json()) as { itens: ItemDoGuia[] }).itens;
        })
        .catch((e) => {
          indice = undefined;
          throw e;
        });
      return indice;
    },
  });
  const portas = [...recepcao.querySelectorAll<HTMLElement>('[data-porta]')].map((c) => ({ id: c.dataset.porta!, nome: nomeDo(c) }));
  /** What the scene shows for a place: the same rooms, racks and items the list has. */
  function naCena(l: Lugar): Estado {
    const sala = l.sala;
    if (!sala) return { nivel: 'recepcao', portas };
    const dados = prontas.get(sala);
    const ids = l.rack ? dados?.racks.find((r) => r.id === l.rack)?.itens : undefined;
    const nomes = new Map(dados?.itens.map((i) => [i.id, i.nome]));
    return {
      nivel: 'sala',
      portas,
      sala,
      racks: cartoes(sala).map((c) => ({ id: c.dataset.rack!, nome: nomeDo(c), itens: Number(c.dataset.itens) })),
      ...(l.rack ? { rack: l.rack } : {}),
      ...(l.item ? { item: l.item } : {}),
      ...(ids ? { unidades: ids.map((id) => ({ id, nome: nomes.get(id)! })) } : {}),
    };
  }

  // ---- drawing ----
  let atual: Lugar = {};
  let vez = 0;

  function desenharTrilha(l: Lugar, nomes: { sala?: string; rack?: string; item?: string }): void {
    const passos: Array<[string, Lugar]> = [[t('dc.ui.recepcao'), {}]];
    if (l.sala) passos.push([nomes.sala ?? '', { sala: l.sala }]);
    if (l.rack) passos.push([nomes.rack ?? '', { sala: l.sala, rack: l.rack }]);
    if (l.item) passos.push([nomes.item ?? '', l]);
    trilha.hidden = passos.length === 1;
    trilha.querySelector('ol')!.replaceChildren(
      ...passos.map(([nome, lugar], i) => {
        const li = el('li');
        const fim = i === passos.length - 1;
        const no = fim ? el('span', nome) : elo(nome, lugar);
        if (fim) no.setAttribute('aria-current', 'page');
        li.append(no);
        return li;
      }),
    );
  }

  function desenharRack(l: Lugar, cartao: HTMLElement, dados: SalaApi): void {
    const rack = dados.racks.find((r) => r.id === l.rack)!;
    const itens = new Map(dados.itens.map((i) => [i.id, i]));
    const h = el('h2', cartao.querySelector('a')!.textContent!);
    h.lang = cartao.lang || locale;
    h.tabIndex = -1;
    const partes: HTMLElement[] = [h];
    const descricao = cartao.querySelector('.muted')?.textContent;
    if (descricao) {
      const p = el('p', descricao, 'dc-resumo');
      p.lang = cartao.lang || locale;
      partes.push(p);
    }
    const acoes = el('p', '', 'dc-acoes');
    if (cartao.dataset.lista) acoes.append(elo(t('dc.ui.lista'), cartao.dataset.lista));
    if (cartao.dataset.nota) acoes.append(elo(t('dc.ui.categoria'), cartao.dataset.nota));
    const ul = el('ul', '', 'cards');
    ul.append(
      ...rack.itens.map((id) => {
        const i = itens.get(id)!;
        const li = el('li', '', 'card-link');
        li.dataset.item = id;
        if (i.idioma) li.lang = i.idioma;
        li.append(elo(i.nome, { sala: l.sala, rack: l.rack, item: id }));
        if (i.resumo) li.append(resumo(i, 'span', 'muted'));
        return li;
      }),
    );
    painel.replaceChildren(...partes, acoes, ul);
  }

  function resumo(i: ItemDaSala, tag: 'span' | 'p', classe: string): HTMLElement {
    const e = el(tag, i.resumo, classe);
    if (i.idioma) e.lang = i.idioma;
    return e;
  }

  function desenharItem(l: Lugar, dados: SalaApi): void {
    const i = dados.itens.find((x) => x.id === l.item)!;
    const ids = dados.racks.find((r) => r.id === l.rack)!.itens;
    const n = ids.indexOf(i.id);
    const h = el('h2', i.nome);
    if (i.idioma) h.lang = i.idioma;
    h.tabIndex = -1;
    const acoes = el('p', '', 'dc-acoes');
    if (i.url) {
      const a = elo(t(i.semNota ? 'dc.ui.site' : 'dc.ui.nota'), i.url, 'dc-principal');
      if (i.semNota) a.rel = 'noopener';
      acoes.append(a);
    }
    if (n > 0) acoes.append(elo(t('dc.ui.anterior'), { ...l, item: ids[n - 1] }));
    if (n < ids.length - 1) acoes.append(elo(t('dc.ui.proximo'), { ...l, item: ids[n + 1] }));
    const partes: HTMLElement[] = [h, el('p', t(`tipo.${i.tipo}`), 'eyebrow')];
    partes.push(i.resumo ? resumo(i, 'p', 'dc-resumo') : el('p', t('dc.ui.semResumo')));
    if (i.semNota) partes.push(el('p', t('dc.ui.semNota'), 'muted'));
    painel.replaceChildren(...partes, acoes);
  }

  function espera(texto: string, tentar?: () => void): void {
    const p = el('p', texto);
    p.setAttribute('role', 'status');
    painel.replaceChildren(p);
    if (!tentar) return;
    const acoes = el('p', '', 'dc-acoes');
    const b = el('button', t('dc.ui.tentar'));
    b.type = 'button';
    b.onclick = tentar;
    acoes.append(b);
    painel.append(acoes);
  }

  /** Focus after a step: the title of the new level, or, going up, the card the person came from. */
  function focar(antes: Lugar, l: Lugar): void {
    const subiu = serializar(antes).startsWith(serializar(l)) && serializar(antes) !== serializar(l);
    let cartao: HTMLElement | null | undefined;
    if (subiu && !l.sala) cartao = recepcao.querySelector<HTMLElement>(`[data-porta="${antes.sala}"] a`);
    else if (subiu && !l.rack)
      cartao = cartoes(l.sala!)
        .find((c) => c.dataset.rack === antes.rack)
        ?.querySelector('a');
    else if (subiu) cartao = [...painel.querySelectorAll<HTMLElement>('[data-item]')].find((c) => c.dataset.item === antes.item)?.querySelector('a');
    // A step taken in the stage stays in it: the focus goes to the panel, or to what the bot says about the place.
    if (palco.daCena()) {
      (l.rack ? titulo(painel) : palco.fala).focus({ preventScroll: true });
      return;
    }
    const alvo = cartao ?? titulo(l.rack ? painel : l.sala ? secoes.get(l.sala)! : recepcao);
    alvo?.focus({ preventScroll: true });
    // With the visit open, what changed is on the stage.
    if (palco.aberto() && !cartao) palco.palco.scrollIntoView({ block: 'start' });
    else alvo?.scrollIntoView({ block: cartao ? 'center' : 'start' });
  }

  async function ir(primeira = false): Promise<void> {
    const minha = ++vez;
    const pedido = ler(location.hash);
    let { lugar, perdido } = resolver(pedido, racksDa);
    recepcao.hidden = !!lugar.sala;
    for (const [id, s] of secoes) s.hidden = id !== lugar.sala || !!lugar.rack;
    painel.hidden = !lugar.rack;
    aviso.hidden = true;
    const antes = atual;
    if (lugar.rack) {
      if (!prontas.has(lugar.sala!)) {
        trilha.hidden = true;
        espera(t('dc.ui.carregando'));
      }
      try {
        const dados = await baixar(lugar.sala!);
        if (minha !== vez) return;
        // With the items known, the address may point to another rack of the same category, or to an item that is gone.
        ({ lugar, perdido } = resolver(pedido, racksDa));
        const cartao = cartoes(lugar.sala!).find((c) => c.dataset.rack === lugar.rack)!;
        if (lugar.item) desenharItem(lugar, dados);
        else desenharRack(lugar, cartao, dados);
        desenharTrilha(lugar, {
          sala: titulo(secoes.get(lugar.sala!)!).textContent!,
          rack: cartao.querySelector('a')!.textContent!,
          item: dados.itens.find((i) => i.id === lugar.item)?.nome,
        });
      } catch (e) {
        if (minha !== vez) return;
        console.warn(e);
        espera(t('dc.ui.falha'), () => void ir());
        desenharTrilha(
          { sala: lugar.sala, rack: lugar.rack },
          {
            sala: titulo(secoes.get(lugar.sala!)!).textContent!,
            rack:
              cartoes(lugar.sala!)
                .find((c) => c.dataset.rack === lugar.rack)
                ?.querySelector('a')?.textContent ?? '',
          },
        );
        return;
      }
    } else desenharTrilha(lugar, { sala: lugar.sala && titulo(secoes.get(lugar.sala)!).textContent! });
    atual = lugar;
    palco.mostrar(naCena(lugar));
    const certo = serializar(lugar);
    if (perdido) {
      aviso.textContent = t('dc.ui.perdido');
      aviso.hidden = false;
    }
    if ((perdido || lugar.rack !== pedido.rack) && location.hash.slice(1) !== certo)
      history.replaceState(history.state, '', certo ? `#${certo}` : location.pathname + location.search);
    if (!primeira || lugar.sala) focar(antes, lugar);
    host.dataset.pronto = 'true';
  }

  addEventListener('hashchange', () => void ir());
  host.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.defaultPrevented || !atual.sala) return;
    irPara(acima(atual));
  });
  addEventListener('popstate', () => {
    if (!location.hash && atual.sala) void ir();
  });
  void ir(true);
  // The address is also the id of the room in the list, and the browser goes to it when the page finishes loading. The open scene comes first.
  addEventListener('load', () => {
    if (atual.sala && palco.aberto()) requestAnimationFrame(() => palco.palco.scrollIntoView({ block: 'start' }));
  });
}
