// SPDX-License-Identifier: MIT
// First person view of the data center. The only entry to three.js of the page, loaded on demand. The camera walks at eye height by
// the route of lib/experience/datacenter/planta; the bot goes ahead showing the way.
import {
  type BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  Fog,
  Group,
  HalfFloatType,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  NeutralToneMapping,
  type Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { giroDaPinca, limitar, type Moldura, moldura, SOBE, ZOOM } from '@lib/experience/datacenter/olhar';
import {
  ATRIO,
  caminhoAtePorta,
  type Celula,
  celulas,
  CHEGADA,
  ENTRADA_DA_SALA,
  FRENTE,
  type Parada,
  paradaDaPorta,
  paradaDoCorredorDaSala,
  paradaDoRack,
  type Ponto,
  PORTA,
  portaDoCorredor,
  RACK,
  RECEPCAO,
} from '@lib/experience/datacenter/planta';
import { type Cenario, ID_DA_CAMPAINHA, ID_DA_SAIDA, ID_DO_PAINEL, montarPredio, montarSalao, type Predio, type Salao, SINO } from './cenario';
import { criarMateriais } from './oficina';
import type { Cena, Destino, Estado, Saida } from './renderer';
import { criarRobo, type Robo } from './robo';
import { TEMAS } from './salas';
import { criarTelas, escrever } from './telas';

interface Olhar {
  x: number;
  y: number;
  z: number;
  /** Turn around y (0 looks at -z) and up or down. */
  giro: number;
  sobe: number;
}
interface Passo {
  dura: number;
  /** `k` from 0 to 1. */
  faz?(k: number): void;
  /** Runs once when the step is over, also when skipped. */
  fim?(): void;
  comeca?(): void;
}

const suave = (k: number): number => k * k * (3 - 2 * k);
const perto = (a: number, b: number): number => a + Math.atan2(Math.sin(b - a), Math.cos(b - a));
const para = (p: Parada): Olhar => {
  const dx = p.olha.x - p.x;
  const dy = p.olha.y - p.y;
  const dz = p.olha.z - p.z;
  return { x: p.x, y: p.y, z: p.z, giro: Math.atan2(-dx, -dz), sobe: Math.atan2(dy, Math.hypot(dx, dz)) };
};
const naFrente = (o: Olhar, frente: number, direita: number, y: number): Vector3 =>
  new Vector3(o.x - Math.sin(o.giro) * frente + Math.cos(o.giro) * direita, y, o.z - Math.cos(o.giro) * frente - Math.sin(o.giro) * direita);

/** Throws when the browser has no WebGL. */
export function criarCena(host: HTMLElement, veu: HTMLElement, saida: Saida): Cena {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.info.autoReset = false;
  const cena = new Scene();
  const neblina = new Fog(0, 8, 40);
  cena.fog = neblina;
  cena.background = new Color();
  const pm = new PMREMGenerator(renderer);
  const ambiente = pm.fromScene(new RoomEnvironment(), 0.04);
  pm.dispose();
  cena.environment = ambiente.texture;
  const camera = new PerspectiveCamera(60, 1, 0.05, 90);
  camera.rotation.order = 'YXZ';
  const geral = new HemisphereLight(0xffffff, 0x404858, 1);
  // The light that walks with the person, one ahead with the color of the room, and one at the back.
  const minha = new PointLight(0xfff1e0, 9, 11, 1.6);
  const adiante = new PointLight(0xffffff, 9, 14, 1.5);
  cena.add(geral, minha, adiante);

  const materiais = criarMateriais();
  const telas = criarTelas();
  const robo = criarRobo();
  cena.add(robo.corpo);
  // Soft light on the floor under the bot.
  const mancha = document.createElement('canvas');
  mancha.width = mancha.height = 64;
  const cm = mancha.getContext('2d')!;
  const g = cm.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(120,200,255,0.75)');
  g.addColorStop(1, 'rgba(120,200,255,0)');
  cm.fillStyle = g;
  cm.fillRect(0, 0, 64, 64);
  const chao = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: new CanvasTexture(mancha), transparent: true, depthWrite: false, opacity: 0.3 }));
  chao.rotation.x = -Math.PI / 2;
  cena.add(chao);
  // The same soft light, golden, flashes when the bell rings.
  const clarao = new Mesh(chao.geometry, (chao.material as MeshBasicMaterial).clone());
  (clarao.material as MeshBasicMaterial).color.setRGB(2.4, 1.5, 0.5);
  clarao.position.set(SINO.x, SINO.y, SINO.z + 0.12);
  clarao.visible = false;
  cena.add(clarao);
  let toque = 0;
  /** Security bot: only made when it is called. */
  let guarda: Robo | undefined;
  const guardaVai = new Vector3();
  let expulsando = false;
  let fora = 0;

  // Front of the rack with the names of the items.
  const frente = new Group();
  frente.visible = false;
  cena.add(frente);
  const papel = document.createElement('canvas');
  papel.width = 1024;
  papel.height = Math.round((1024 * FRENTE.altura) / FRENTE.largura);
  const nomes = new CanvasTexture(papel);
  nomes.colorSpace = SRGBColorSpace;
  nomes.anisotropy = 8;
  const folha = new Mesh(new PlaneGeometry(FRENTE.largura, FRENTE.altura), new MeshBasicMaterial({ map: nomes, transparent: true, toneMapped: false }));
  folha.position.set(0, FRENTE.base + FRENTE.altura / 2, 0.075);
  const papelDoItem = document.createElement('canvas');
  papelDoItem.width = 640;
  papelDoItem.height = 256;
  const nomeDoItem = new CanvasTexture(papelDoItem);
  nomeDoItem.colorSpace = SRGBColorSpace;
  const gaveta = new Mesh(new PlaneGeometry(1, 0.4), new MeshBasicMaterial({ map: nomeDoItem, transparent: true, toneMapped: false }));
  gaveta.visible = false;
  frente.add(folha, gaveta);

  // ---- quality: bloom only where it runs well; a slow device loses it, and then sharpness ----
  const alvoDaTela = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, alvoDaTela);
  const brilho = new UnrealBloomPass(new Vector2(256, 256), 0.3, 0.45, 1.15);
  composer.addPass(new RenderPass(cena, camera));
  composer.addPass(brilho);
  composer.addPass(new OutputPass());
  // A browser drawing without a graphics card starts at the lightest level.
  const gl = renderer.getContext();
  const placa = String(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER));
  let nivel = /swiftshader|llvmpipe|software|basic render/i.test(placa) ? 0 : matchMedia('(pointer: coarse)').matches ? 1 : 2;
  let lentos = 0;

  let predio: Predio | undefined;
  let salao: Salao | undefined;
  let lugar: Cenario | undefined;
  let salaMontada: string | undefined;
  let estado: Estado | undefined;
  let eu: Olhar = para(CHEGADA);
  /** What the person added to the view by dragging and with two fingers. */
  const desvio = { giro: 0, sobe: 0, zoom: 1, alvoGiro: 0, alvoSobe: 0, alvoZoom: 1 };
  const olharReto = (): void => {
    desvio.alvoGiro = desvio.alvoSobe = 0;
    desvio.alvoZoom = 1;
  };
  /** With the panel below the scene, how it shows the rack the person stands in front of. */
  let quadroDoRack: Moldura | undefined;
  let passos: Passo[] = [];
  let atual: { p: Passo; t: number } | undefined;
  let andava = false;
  let celulasDoRack: Celula[] = [];
  /** Neural networks of the place: secret passages to the 3D map of the kit. */
  let segredos: Object3D[] = [];
  let parado = false;
  let anima = true;
  let visivel = true;
  let quadro = 0;
  let antes = 0;
  let relogio = 1;
  let largura = 1;
  let altura = 1;
  const coberto = { x: 0, y: 0, alvoX: 0, alvoY: 0, topo: 0, base: 0 };
  const roboVai = new Vector3(0, 1.3, -1.1);
  let velocidade = 0;

  // ---- places ----
  function por(novo: Cenario): void {
    if (lugar) cena.remove(lugar.grupo);
    lugar = novo;
    cena.add(novo.grupo);
    (cena.background as Color).set(novo.longe);
    neblina.color.set(novo.longe);
    neblina.near = 9;
    neblina.far = 46;
    geral.groundColor.set(novo.claridade > 1 ? 0x9aa8bd : 0x454d5e);
    geral.intensity = novo.claridade * 1.1;
    cena.environmentIntensity = 0.26 * novo.claridade;
    minha.intensity = 5 * novo.claridade;
    adiante.color.set(novo.cor).lerp(new Color(0xffffff), 0.55);
    segredos = [];
    for (const parte of novo.grupo.children)
      if (parte.name !== 'espelho')
        parte.traverse((o) => {
          if (o.userData.segredo) segredos.push(o);
        });
  }
  function irAoPredio(portas: readonly Destino[]): Predio {
    if (salao) {
      const velho = salao;
      salao = undefined;
      salaMontada = undefined;
      predio = montarPredio(materiais, telas, portas, saida.inicio, host.clientWidth < host.clientHeight);
      por(predio);
      velho.soltar();
    } else if (!predio) por((predio = montarPredio(materiais, telas, portas, saida.inicio, host.clientWidth < host.clientHeight)));
    frente.visible = false;
    return predio!;
  }
  function irASala(e: Extract<Estado, { nivel: 'sala' }>): Salao {
    if (salao && salaMontada === e.sala) return salao;
    const velho = lugar;
    salao = montarSalao(materiais, telas, e.sala, e.racks, saida.recepcao);
    salaMontada = e.sala;
    predio = undefined;
    por(salao);
    velho?.soltar();
    frente.visible = false;
    return salao;
  }

  // ---- steps ----
  const correr = (p: Passo): void => {
    passos.push(p);
  };
  const veuEm = (v: number) => {
    veu.style.opacity = String(v);
  };
  const escurecer = (dura = 0.32): Passo => ({ dura, faz: veuEm, fim: () => veuEm(1) });
  const clarear = (dura = 0.45): Passo => ({ dura, faz: (k) => veuEm(1 - k), fim: () => veuEm(0) });

  /** Walk by the points. The person looks where they go, and at the end turns to what the stop shows. */
  function andar(pontos: () => readonly Ponto[], fim: Olhar, opcoes: { ritmo?: number; seguir?: boolean; robo?: boolean; calma?: boolean } = {}): Passo {
    let de: Olhar;
    let curva: CatmullRomCurve3 | undefined;
    const p: Passo = {
      dura: 1,
      comeca() {
        de = { ...eu };
        const v = [new Vector3(de.x, 0, de.z)];
        for (const { x, z } of [...pontos(), fim]) if (v.at(-1)!.distanceTo(new Vector3(x, 0, z)) > 0.15) v.push(new Vector3(x, 0, z));
        curva = v.length > 1 ? new CatmullRomCurve3(v, false, 'centripetal') : undefined;
        const m = curva?.getLength() ?? 0;
        p.dura = opcoes.ritmo ? Math.max(1, m / opcoes.ritmo) : Math.min(4.4, 0.8 + m * 0.16) * (opcoes.calma ? 1.9 : 1);
        robo.apontar(!!opcoes.robo && m > 3);
      },
      faz(k) {
        const s = opcoes.ritmo ? k : suave(k);
        const onde = curva?.getPointAt(s) ?? new Vector3(fim.x, 0, fim.z);
        const m = curva?.getLength() ?? 0;
        eu.x = onde.x;
        eu.z = onde.z;
        eu.y = de.y + (fim.y - de.y) * s + Math.sin(s * m * 4.4) * Math.min(0.018, m * 0.004) * Math.sin(Math.PI * k);
        const final = perto(de.giro, fim.giro);
        let giro = de.giro + (final - de.giro) * s;
        if (curva && opcoes.seguir) {
          const t = curva.getTangentAt(Math.min(1, s + 0.02));
          const rumo = perto(de.giro, Math.atan2(-t.x, -t.z));
          const entra = suave(Math.min(1, k / 0.22));
          const sai = suave(Math.max(0, (k - 0.72) / 0.28));
          giro = de.giro + (rumo - de.giro) * entra;
          giro += (perto(giro, fim.giro) - giro) * sai;
          if (opcoes.robo && k < 0.9) {
            // Well ahead and a little to the side, so the way stays in view.
            const la = Math.min(1, s + 5.4 / Math.max(5.4, m));
            const d = curva.getTangentAt(la);
            roboVai.copy(curva.getPointAt(la)).add(new Vector3(-d.z * 0.75, 1.3, d.x * 0.75));
          }
        }
        eu.giro = giro;
        eu.sobe = de.sobe + (fim.sobe - de.sobe) * s;
      },
      fim() {
        eu = { ...fim };
        robo.apontar(false);
        roboAoLado(fim);
      },
    };
    return p;
  }

  const noRack = () => estado?.nivel === 'sala' && !!estado.rack;
  function roboAoLado(o: Olhar): void {
    if (!salao) return void roboVai.set(0, 1.42, -0.95);
    const largo = largura / altura > 1;
    if (noRack() && quadroDoRack) {
      const { frente: f, direita, sobe } = quadroDoRack.robo;
      roboVai.copy(naFrente(o, f, direita, o.y + Math.tan(o.sobe) * f + sobe));
    } else if (noRack()) roboVai.copy(naFrente(o, 2, largo ? 1.55 : 0.75, largo ? 1.22 : 1.9));
    else roboVai.copy(naFrente(o, 3.7, largo ? 1.75 : 0.4, 1.1));
  }

  function abrirPorta(qual: () => Object3D | undefined): Passo {
    let f: Object3D | undefined;
    let x = 0;
    return {
      dura: 1,
      comeca() {
        f = qual();
        x = f?.position.x ?? 0;
      },
      faz(k) {
        if (f) f.position.x = x + suave(k) * PORTA.largura * 0.97;
      },
    };
  }

  /** Out by the door the person came in, when they are near it. From deep in the room, the way back is only a cut. */
  function sairPelaPorta(): void {
    if (eu.z < -7) return;
    const parada = andar(() => [], { x: 0, y: RECEPCAO.y, z: 0.2, giro: Math.PI, sobe: 0 });
    const fim = parada.fim!;
    parada.fim = () => {
      fim();
      roboVai.set(-1.9, 1.2, 1.2);
    };
    correr(parada);
    correr(abrirPorta(() => salao?.porta));
    correr(andar(() => [], { x: 0, y: RECEPCAO.y, z: 1.7, giro: Math.PI, sobe: 0 }));
  }

  /** From wherever the person is to the door of a room and through it. */
  function entrarPelaPorta(e: Extract<Estado, { nivel: 'sala' }>): void {
    const i = e.portas.findIndex((p) => p.id === e.sala);
    const porta = portaDoCorredor(i);
    const parada = para(paradaDaPorta(i));
    const noCorredor = eu.z < -4;
    correr(
      andar(
        () =>
          noCorredor
            ? [
                { x: 0, z: eu.z + (porta.z - eu.z) * 0.3 },
                { x: 0, z: eu.z + (porta.z - eu.z) * 0.75 },
              ]
            : caminhoAtePorta(i).slice(1),
        parada,
        { seguir: true, robo: true, calma: true },
      ),
    );
    correr(abrirPorta(() => predio?.portas.get(e.sala)?.folha));
    const dentro = { ...parada, x: porta.x - porta.lado * 0.2 };
    const passa = andar(() => [], dentro, { calma: true });
    const faz = passa.faz!;
    passa.faz = (k) => {
      faz(k);
      veuEm(Math.max(0, k * 1.5 - 0.5));
    };
    correr(passa);
    correr({ dura: 0, fim: () => veuEm(1) });
  }

  function chegarNaSala(e: Extract<Estado, { nivel: 'sala' }>): void {
    correr({
      dura: 0,
      fim() {
        irASala(e);
        eu = { ...para(ENTRADA_DA_SALA), z: 0.2 };
        robo.corpo.position.set(0.5, 1.35, -2.4);
        roboAoLado(eu);
      },
    });
    correr(clarear());
  }

  function mostrar(novo: Estado, animar: boolean): void {
    const velho = estado;
    estado = novo;
    expulsando = false;
    clearTimeout(fora);
    if (guarda) guarda.corpo.visible = false;
    portasNoPiso(true);
    anima = animar && !parado;
    // A walk under way is dropped where it is; a half closed veil opens at the end of the new one.
    passos = [];
    if (atual) atual = undefined;
    veuEm(0);
    // The walk starts from where the person is looking, after any number of turns.
    eu.giro = perto(0, eu.giro + desvio.giro);
    desvio.giro = 0;
    olharReto();
    robo.apontar(false);

    if (novo.nivel === 'recepcao') {
      if (velho?.nivel === 'sala' && salao) {
        const i = novo.portas.findIndex((p) => p.id === velho.sala);
        sairPelaPorta();
        correr(escurecer());
        correr({
          dura: 0,
          fim() {
            irAoPredio(novo.portas);
            const p = portaDoCorredor(i);
            eu = { ...para(paradaDaPorta(i)), giro: Math.PI + p.lado * 0.4 };
            robo.corpo.position.set(0, 1.35, eu.z + 2);
          },
        });
        correr(clarear());
        // Arrives behind the counter line and goes around it, to be in front of the bot again.
        correr(andar(() => caminhoAtePorta(i).slice(1, -1).reverse(), para(RECEPCAO), { seguir: true }));
      } else {
        const primeira = !predio;
        irAoPredio(novo.portas);
        roboVai.set(0, 1.42, -0.95);
        if (primeira) robo.corpo.position.copy(roboVai);
        correr(andar(() => [], para(RECEPCAO)));
      }
    } else {
      const muda = salaMontada !== novo.sala;
      if (muda && !velho) {
        chegarNaSala(novo);
      } else if (muda) {
        if (salao && velho?.nivel === 'sala') {
          const i = novo.portas.findIndex((p) => p.id === velho.sala);
          correr(escurecer());
          correr({
            dura: 0,
            fim() {
              irAoPredio(novo.portas);
              eu = {
                ...para(paradaDaPorta(i)),
                giro: portaDoCorredor(i).z > portaDoCorredor(novo.portas.findIndex((p) => p.id === novo.sala)).z ? 0 : Math.PI,
              };
              robo.corpo.position.copy(naFrente(eu, 2, 0.4, 1.35));
            },
          });
          correr(clarear(0.3));
        }
        entrarPelaPorta(novo);
        chegarNaSala(novo);
      }
      correr({ dura: 0, fim: () => dentroDaSala(novo) });
    }
    if (!anima) terminar();
    pedir();
  }

  /** The last stretch: from the hall to the rack, to a drawer, or back to the middle of the hall. */
  function dentroDaSala(e: Extract<Estado, { nivel: 'sala' }>): void {
    const s = irASala(e);
    const i = e.rack ? s.racks.get(e.rack) : undefined;
    if (i === undefined) {
      frente.visible = false;
      const novo = eu.z > -0.5;
      const o = para(paradaDoCorredorDaSala(novo ? -2 : eu.z, s.planta.comprimento));
      // Enters looking a little at the first bay, on the left.
      correr(andar(() => [], novo ? { ...o, giro: 0.2 } : o));
      return;
    }
    const r = s.planta.racks[i]!;
    const estreito = largura / altura < 1;
    const parada = paradaDoRack(r);
    if (!estreito) parada.x += r.lado * 0.2;
    const o = para(parada);
    quadroDoRack = coberto.topo ? moldura({ largura, altura, topo: coberto.topo, base: coberto.base, fov: abertura() }, !!e.item) : undefined;
    porNomes(e, r, i);
    const cel = e.item ? celulasDoRack[e.unidades?.findIndex((u) => u.id === e.item) ?? -1] : undefined;
    if (cel) {
      const f = r.x - r.lado * (RACK.profundidade / 2);
      o.x = f - r.lado * (quadroDoRack?.longe ?? (estreito ? 1.7 : 1.45));
      o.y = Math.max(0.85, Math.min(1.75, cel.y + 0.12));
      // The local x of the front runs along z, mirrored on the right wall.
      const z = r.z + r.lado * cel.x;
      o.z = z;
      o.sobe = Math.atan2(cel.y - o.y, 1.5);
    }
    if (quadroDoRack) {
      if (!cel) {
        o.x = r.x - r.lado * (RACK.profundidade / 2 + quadroDoRack.longe);
        o.y = RACK.altura / 2 + 0.05;
        o.sobe = 0;
      }
      const aoLado = naFrente(o, 0, quadroDoRack.passo, o.y);
      o.x = aoLado.x;
      o.z = aoLado.z;
    }
    const longe = Math.abs(eu.z - r.z);
    const rumo = Math.sign(r.z - eu.z);
    correr(
      andar(
        () =>
          longe > 2.2
            ? [
                { x: 0, z: eu.z + rumo * 1.1 },
                { x: 0, z: r.z - rumo * 1.1 },
              ]
            : [],
        o,
        { seguir: longe > 5, robo: longe > 5 },
      ),
    );
  }

  /** The stage or what covers it changed: who stands in front of a rack steps to where it fits again. */
  function reenquadrar(): void {
    if (!noRack() || !salao || expulsando || atual || passos.length || (!quadroDoRack && !coberto.topo)) return;
    dentroDaSala(estado as Extract<Estado, { nivel: 'sala' }>);
    if (!anima) terminar();
  }

  /** Names over the drawers of the rack the person stands in front of. */
  function porNomes(e: Extract<Estado, { nivel: 'sala' }>, r: { x: number; z: number; lado: number }, i: number): void {
    const itens = e.racks[i]!.itens;
    celulasDoRack = celulas(itens, TEMAS[e.sala].aspecto);
    frente.position.set(r.x - r.lado * (RACK.profundidade / 2), 0, r.z);
    frente.rotation.y = -r.lado * (Math.PI / 2);
    frente.visible = !!e.unidades;
    gaveta.visible = false;
    if (!e.unidades) return;
    const c = papel.getContext('2d')!;
    const k = 1024 / FRENTE.largura;
    c.clearRect(0, 0, papel.width, papel.height);
    c.textAlign = 'center';
    const cor = `#${new Color(TEMAS[e.sala].cor).getHexString()}`;
    e.unidades.forEach((u, n) => {
      const cel = celulasDoRack[n];
      if (!cel) return;
      const l = cel.largura * k;
      const a = cel.altura * k;
      const x = (cel.x + FRENTE.largura / 2) * k;
      const y = (FRENTE.base + FRENTE.altura - cel.y) * k;
      const lp = l * 0.9;
      const ap = Math.min(a * 0.62, 120);
      c.fillStyle = 'rgba(8, 11, 24, 0.95)';
      c.strokeStyle = cor;
      c.lineWidth = u.id === e.item ? 8 : 2.5;
      c.beginPath();
      c.roundRect(x - lp / 2, y - ap / 2, lp, ap, Math.min(14, ap / 4));
      c.fill();
      c.stroke();
      c.fillStyle = '#ffffff';
      escrever(c, u.nome, x, y, lp - 18, ap - 12, 46, 3, 600);
    });
    nomes.needsUpdate = true;
    const n = e.unidades.findIndex((u) => u.id === e.item);
    const cel = celulasDoRack[n];
    if (!cel) return;
    // The chosen one comes out of the rack.
    const ci = papelDoItem.getContext('2d')!;
    ci.clearRect(0, 0, 640, 256);
    ci.textAlign = 'center';
    ci.fillStyle = 'rgba(8, 11, 24, 0.94)';
    ci.strokeStyle = cor;
    ci.lineWidth = 8;
    ci.beginPath();
    ci.roundRect(6, 6, 628, 244, 34);
    ci.fill();
    ci.stroke();
    ci.fillStyle = '#ffffff';
    escrever(ci, e.unidades[n]!.nome, 320, 130, 560, 200, 84, 2, 750);
    nomeDoItem.needsUpdate = true;
    gaveta.userData = { x: cel.x, y: cel.y, k: 0 };
    gaveta.visible = true;
  }

  /** With two bots in view, the reflection of the doors of the corridor gives them its draw calls. */
  function portasNoPiso(sim: boolean): void {
    for (const p of predio?.grupo.getObjectByName('espelho')?.children ?? []) if (p instanceof Group && !p.userData.fica) p.visible = sim;
  }
  /** Anger at the counter, the guard comes from the side, turns the person around and walks them out through the glass of the home page. */
  function expulsar(chegou: () => void, saiu: () => void): void {
    if (expulsando || !predio) return;
    guarda ??= criarRobo(saida.guarda.slice(0, 3).toUpperCase());
    guarda.humor('serio');
    guarda.corpo.scale.setScalar(1.3);
    guarda.corpo.position.set(5, 1.5, 0.6);
    guarda.corpo.visible = true;
    cena.add(guarda.corpo);
    guardaVai.copy(guarda.corpo.position);
    expulsando = true;
    portasNoPiso(false);
    olharReto();
    roboVai.set(0, 1.5, -0.5);
    const entra = (): void => {
      guardaVai.set(1.2, 1.3, 1.5);
    };
    if (!anima) {
      entra();
      chegou();
      fora = window.setTimeout(saiu, 3200);
      pedir();
      return;
    }
    const aoLado = (): void => {
      guardaVai.copy(naFrente(eu, 3.3, 2.3, 1.3));
      guardaVai.z = Math.min(ATRIO.frente - 0.9, guardaVai.z);
    };
    correr({ dura: 2 });
    correr({ dura: 1.1, comeca: entra });
    correr({
      dura: 2.6,
      comeca() {
        chegou();
        guarda?.falar(2.2);
      },
      fim: () => guarda?.apontar(true),
    });
    const vira = andar(() => [], { x: 0, y: RECEPCAO.y, z: RECEPCAO.z, giro: Math.PI, sobe: 0.05 });
    const sai = andar(() => [], { x: 0, y: RECEPCAO.y + 0.3, z: ATRIO.frente - 0.6, giro: Math.PI, sobe: 0.12 });
    for (const p of [vira, sai]) {
      const faz = p.faz!;
      p.faz = (k) => {
        faz(k);
        aoLado();
        if (p === sai) veuEm(Math.max(0, k * 2 - 1));
      };
    }
    correr(vira);
    correr(sai);
    correr({
      dura: 0,
      fim() {
        veuEm(1);
        saiu();
      },
    });
    pedir();
  }

  function olharPainel(chegou: () => void, animar: boolean): void {
    terminar();
    const tela = lugar?.alvos.find((a) => a.userData.id === ID_DO_PAINEL);
    if (tela && !expulsando) {
      anima = animar && !parado;
      eu.giro = perto(0, eu.giro + desvio.giro);
      desvio.giro = 0;
      olharReto();
      const { x, y, z } = tela.position;
      const { width, height } = (tela.geometry as BoxGeometry).parameters;
      const longe = Math.max(height, width / camera.aspect) / 2 / Math.tan((camera.fov * Math.PI) / 360);
      correr(andar(() => [], { x, y, z: z + longe, giro: 0, sobe: 0 }));
    }
    correr({ dura: 0, fim: chegou });
    if (!anima || !tela) terminar();
    pedir();
  }

  function terminar(): void {
    if (atual) {
      atual.p.faz?.(1);
      atual.p.fim?.();
      atual = undefined;
    }
    // A step may add others.
    for (let n = 0; passos.length && n < 60; n++) {
      const p = passos.shift()!;
      p.comeca?.();
      p.faz?.(1);
      p.fim?.();
    }
    robo.corpo.position.copy(roboVai);
  }

  // ---- drawing ----
  function caminhar(dt: number): void {
    let resta = dt;
    for (let n = 0; n < 20; n++) {
      if (!atual) {
        const p = passos.shift();
        if (!p) break;
        p.comeca?.();
        atual = { p, t: 0 };
      }
      const { p } = atual;
      atual.t += resta;
      const k = p.dura ? Math.min(1, atual.t / p.dura) : 1;
      p.faz?.(k);
      if (k < 1) break;
      resta = Math.max(0, atual.t - p.dura);
      atual = undefined;
      p.fim?.();
    }
    const anda = !!atual || passos.length > 0;
    if (anda !== andava) saida.andando((andava = anda));
  }

  const naTela = new Vector3();
  const alvoDoOlhar = new Vector3();
  const passada = new Vector3();
  function moverRobo(dt: number): void {
    const corpo = robo.corpo;
    passada.copy(corpo.position);
    corpo.position.lerp(roboVai, 1 - Math.exp(-dt * (andava ? 5 : 3.2)));
    const v = passada.sub(corpo.position).length() / Math.max(dt, 0.001);
    velocidade += (v - velocidade) * Math.min(1, dt * 6);
    const olhaPra = velocidade > 0.9 ? Math.atan2(-passada.x, -passada.z) : Math.atan2(eu.x - corpo.position.x, eu.z - corpo.position.z);
    corpo.rotation.y += (perto(corpo.rotation.y, olhaPra) - corpo.rotation.y) * Math.min(1, dt * 5);
    const cabe = salao ? (noRack() && !andava ? (quadroDoRack?.robo.escala ?? 0.68) : 1.05) : andava && estado?.nivel === 'sala' ? 1.05 : 1.45;
    corpo.scale.setScalar(corpo.scale.x + (cabe - corpo.scale.x) * Math.min(1, dt * 4));
    robo.olhar(alvoDoOlhar.set(eu.x, eu.y, eu.z));
    robo.atualizar(relogio, dt, velocidade);
    chao.position.set(corpo.position.x, 0.02, corpo.position.z);
    if (guarda?.corpo.visible) {
      const g = guarda.corpo;
      g.position.lerp(guardaVai, 1 - Math.exp(-dt * 4));
      g.rotation.y = Math.atan2(eu.x - g.position.x, eu.z - g.position.z);
      guarda.olhar(alvoDoOlhar);
      guarda.atualizar(relogio, dt, 0);
    }
  }

  const abertura = (): number => (largura / altura < 1 ? 74 : 60);
  function enquadrar(): void {
    coberto.x += (coberto.alvoX - coberto.x) * 0.16;
    coberto.y += (coberto.alvoY - coberto.y) * 0.16;
    if (!anima) {
      coberto.x = coberto.alvoX;
      coberto.y = coberto.alvoY;
    }
    camera.aspect = largura / altura;
    camera.fov = abertura();
    camera.zoom = desvio.zoom;
    if (Math.abs(coberto.x) + Math.abs(coberto.y) > 1) camera.setViewOffset(largura, altura, -coberto.x / 2, coberto.y / 2, largura, altura);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }

  function pintar(dt: number): void {
    desvio.giro += (desvio.alvoGiro - desvio.giro) * Math.min(1, dt * 9);
    desvio.sobe += (desvio.alvoSobe - desvio.sobe) * Math.min(1, dt * 9);
    desvio.zoom += (desvio.alvoZoom - desvio.zoom) * Math.min(1, dt * 9);
    if (!anima) {
      desvio.giro = desvio.alvoGiro;
      desvio.sobe = desvio.alvoSobe;
      desvio.zoom = desvio.alvoZoom;
    }
    enquadrar();
    // Breathing keeps the view alive without moving it.
    const respira = anima && !andava ? Math.sin(relogio * 1.1) * 0.006 : 0;
    camera.position.set(eu.x, eu.y + respira, eu.z);
    camera.rotation.set(eu.sobe + desvio.sobe, eu.giro + desvio.giro, 0);
    camera.updateMatrixWorld();
    const teto = (lugar?.teto ?? 4) - 0.6;
    minha.position.set(eu.x, Math.min(teto, 2.7), eu.z);
    adiante.position.copy(naFrente(eu, 5, 0, teto));
    if (gaveta.visible) {
      const u = gaveta.userData as { x: number; y: number; k: number };
      u.k = anima ? Math.min(1, u.k + dt * 1.6) : 1;
      gaveta.position.set(u.x, u.y, 0.09 + suave(u.k) * 0.22);
      gaveta.scale.setScalar(0.32 + suave(u.k) * 0.16);
    }
    toque = Math.max(0, toque - dt * 2.2);
    clarao.visible = toque > 0 && !!predio;
    (clarao.material as MeshBasicMaterial).opacity = toque;
    clarao.scale.setScalar(1.5 - toque * 0.9);
    for (const v of lugar?.vivos ?? []) v(relogio);
    const espelho = lugar?.grupo.getObjectByName('espelho');
    if (espelho) espelho.visible = nivel > 0;
    if (nivel > 0) lugar?.refletir();
    telas.animar(relogio);
    renderer.info.reset();
    if (nivel === 2) composer.render(dt);
    else renderer.render(cena, camera);
    host.dataset.desenhos = String(renderer.info.render.calls);
    host.dataset.olhar = [desvio.giro, desvio.sobe, desvio.zoom].map((v) => v.toFixed(3)).join(' ');
    naTela.copy(robo.corpo.position).project(camera);
    host.dataset.robo = `${Math.round(((naTela.x + 1) / 2) * largura)} ${Math.round(((1 - naTela.y) / 2) * altura)}`;
  }

  const qualidade = (): void => {
    const px = Math.min(devicePixelRatio, nivel === 2 ? 2 : nivel === 1 ? 1.5 : 0.6);
    renderer.setPixelRatio(px);
    renderer.setSize(largura, altura, false);
    composer.setPixelRatio(px);
    composer.setSize(largura, altura);
  };

  function laco(agora: number): void {
    quadro = 0;
    if (!visivel || document.hidden || !estado) {
      antes = 0;
      return;
    }
    const passou = antes ? (agora - antes) / 1000 : 0.016;
    // Standing still, thirty frames a second are enough.
    const gira = Math.abs(desvio.alvoGiro - desvio.giro) + Math.abs(desvio.alvoSobe - desvio.sobe) + Math.abs(desvio.alvoZoom - desvio.zoom);
    if (antes && !andava && anima && passou < 0.03 && gira < 0.001) {
      quadro = requestAnimationFrame(laco);
      return;
    }
    antes = agora;
    const dt = Math.min(0.1, passou);
    if (anima) relogio += dt;
    // A slow device walks with fewer frames, not in slow motion.
    caminhar(Math.min(0.4, passou));
    moverRobo(anima ? dt : 10);
    // Changing the size clears the picture, so it comes before drawing.
    if (passou > 0.055) {
      lentos += passou > 0.2 ? 5 : 1;
      if (lentos > 14 && nivel > 0) {
        nivel--;
        lentos = 0;
        qualidade();
      }
    } else lentos = Math.max(0, lentos - 1);
    pintar(dt);
    if (anima) quadro = requestAnimationFrame(laco);
    else antes = 0;
  }
  function pedir(): void {
    quadro ||= requestAnimationFrame(laco);
  }

  // ---- pointer: drag looks around, click goes ----
  const raio = new Raycaster();
  const ponteiro = new Vector2();
  interface Alvo {
    tipo: 'porta' | 'rack' | 'item' | 'chao' | 'bot' | 'segredo' | 'inicio' | 'saida' | 'campainha' | 'painel';
    id: string;
    nome: string;
    z?: number;
  }
  /** What is under the pointer: the nearest of the bot, a drawer, a door or rack, and a neural network that nothing hides. */
  function sob(e: PointerEvent): Alvo | undefined {
    if (!estado) return;
    const r = canvas.getBoundingClientRect();
    ponteiro.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raio.setFromCamera(ponteiro, camera);
    let longe = Infinity;
    let achado: Alvo | undefined;
    const vale = (d: number, a: Alvo): void => {
      if (d < longe) [longe, achado] = [d, a];
    };
    const noBot = raio.intersectObject(robo.corpo);
    if (noBot[0])
      vale(noBot[0].distance, noBot.some((t) => t.object === robo.antena) ? { tipo: 'segredo', id: '', nome: '' } : { tipo: 'bot', id: '', nome: saida.bot });
    if (frente.visible && estado.nivel === 'sala' && estado.unidades) {
      const t = raio.intersectObject(folha)[0];
      if (t?.uv) {
        const x = (t.uv.x - 0.5) * FRENTE.largura;
        const y = FRENTE.base + t.uv.y * FRENTE.altura;
        const u = estado.unidades[celulasDoRack.findIndex((c) => Math.abs(c.x - x) <= c.largura / 2 && Math.abs(c.y - y) <= c.altura / 2)];
        // The drawers are inside the target of their rack, so they count as a little nearer.
        if (u) vale(t.distance - 0.6, { tipo: 'item', ...u });
      }
    }
    const caixa = raio.intersectObjects(lugar?.alvos ?? [], false)[0];
    if (caixa) {
      const id = caixa.object.userData.id as string;
      if (id === ID_DA_CAMPAINHA) vale(caixa.distance, { tipo: 'campainha', id: '', nome: saida.campainha });
      if (id === ID_DO_PAINEL) vale(caixa.distance, { tipo: 'painel', id: '', nome: saida.painel });
      if (salao && id === ID_DA_SAIDA) vale(caixa.distance, { tipo: 'saida', id: '', nome: saida.voltar });
      const d = (salao && estado.nivel === 'sala' ? estado.racks : estado.portas).find((x) => x.id === id);
      if (d) vale(caixa.distance, { tipo: salao ? 'rack' : 'porta', id, nome: d.nome });
    }
    const rede = raio.intersectObjects(segredos, false)[0];
    if (rede && rede.distance < longe) {
      const partes = lugar!.grupo.children.filter((x) => x.name !== 'espelho' && !lugar!.alvos.includes(x as Mesh));
      const primeiro = raio.intersectObjects(partes).find((t) => !t.object.userData.passa);
      const qual = primeiro?.object.userData.segredo;
      if (qual) vale(rede.distance, { tipo: 'segredo', id: qual, nome: qual === 'cartaz' ? saida.cartaz : '' });
    }
    const pagina = predio && raio.intersectObject(predio.avesso.alvo)[0];
    if (pagina) vale(pagina.distance, { tipo: 'inicio', id: '', nome: saida.inicio.nome });
    if (achado) return achado;
    // A click on the floor of the hall walks there.
    const { origin, direction } = raio.ray;
    if (salao && direction.y < -0.05) return { tipo: 'chao', id: '', nome: '', z: origin.z - (origin.y / direction.y) * direction.z };
  }
  let arrasto: { id: number; x: number; y: number; giro: number; sobe: number; moveu: boolean } | undefined;
  /** Fingers on the scene. With two, they zoom and carry the view. */
  const dedos = new Map<number, { x: number; y: number }>();
  let pinca: { abertos: number; x: number; y: number } | undefined;
  const entreDedos = (): { abertos: number; x: number; y: number } => {
    const [a, b] = [...dedos.values()] as [{ x: number; y: number }, { x: number; y: number }];
    const r = canvas.getBoundingClientRect();
    return { abertos: Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
  };
  const pegar = (id: number, x: number, y: number, moveu: boolean): void => {
    arrasto = { id, x, y, giro: desvio.alvoGiro, sobe: desvio.alvoSobe, moveu };
  };
  function pincar(): void {
    const novo = entreDedos();
    const velho = pinca!;
    pinca = novo;
    const antesDela = desvio.alvoZoom;
    const zoom = limitar((antesDela * novo.abertos) / velho.abertos, ZOOM);
    // Tangent of one pixel, and the middle of the view, which moves with what covers the stage.
    const px = (2 * Math.tan((abertura() * Math.PI) / 360)) / altura;
    const g = giroDaPinca((velho.x - (largura + coberto.x) / 2) * px, ((altura - coberto.y) / 2 - velho.y) * px, antesDela, zoom);
    desvio.alvoZoom = zoom;
    desvio.alvoGiro += g.giro + ((novo.x - velho.x) * px) / zoom;
    desvio.alvoSobe = limitar(desvio.alvoSobe + g.sobe + ((novo.y - velho.y) * px) / zoom, SOBE);
    pedir();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (dedos.size === 2 && !expulsando) {
      arrasto = undefined;
      pinca = entreDedos();
    } else if (dedos.size < 2) pegar(e.pointerId, e.clientX, e.clientY, false);
  });
  canvas.addEventListener('pointermove', (e) => {
    const dedo = dedos.get(e.pointerId);
    if (dedo) [dedo.x, dedo.y] = [e.clientX, e.clientY];
    if (pinca) return pincar();
    if (arrasto?.id === e.pointerId) {
      const dx = e.clientX - arrasto.x;
      const dy = e.clientY - arrasto.y;
      if (!arrasto.moveu && Math.hypot(dx, dy) < 7) return;
      if (!arrasto.moveu) canvas.setPointerCapture(e.pointerId);
      arrasto.moveu = true;
      // The scene follows the finger; close up, the same stroke turns less.
      desvio.alvoGiro = arrasto.giro + (dx * 0.0042) / desvio.alvoZoom;
      desvio.alvoSobe = limitar(arrasto.sobe + (dy * 0.003) / desvio.alvoZoom, SOBE);
      saida.apontar(undefined, 0, 0);
      return pedir();
    }
    if (e.pointerType !== 'mouse' || andava) return;
    const a = sob(e);
    const r = canvas.getBoundingClientRect();
    canvas.style.cursor = a ? 'pointer' : 'grab';
    host.dataset.sob = a?.tipo ?? '';
    saida.apontar(a?.nome || undefined, e.clientX - r.left, e.clientY - r.top);
  });
  canvas.addEventListener('pointerleave', () => {
    saida.apontar(undefined, 0, 0);
  });
  const soltou = (e: PointerEvent): void => {
    dedos.delete(e.pointerId);
    if (pinca) {
      // The finger that stays goes on looking around, and lifting it is not a tap.
      pinca = dedos.size > 1 ? entreDedos() : undefined;
      const [resta] = dedos;
      if (!pinca && resta) pegar(resta[0], resta[1].x, resta[1].y, true);
      return;
    }
    if (arrasto && arrasto.id !== e.pointerId) return;
    const a = arrasto;
    arrasto = undefined;
    if (e.type !== 'pointerup' || !a || a.moveu || expulsando) return;
    // During a walk, a click takes the person to its end.
    if (andava) {
      pular();
      return;
    }
    const s = sob(e);
    if (!s) return;
    saida.apontar(undefined, 0, 0);
    if (s.tipo === 'chao') passo(s.z!);
    else saida.escolher(s.tipo, s.id);
  };
  canvas.addEventListener('pointerup', soltou);
  canvas.addEventListener('pointercancel', soltou);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    saida.perdeu();
  });

  function pular(): void {
    terminar();
    saida.andando((andava = false));
    pedir();
  }
  function passo(z: number, ritmo?: number): void {
    if (!salao || passos.length || atual) return;
    olharReto();
    correr(andar(() => [], para(paradaDoCorredorDaSala(z, salao.planta.comprimento)), ritmo ? { ritmo, seguir: true, robo: true } : {}));
    if (!anima) terminar();
    pedir();
  }

  // ---- size and visibility ----
  const medir = new ResizeObserver(() => {
    largura = Math.max(1, host.clientWidth);
    altura = Math.max(1, host.clientHeight);
    qualidade();
    reenquadrar();
    pedir();
  });
  medir.observe(host);
  const vista = new IntersectionObserver(([e]) => {
    visivel = !!e?.isIntersecting;
    if (visivel) pedir();
  });
  vista.observe(host);
  const voltou = (): void => {
    if (!document.hidden) pedir();
  };
  document.addEventListener('visibilitychange', voltou);
  host.prepend(canvas);

  return {
    mostrar,
    pular,
    andar: (n) => passo(eu.z - n * 4.2),
    passear: () => passo(-1000, 2.1),
    virar(r) {
      // Stops at the eighths of a turn, so the walls and the door come out straight.
      desvio.alvoGiro = Math.round((eu.giro + desvio.alvoGiro + r) / (Math.PI / 4)) * (Math.PI / 4) - eu.giro;
      pedir();
    },
    humor(h, falarPor) {
      robo.humor(h);
      if (falarPor) robo.falar(falarPor);
      pedir();
    },
    acenar: () => robo.acenar(),
    tocar() {
      toque = 1;
      pedir();
    },
    expulsar,
    olharPainel,
    cobrir(x, y, topo = 0) {
      const mudou = topo !== coberto.topo || y !== coberto.base;
      coberto.alvoX = x;
      coberto.alvoY = y - topo;
      coberto.topo = topo;
      coberto.base = y;
      if (mudou) reenquadrar();
      pedir();
    },
    pausar(sim) {
      parado = sim;
      anima = !sim;
      if (sim) terminar();
      antes = 0;
      pedir();
    },
    destruir() {
      cancelAnimationFrame(quadro);
      quadro = -1;
      medir.disconnect();
      vista.disconnect();
      document.removeEventListener('visibilitychange', voltou);
      lugar?.soltar();
      clearTimeout(fora);
      robo.soltar();
      guarda?.soltar();
      telas.soltar();
      for (const m of Object.values(materiais)) m.dispose();
      const soltos: Object3D[] = [chao, clarao, folha, gaveta];
      for (const x of soltos)
        if (x instanceof Mesh) {
          x.geometry.dispose();
          const m = x.material as MeshBasicMaterial;
          m.map?.dispose();
          m.dispose();
        }
      ambiente.dispose();
      composer.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
