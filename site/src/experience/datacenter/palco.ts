// SPDX-License-Identifier: MIT
// The stage: loads the scene when the person wants it, holds the conversation with the bot at the counter, the guided tour and the
// controls, and gives the panel and the trail back to the page when the person prefers the list (Requirement 6).
import { procurar, type Achado, type RackProcurado } from '@lib/experience/datacenter/procura';
import type { Lugar } from '@lib/experience/datacenter/estado';
import { SALAS, type SalaId } from '@lib/experience/datacenter/salas';
import type { ItemDoGuia } from '@lib/common/guia/busca';
import { menosMovimento } from '../../common/scripts/movimento';
import type { Cena, Estado } from './renderer';

const CHAVE = 'software-engineering-kit:datacenter-vista';

const temWebgl = (): boolean => {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
};

export interface Pagina {
  t(chave: string, vars?: Record<string, string | number>): string;
  ir(lugar: Lugar): void;
  racks: readonly RackProcurado[];
  itens(): Promise<ItemDoGuia[]>;
}

export function criarPalco(host: HTMLElement, { t, ir, racks, itens }: Pagina) {
  const porId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const palco = porId('dc-palco');
  const tela = porId('dc-tela');
  const trocar = porId<HTMLButtonElement>('dc-vista');
  const falha = porId('dc-semcena');
  const dica = porId('dc-dica');
  const fala = porId('dc-fala');
  const linha = porId('dc-linha');
  const opcoes = porId('dc-opcoes');
  const form = porId<HTMLFormElement>('dc-form');
  const campo = porId<HTMLInputElement>('dc-campo');
  const pausa = porId<HTMLButtonElement>('dc-pausa');
  const visitar = porId<HTMLButtonElement>('dc-visita');
  const pular = porId<HTMLButtonElement>('dc-pular');
  const cheia = porId<HTMLButtonElement>('dc-cheia');
  const passos = porId('dc-passos');
  const hud = porId('dc-hud');

  // The panel and the trail live inside the stage while it is open, and in the page when it is not.
  const moveis = [
    [porId('dc-trilha'), hud],
    [porId('dc-painel'), tela],
    [porId('dc-saude'), tela],
  ].map(([no, dentro]) => {
    const marca = document.createComment('');
    no!.before(marca);
    return { no: no!, dentro: dentro!, marca };
  });
  const arrumar = (dentro: boolean): void => {
    host.classList.toggle('dc--cena', dentro);
    for (const m of moveis) dentro ? m.dentro.append(m.no) : m.marca.after(m.no);
  };

  const lembrar = (v: string) => {
    try {
      localStorage.setItem(CHAVE, v);
    } catch {}
  };
  let querCena = true;
  try {
    querCena = localStorage.getItem(CHAVE) !== 'lista';
  } catch {}

  let cena: Cena | undefined;
  let pedida = false;
  let estado: Estado | undefined;
  let parado = false;
  let veioDaCena = false;
  let jaFalou = false;
  /** Guided tour: what the next stop of the camera means. */
  let visita: 'entrando' | 'passeando' | undefined;
  let espera = 0;
  let visitaPedida = false;
  /** Rings of the bell since the person came to the lobby. */
  let toques = 0;
  const quem = fala.querySelector<HTMLElement>('.dc-fala__nome')!;
  const paginaInicial = `${host.dataset.base}/${host.dataset.locale}/`;

  const botao = () => {
    trocar.textContent = t(querCena ? 'dc.ui.soLista' : 'dc.ui.verCena');
    palco.hidden = !querCena;
    arrumar(querCena);
  };
  const semCena = (erro?: unknown) => {
    if (erro) console.warn(erro);
    cena?.destruir();
    cena = undefined;
    palco.hidden = true;
    trocar.hidden = true;
    falha.hidden = false;
    arrumar(false);
  };
  const irPelaCena = (l: Lugar): void => {
    veioDaCena = true;
    ir(l);
  };

  // ---- conversation ----
  const chip = (texto: string, aoClicar: () => void, detalhe = ''): HTMLButtonElement => {
    const b = document.createElement('button');
    b.type = 'button';
    b.append(texto);
    if (detalhe) {
      const s = document.createElement('small');
      s.textContent = detalhe;
      b.append(s);
      b.className = 'dc-achado';
    }
    b.onclick = aoClicar;
    return b;
  };
  const dizer = (texto: string, humor: Parameters<Cena['humor']>[0] = 'calmo'): void => {
    linha.textContent = texto;
    cena?.humor(humor, Math.min(4, 0.6 + texto.length * 0.035));
  };
  const nomeDaSala = (s: SalaId): string => estado?.portas.find((p) => p.id === s)?.nome ?? s;
  const assistente = () => chip(t('dc.ui.assistente'), () => void abrirAssistente());
  /** The panel of the SEK AI Bot is outside the stage, so full screen ends first. */
  async function abrirAssistente(): Promise<void> {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    const abrir = document.querySelector<HTMLButtonElement>('.guia__abrir');
    if (abrir?.getAttribute('aria-expanded') !== 'true') abrir?.click();
  }
  /** Easter egg: the antenna of the bot and the neural networks lead to the 3D map of the whole kit. */
  function abrirPassagem(): void {
    dizer(t('dc.ui.segredo'), 'surpreso');
    window.setTimeout(() => location.assign(`${host.dataset.base}/${host.dataset.locale}/ecossistema/`), 1100);
  }

  // ---- health board: the dashboards of the lobby and of the server room open the same one ----
  const saude = porId('dc-saude');
  const verSaude = porId('dc-saude-abrir');
  verSaude.hidden = false;
  verSaude.onclick = () => abrirSaude();
  function abrirSaude(): void {
    if (tela.dataset.saude || tela.dataset.bravo) return;
    pararVisita();
    tela.dataset.saude = 'indo';
    if (cena && querCena) {
      palco.scrollIntoView({ block: 'nearest' });
      cena.olharPainel(() => void mostrarSaude(), !menosMovimento());
    } else void mostrarSaude();
  }
  async function mostrarSaude(): Promise<void> {
    try {
      const { abrir } = await import('./saude');
      // Closed while the file was coming.
      if (!tela.dataset.saude) return;
      tela.dataset.saude = 'aberta';
      abrir(saude, { t, base: host.dataset.base!, locale: host.dataset.locale!, fechar: () => fecharSaude(true) });
    } catch (e) {
      console.warn(e);
      fecharSaude(true);
      dizer(t('dc.ui.falha'), 'surpreso');
    }
  }
  function fecharSaude(voltar = false): void {
    if (!tela.dataset.saude) return;
    delete tela.dataset.saude;
    saude.hidden = true;
    if (!voltar) return;
    if (cena && querCena && estado) cena.mostrar(estado, !menosMovimento());
    (cena && querCena ? fala : verSaude).focus({ preventScroll: true });
  }

  async function perguntar(texto: string): Promise<void> {
    pararVisita();
    toques = 0;
    campo.value = texto;
    dizer(t('dc.ui.procurando'), 'pensando');
    opcoes.replaceChildren();
    // Without the list of items the bot still knows the racks.
    const achados = procurar(texto, racks, await itens().catch(() => []));
    if (!achados.length) {
      dizer(t('dc.ui.naoAchei', { texto }), 'surpreso');
      opcoes.replaceChildren(assistente());
      return;
    }
    dizer(t(achados.length === 1 ? 'dc.ui.acheiUm' : 'dc.ui.achei', { texto }), 'feliz');
    opcoes.replaceChildren(
      ...achados.map((a: Achado) =>
        chip(a.nome, () => irPelaCena({ sala: a.sala, rack: a.rack, ...(a.item ? { item: a.item } : {}) }), t('dc.ui.fica', { sala: nomeDaSala(a.sala) })),
      ),
    );
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    const texto = campo.value.trim();
    if (texto) void perguntar(texto);
  };
  campo.addEventListener('focus', () => void itens().catch(() => {}), { once: true });
  const abrirBusca = (): void => {
    form.hidden = false;
    dizer(t('dc.ui.outraVez'), 'feliz');
    opcoes.replaceChildren(...sugestoes());
    campo.value = '';
    campo.focus();
  };
  const sugestoes = () =>
    t('dc.ui.sugestoes')
      .split('|')
      .map((s) => chip(s, () => void perguntar(s)));

  /** On the way to another room only the walk shows; the panel comes at the arrival, or at once for who uses the keyboard. */
  function anunciar(sala: SalaId): void {
    tela.dataset.viagem = 'true';
    dizer(t('dc.ui.vamos', { sala: nomeDaSala(sala) }), 'feliz');
  }

  function conversar(e: Estado): void {
    delete tela.dataset.viagem;
    delete tela.dataset.bravo;
    quem.textContent = 'SEK Bot';
    toques = 0;
    campo.value = '';
    form.hidden = e.nivel !== 'recepcao';
    fala.dataset.nivel = e.nivel === 'sala' && e.rack ? 'rack' : e.nivel;
    // In the lobby there is only turning around, to see the home page from behind.
    passos.hidden = e.nivel === 'sala' && !!e.rack;
    porId('dc-avancar').hidden = porId('dc-recuar').hidden = e.nivel === 'recepcao';
    if (e.nivel === 'recepcao') {
      dizer(t(jaFalou ? 'dc.ui.deVolta' : 'dc.ui.oi'), 'feliz');
      if (!jaFalou) cena?.acenar();
      opcoes.replaceChildren(...sugestoes());
    } else if (e.rack) {
      const i = e.racks.findIndex((r) => r.id === e.rack);
      const r = e.racks[i]!;
      const item = e.unidades?.find((u) => u.id === e.item);
      dizer(item ? t('dc.ui.noItem', { nome: item.nome }) : t('dc.ui.noRack', { nome: r.nome }));
      const vizinho = e.racks[(i + 1) % e.racks.length]!;
      opcoes.replaceChildren(
        ...(e.racks.length > 1 ? [chip(t('dc.ui.proximoRack', { nome: vizinho.nome }), () => irPelaCena({ sala: e.sala, rack: vizinho.id }))] : []),
        chip(t('dc.ui.outra'), abrirBusca),
      );
    } else {
      const proxima = SALAS[(SALAS.indexOf(e.sala) + 1) % SALAS.length]!;
      dizer(t(`dc.ui.fala.${e.sala}`), 'feliz');
      opcoes.replaceChildren(
        chip(t('dc.ui.outra'), abrirBusca),
        chip(t('dc.ui.proximaSala', { sala: nomeDaSala(proxima) }), () => irPelaCena({ sala: proxima })),
        chip(t('dc.ui.sair'), () => irPelaCena({})),
      );
    }
    jaFalou = true;
    cobrir();
  }

  // ---- guided tour: enters each room, walks to its end and goes on to the next ----
  const rotuloDaVisita = () => {
    visitar.hidden = !visita;
  };
  function pararVisita(): void {
    clearTimeout(espera);
    visita = undefined;
    rotuloDaVisita();
  }
  visitar.onclick = pararVisita;
  /** Asked at the panel of the SEK AI Bot, in any page, or by the bell. */
  function iniciarVisita(): void {
    if (!querCena) trocar.click();
    if (!cena) {
      visitaPedida = true;
      return;
    }
    if (visita || menosMovimento()) return;
    fecharSaude();
    if (parado) pausa.click();
    palco.scrollIntoView({ block: 'nearest' });
    visita = 'entrando';
    rotuloDaVisita();
    if (estado?.nivel === 'sala' && !estado.rack) seguirVisita();
    else irNaVisita(estado?.nivel === 'sala' ? estado.sala : SALAS[0]);
  }
  addEventListener('sek:visita', iniciarVisita);
  const endereco = new URL(location.href);
  if (endereco.searchParams.has('visita')) {
    visitaPedida = true;
    endereco.searchParams.delete('visita');
    history.replaceState(history.state, '', endereco);
  }

  // ---- the bell: offers the tour, and too many rings get the person thrown out ----
  function somDoSino(): void {
    try {
      const audio = new AudioContext();
      for (const [nota, forca] of [
        [2093, 0.09],
        [5274, 0.03],
      ] as const) {
        const o = audio.createOscillator();
        const g = audio.createGain();
        o.frequency.value = nota;
        g.gain.setValueAtTime(forca, audio.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 1.1);
        o.connect(g).connect(audio.destination);
        o.start();
        o.stop(audio.currentTime + 1.1);
      }
      setTimeout(() => void audio.close(), 1300);
    } catch {}
  }
  function tocarSino(): void {
    toques++;
    somDoSino();
    cena?.tocar();
    if (toques > 3) {
      expulsar();
      return;
    }
    const quieto = menosMovimento();
    dizer(t(quieto && toques === 1 ? 'dc.ui.outraVez' : `dc.ui.sino${toques}`), toques === 1 ? 'feliz' : 'serio');
    // The tour only starts when the person says yes.
    if (!quieto)
      opcoes.replaceChildren(
        chip(t('dc.ui.simVisita'), iniciarVisita),
        chip(t('dc.ui.naoVisita'), () => {
          toques = 0;
          abrirBusca();
        }),
      );
  }
  function expulsar(): void {
    form.hidden = passos.hidden = true;
    opcoes.replaceChildren();
    tela.dataset.bravo = 'true';
    dizer(t('dc.ui.bravo'), 'bravo');
    cena?.expulsar(
      () => {
        quem.textContent = t('dc.ui.guarda');
        linha.textContent = t('dc.ui.fora');
      },
      () => location.assign(paginaInicial),
    );
  }
  // Coming back by the button of the browser, the page starts over instead of showing its last instant.
  addEventListener('pageshow', (e) => {
    if (e.persisted && tela.dataset.bravo) location.reload();
  });
  function irNaVisita(sala: SalaId | undefined): void {
    visita = sala ? 'entrando' : undefined;
    rotuloDaVisita();
    irPelaCena(sala ? { sala } : {});
  }
  function seguirVisita(): void {
    if (!visita || estado?.nivel !== 'sala') return;
    clearTimeout(espera);
    if (visita === 'entrando') {
      visita = 'passeando';
      espera = window.setTimeout(() => cena?.passear(), 1400);
    } else {
      const sala = estado.sala;
      espera = window.setTimeout(() => irNaVisita(SALAS[SALAS.indexOf(sala) + 1]), 2600);
    }
  }

  // ---- what covers the scene ----
  const largo = matchMedia('(min-width: 56rem)');
  function cobrir(): void {
    const painel = moveis[1]!.no;
    if (!painel.hidden && estado?.nivel === 'sala' && estado.rack)
      return void (largo.matches
        ? cena?.cobrir(painel.offsetWidth + 16 - fala.offsetWidth * 0.55, 0)
        : cena?.cobrir(0, painel.offsetHeight + 8, hud.offsetTop + hud.offsetHeight));
    cena?.cobrir(0, fala.offsetHeight * (largo.matches ? 0.75 : 0.95));
  }
  const medida = new ResizeObserver(cobrir);
  medida.observe(fala);
  medida.observe(moveis[1]!.no);

  async function carregar(): Promise<void> {
    if (!temWebgl()) return semCena();
    try {
      const { criarCena } = await import('./renderer-3d');
      cena = criarCena(tela, porId('dc-veu'), {
        bot: t('dc.ui.assistente'),
        recepcao: t('dc.ui.recepcao'),
        campainha: t('dc.ui.campainha'),
        cartaz: t('dc.ui.cartaz'),
        painel: t('dc.ui.saude.titulo'),
        guarda: t('dc.ui.guarda'),
        voltar: t('dc.ui.sair'),
        inicio: {
          titulo: t('site.title'),
          sobre: t('site.tagline'),
          frase: t('home.lede'),
          busca: t('home.search.placeholder'),
          buscar: t('search.button'),
          nome: t('dc.ui.inicio'),
        },
        perdeu: () => semCena(),
        escolher(tipo, id) {
          pararVisita();
          if (tipo === 'bot') void abrirAssistente();
          else if (tipo === 'campainha') tocarSino();
          else if (tipo === 'painel') abrirSaude();
          else if (id === 'cartaz') {
            dizer(t('dc.ui.estrela'), 'feliz');
            open(host.dataset.repo, '_blank', 'noopener');
          } else if (tipo === 'segredo') abrirPassagem();
          else if (tipo === 'saida') irPelaCena({});
          else if (tipo === 'inicio') location.assign(paginaInicial);
          else if (tipo === 'porta') irPelaCena({ sala: id as SalaId });
          else if (estado?.nivel === 'sala') irPelaCena(tipo === 'rack' ? { sala: estado.sala, rack: id } : { sala: estado.sala, rack: estado.rack, item: id });
        },
        apontar(nome, x, y) {
          dica.hidden = !nome;
          if (!nome) return;
          dica.textContent = nome;
          dica.style.transform = `translate(${Math.min(x + 14, tela.clientWidth - dica.offsetWidth - 8)}px, ${Math.max(8, y - 34)}px)`;
        },
        andando(sim) {
          pular.hidden = !sim;
          if (!sim && tela.dataset.viagem && estado) conversar(estado);
          if (!sim) seguirVisita();
        },
      });
      const quieto = menosMovimento();
      pausa.hidden = quieto;
      cena.pausar(parado || quieto);
      if (estado) {
        // Before the walk, which stops where what is free of the stage shows the rack.
        cobrir();
        cena.mostrar(estado, !quieto);
        conversar(estado);
      }
      cena.acenar();
      tela.dataset.pronta = 'true';
      if (visitaPedida) iniciarVisita();
    } catch (e) {
      semCena(e);
    }
  }

  function pedirCena(): void {
    if (pedida) return;
    pedida = true;
    void carregar();
  }

  trocar.hidden = false;
  botao();
  rotuloDaVisita();
  trocar.onclick = () => {
    pararVisita();
    querCena = !querCena;
    lembrar(querCena ? '3d' : 'lista');
    botao();
    if (querCena && !cena) pedirCena();
    else if (querCena && estado) cena?.mostrar(estado, false);
  };
  /** Name and icon of a button that has two states. */
  const rotular = (b: HTMLButtonElement, ligado: boolean, sim: string, nao: string): void => {
    b.dataset.ligado = String(ligado);
    b.title = t(ligado ? sim : nao);
    b.setAttribute('aria-label', b.title);
  };
  pausa.onclick = () => {
    parado = !parado;
    if (parado) pararVisita();
    rotular(pausa, parado, 'dc.ui.retomar', 'dc.ui.pausar');
    cena?.pausar(parado);
  };
  pular.onclick = () => cena?.pular();
  const mover = (id: string, fazer: () => void) => {
    porId(id).onclick = () => {
      pararVisita();
      fazer();
    };
  };
  const volta = () => (estado?.nivel === 'recepcao' ? Math.PI / 2 : Math.PI / 4);
  mover('dc-avancar', () => cena?.andar(1));
  mover('dc-recuar', () => cena?.andar(-1));
  mover('dc-esquerda', () => cena?.virar(volta()));
  mover('dc-direita', () => cena?.virar(-volta()));
  cheia.hidden = !document.fullscreenEnabled;
  cheia.onclick = () => void (document.fullscreenElement ? document.exitFullscreen() : tela.requestFullscreen()).catch(() => {});
  document.addEventListener('fullscreenchange', () => {
    rotular(cheia, !!document.fullscreenElement, 'dc.ui.sairDaTelaCheia', 'dc.ui.telaCheia');
  });
  return {
    mostrar(novo: Estado): void {
      fecharSaude();
      const outraSala = novo.nivel === 'sala' && !!estado && !(estado.nivel === 'sala' && estado.sala === novo.sala);
      estado = novo;
      if (visita && (novo.nivel !== 'sala' || novo.rack)) pararVisita();
      if (cena) {
        cobrir();
        cena.mostrar(novo, !menosMovimento());
        conversar(novo);
        if (outraSala && !parado && !menosMovimento()) anunciar(novo.sala);
      } else if (querCena && falha.hidden) pedirCena();
    },
    /** True once when the step was taken in the stage, so the page keeps it in view. */
    daCena(): boolean {
      const v = veioDaCena;
      veioDaCena = false;
      return v;
    },
    fala,
    /** Whether the scene is open, to bring it into view. */
    aberto: (): boolean => querCena && !!falha.hidden,
    palco,
  };
}
