// SPDX-License-Identifier: MIT
// The 3D view of the data center. The only module of the page that imports three.js, and it is loaded on demand. It draws one
// instanced mesh per shape, only when something changes: the camera moving, a highlight, or the little motion of a room.
import {
  AmbientLight,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  InstancedMesh,
  MeshLambertMaterial,
  Object3D,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
} from 'three';
import { enquadrar, posicaoDaCamera, type Vista } from '@lib/experience/datacenter/planta';
import { compor, type Composicao } from './composicao';
import type { Cena, Estado } from './renderer';
import type { NaTela } from './rotulos';
import type { Forma, Peca } from './salas';

const ABERTURA = 38;
const VIAGEM_MS = 700;
const GIRO_MAXIMO = 0.7;

export interface Saida {
  rotulos: { trocar(a: Composicao['ancoras']): void; realcar(id?: string): void; posicionar(l: ReadonlyMap<string, NaTela>): void };
  /** A click on a piece with an address. */
  ir(href: string): void;
  /** The browser took the WebGL context away. */
  perdeu(): void;
}

/** Throws when the browser has no WebGL. */
export function criarCena(host: HTMLElement, saida: Saida): Cena {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const cena = new Scene();
  const camera = new PerspectiveCamera(ABERTURA, 1, 0.1, 500);
  cena.add(new AmbientLight(0xffffff, 1.7));
  const sol = new DirectionalLight(0xffffff, 1.6);
  sol.position.set(-4, 10, 6);
  cena.add(sol);

  const formas: Record<Forma, BufferGeometry> = {
    caixa: new BoxGeometry(1, 1, 1),
    cilindro: new CylinderGeometry(0.5, 0.5, 1, 20),
    esfera: new SphereGeometry(0.5, 16, 12),
  };
  const material = new MeshLambertMaterial();
  const molde = new Object3D();
  const cor = new Color();
  let grupos: Array<{ malha: InstancedMesh; pecas: Peca[] }> = [];
  let composicao: Composicao | undefined;
  let vista: Vista | undefined;
  let viagem: { de: Vista; ate: Vista; inicio: number } | undefined;
  let giro = 0;
  let aceso: string | undefined;
  let parado = false;
  let quadro = 0;
  let largura = 1;
  let altura = 1;
  let atual: Estado | undefined;
  let estreito = false;

  const posicionar = (g: (typeof grupos)[number], agora: number): void => {
    g.pecas.forEach((p, i) => {
      const sobe = p.balanco && !parado ? Math.sin(agora / 350 + i) * p.balanco : 0;
      molde.position.set(p.em[0], p.em[1] + sobe, p.em[2]);
      molde.rotation.set(0, p.giro ?? 0, 0);
      molde.scale.set(...p.tamanho);
      molde.updateMatrix();
      g.malha.setMatrixAt(i, molde.matrix);
    });
    g.malha.instanceMatrix.needsUpdate = true;
  };
  const pintar = (): void => {
    for (const { malha, pecas } of grupos) {
      pecas.forEach((p, i) => {
        cor.setHex(p.cor);
        if (aceso && p.de === aceso) cor.lerp(new Color(0xffffff), 0.45);
        malha.setColorAt(i, cor);
      });
      if (malha.instanceColor) malha.instanceColor.needsUpdate = true;
    }
  };
  const alvo = (): Vista => ({ ...enquadrar(composicao!.caixa, largura / altura, (ABERTURA * Math.PI) / 180, composicao!.inclinacao), giro });

  const animando = () => !parado && grupos.some((g) => g.pecas.some((p) => p.balanco));

  const desenhar = (agora: number): void => {
    quadro = 0;
    if (!vista || document.hidden) return;
    if (viagem) {
      const t = Math.min(1, (agora - viagem.inicio) / VIAGEM_MS);
      const s = t * t * (3 - 2 * t);
      const { de, ate } = viagem;
      const meio = (k: keyof Vista) => de[k] + (ate[k] - de[k]) * s;
      vista = {
        x: meio('x'),
        y: meio('y'),
        z: meio('z'),
        distancia: meio('distancia'),
        giro: meio('giro'),
        inclinacao: meio('inclinacao'),
      };
      if (t === 1) viagem = undefined;
    }
    for (const g of grupos) if (g.pecas.some((p) => p.balanco)) posicionar(g, agora);
    const c = posicaoDaCamera(vista);
    camera.position.set(c.x, c.y, c.z);
    camera.lookAt(vista.x, vista.y, vista.z);
    camera.updateMatrixWorld();
    renderer.render(cena, camera);
    saida.rotulos.posicionar(
      new Map(
        composicao!.ancoras.map((a) => {
          const v = new Vector3(...a.em);
          const profundidade = -v.clone().applyMatrix4(camera.matrixWorldInverse).z;
          v.project(camera);
          return [a.id, { x: ((v.x + 1) / 2) * largura, y: ((1 - v.y) / 2) * altura, profundidade }];
        }),
      ),
    );
    host.dataset.desenhos = String(renderer.info.render.calls);
    if (viagem || animando()) pedir();
  };
  const pedir = (): void => {
    quadro ||= requestAnimationFrame(desenhar);
  };

  const viajar = (animar: boolean): void => {
    const ate = alvo();
    viagem = animar && vista ? { de: vista, ate, inicio: performance.now() } : undefined;
    if (!viagem) vista = ate;
    pedir();
  };

  /** Rebuilds the meshes for a state. */
  function montar(estado: Estado): void {
    composicao = compor(estado, estreito);
    limpar();
    for (const forma of Object.keys(formas) as Forma[]) {
      const pecas = composicao.pecas.filter((p) => p.forma === forma);
      if (!pecas.length) continue;
      const g = { malha: new InstancedMesh(formas[forma], material, pecas.length), pecas };
      posicionar(g, 0);
      cena.add(g.malha);
      grupos.push(g);
    }
    aceso = undefined;
    pintar();
    saida.rotulos.trocar(composicao.ancoras);
  }

  const medir = (): void => {
    largura = Math.max(1, host.clientWidth);
    altura = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(largura, altura, false);
    camera.aspect = largura / altura;
    camera.updateProjectionMatrix();
    const antes = estreito;
    estreito = largura < 600;
    if (atual && antes !== estreito) montar(atual);
    if (composicao) viajar(false);
  };
  const observador = new ResizeObserver(medir);
  observador.observe(host);

  // ---- pointer: drag turns within a limit, a click without drag opens what is under it ----
  const raio = new Raycaster();
  const sob = (e: PointerEvent): Peca | undefined => {
    const r = canvas.getBoundingClientRect();
    raio.setFromCamera(new Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    const achado = raio.intersectObjects(grupos.map((g) => g.malha))[0];
    return grupos.find((g) => g.malha === achado?.object)?.pecas[achado!.instanceId!];
  };
  let arrasto: { x: number; giro: number; andou: boolean } | undefined;
  const acender = (id: string | undefined): void => {
    if (id === aceso) return;
    aceso = id;
    pintar();
    saida.rotulos.realcar(id);
    pedir();
  };
  canvas.addEventListener('pointerdown', (e) => {
    arrasto = { x: e.clientX, giro, andou: false };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (arrasto && e.buttons) {
      const dx = e.clientX - arrasto.x;
      if (Math.abs(dx) > 6) arrasto.andou = true;
      if (arrasto.andou) {
        giro = Math.max(-GIRO_MAXIMO, Math.min(GIRO_MAXIMO, arrasto.giro - dx / 250));
        viajar(false);
      }
      return;
    }
    const p = sob(e);
    canvas.style.cursor = p?.alvo ? 'pointer' : 'grab';
    acender(p?.de);
  });
  canvas.addEventListener('pointerup', (e) => {
    const andou = arrasto?.andou;
    arrasto = undefined;
    const p = andou ? undefined : sob(e);
    if (p?.alvo) saida.ir(p.alvo);
  });
  canvas.addEventListener('pointerleave', () => acender(undefined));
  canvas.addEventListener('webglcontextlost', () => saida.perdeu());
  const visibilidade = () => pedir();
  document.addEventListener('visibilitychange', visibilidade);

  function limpar(): void {
    for (const { malha } of grupos) {
      cena.remove(malha);
      malha.dispose();
    }
    grupos = [];
  }

  host.prepend(canvas);
  medir();
  return {
    canvas,
    mostrar(estado, animar) {
      atual = estado;
      giro = 0;
      montar(estado);
      viajar(animar);
    },
    realcar: acender,
    girar(radianos) {
      giro = Math.max(-GIRO_MAXIMO, Math.min(GIRO_MAXIMO, giro + radianos));
      viajar(false);
    },
    recentrar() {
      giro = 0;
      viajar(false);
    },
    pausar(v) {
      parado = v;
      for (const g of grupos) posicionar(g, 0);
      pedir();
    },
    destruir() {
      cancelAnimationFrame(quadro);
      observador.disconnect();
      document.removeEventListener('visibilitychange', visibilidade);
      limpar();
      for (const g of Object.values(formas)) g.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
