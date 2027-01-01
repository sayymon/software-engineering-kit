// SPDX-License-Identifier: MIT
// SEK Bot in 3D: the same face of the icon of the site (antenna, side bars, two upright eyes and a smile), on a body that floats. The
// face is a screen, so it blinks, talks, thinks and smiles.
import {
  AdditiveBlending,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  type BufferGeometry,
  type Material,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Humor = 'calmo' | 'feliz' | 'pensando' | 'surpreso' | 'serio' | 'bravo';
export interface Robo {
  corpo: Group;
  /** Never drawn: a target around the antenna, large enough for a finger. */
  antena: Mesh;
  humor(h: Humor): void;
  /** Moves the mouth for a while, as if speaking. */
  falar(segundos: number): void;
  acenar(): void;
  /** Arm forward, showing the way. */
  apontar(sim: boolean): void;
  /** Where the face looks, in world coordinates. */
  olhar(alvo: Vector3): void;
  atualizar(t: number, dt: number, velocidade: number): void;
  soltar(): void;
}

const CASCA = 0xf2f5ff;
const AZUL = 0x3b6bd0;
const ROXO = 0x8e55a3;

/** With `guarda` (the letters of its badge) it is the security bot: dark, with red lights, amber face and a cap. */
export function criarRobo(guarda = ''): Robo {
  const geometrias: BufferGeometry[] = [];
  const materiais: Material[] = [];
  const m = <T extends Material>(x: T): T => {
    materiais.push(x);
    return x;
  };
  const casca = m(new MeshStandardMaterial({ color: guarda ? 0x252a3a : CASCA, roughness: 0.22, metalness: 0.05 }));
  const azul = m(new MeshStandardMaterial({ color: guarda ? 0x0d101a : AZUL, roughness: 0.28, metalness: 0.25 }));
  const roxo = m(new MeshStandardMaterial({ color: guarda ? 0xb3261e : ROXO, roughness: 0.28, metalness: 0.25 }));
  const grafite = m(new MeshStandardMaterial({ color: 0x1c2136, roughness: 0.4, metalness: 0.6 }));
  const visor = m(new MeshStandardMaterial({ color: 0x070a18, roughness: 0.08, metalness: 0.4 }));
  const brilho = m(new MeshBasicMaterial({ color: new Color(guarda ? 0xff5a3d : 0x7fd4ff).multiplyScalar(1.8) }));
  const malha = (g: BufferGeometry, mat: Material, x: number, y: number, z: number, pai: Group): Mesh => {
    geometrias.push(g);
    const o = new Mesh(g, mat);
    o.position.set(x, y, z);
    pai.add(o);
    return o;
  };

  const corpo = new Group();
  const flutua = new Group();
  corpo.add(flutua);

  // ---- head ----
  const cabeca = new Group();
  cabeca.position.y = 0.52;
  flutua.add(cabeca);
  malha(new RoundedBoxGeometry(0.62, 0.48, 0.44, 5, 0.15), casca, 0, 0, 0, cabeca);
  malha(new RoundedBoxGeometry(0.52, 0.36, 0.08, 5, 0.1), visor, 0, -0.005, 0.2, cabeca);
  for (const lado of [-1, 1]) {
    const orelha = malha(new CylinderGeometry(0.1, 0.115, 0.07, 24), lado < 0 ? azul : roxo, lado * 0.335, 0, 0, cabeca);
    orelha.rotation.z = Math.PI / 2;
    const aro = malha(new TorusGeometry(0.062, 0.012, 8, 24), brilho, lado * 0.373, 0, 0, cabeca);
    aro.rotation.y = Math.PI / 2;
  }
  malha(new CylinderGeometry(0.075, 0.1, 0.035, 24), azul, 0, 0.245, 0, cabeca);
  malha(new CylinderGeometry(0.014, 0.014, 0.13, 10), grafite, 0, 0.32, 0, cabeca);
  const barra = malha(new CapsuleGeometry(0.016, 0.09, 4, 10), roxo, 0, 0.385, 0, cabeca);
  barra.rotation.z = Math.PI / 2;
  const bolinha = malha(new SphereGeometry(0.036, 16, 12), brilho, 0, 0.425, 0, cabeca);

  if (guarda) {
    malha(new CylinderGeometry(0.31, 0.33, 0.11, 28), azul, 0, 0.27, 0, cabeca);
    malha(new CylinderGeometry(0.335, 0.335, 0.03, 28), roxo, 0, 0.215, 0, cabeca);
    malha(new CylinderGeometry(0.27, 0.27, 0.02, 28), azul, 0, 0.21, 0.17, cabeca);
  }

  // ---- face ----
  const papel = document.createElement('canvas');
  papel.width = 320;
  papel.height = 208;
  const c = papel.getContext('2d')!;
  const textura = new CanvasTexture(papel);
  textura.colorSpace = SRGBColorSpace;
  const rosto = m(new MeshBasicMaterial({ map: textura, transparent: true }));
  rosto.color.setScalar(1.6);
  malha(new PlaneGeometry(0.48, 0.312), rosto, 0, -0.005, 0.2415, cabeca);

  // ---- body ----
  const tronco = new Group();
  flutua.add(tronco);
  malha(new CylinderGeometry(0.075, 0.095, 0.08, 20), grafite, 0, 0.25, 0, tronco);
  malha(new SphereGeometry(0.25, 32, 24), casca, 0, 0.03, 0, tronco).scale.set(1, 0.92, 0.84);
  malha(new TorusGeometry(0.247, 0.02, 10, 40), azul, 0, 0.005, 0, tronco).rotation.x = Math.PI / 2;
  tronco.children.at(-1)!.scale.set(1, 0.84, 1);
  malha(new SphereGeometry(0.17, 24, 16), roxo, 0, -0.16, 0, tronco).scale.set(1, 0.62, 0.9);
  // Badge on the chest.
  const cracha = document.createElement('canvas');
  cracha.width = 128;
  cracha.height = 64;
  const cc = cracha.getContext('2d')!;
  cc.fillStyle = '#0b1030';
  cc.beginPath();
  cc.roundRect(0, 0, 128, 64, 18);
  cc.fill();
  cc.font = '800 38px system-ui, sans-serif';
  cc.textAlign = 'center';
  cc.fillStyle = '#9fdcff';
  cc.fillText(guarda || 'SEK', 64, 46);
  const texturaDoCracha = new CanvasTexture(cracha);
  texturaDoCracha.colorSpace = SRGBColorSpace;
  malha(new PlaneGeometry(0.15, 0.075), m(new MeshBasicMaterial({ map: texturaDoCracha, transparent: true })), 0, 0.115, 0.206, tronco).rotation.x = -0.28;

  // ---- arms: shoulder, forearm and hand ----
  const braco = (lado: -1 | 1) => {
    const ombro = new Group();
    ombro.position.set(lado * 0.27, 0.12, 0);
    tronco.add(ombro);
    malha(new SphereGeometry(0.058, 16, 12), grafite, 0, 0, 0, ombro);
    malha(new CapsuleGeometry(0.042, 0.1, 6, 14), casca, 0, -0.1, 0, ombro);
    const cotovelo = new Group();
    cotovelo.position.y = -0.19;
    ombro.add(cotovelo);
    malha(new SphereGeometry(0.043, 14, 10), grafite, 0, 0, 0, cotovelo);
    malha(new CapsuleGeometry(0.046, 0.07, 6, 14), lado < 0 ? azul : roxo, 0, -0.085, 0, cotovelo);
    malha(new SphereGeometry(0.055, 16, 12), casca, 0, -0.17, 0, cotovelo);
    for (const k of [-1, 0, 1]) malha(new CapsuleGeometry(0.017, 0.035, 4, 8), casca, k * 0.034, -0.222, 0.006, cotovelo).rotation.z = k * 0.22;
    malha(new CapsuleGeometry(0.017, 0.028, 4, 8), casca, -lado * 0.058, -0.178, 0.02, cotovelo).rotation.z = -lado * 0.9;
    return { ombro, cotovelo };
  };
  const esquerdo = braco(-1);
  const direito = braco(1);

  // ---- what keeps it in the air ----
  const anel = malha(new TorusGeometry(0.105, 0.014, 8, 36), brilho, 0, -0.29, 0, tronco);
  anel.rotation.x = Math.PI / 2;
  const jato = m(new MeshBasicMaterial({ color: 0x5fb8ff, transparent: true, opacity: 0.16, blending: AdditiveBlending, side: DoubleSide, depthWrite: false }));
  malha(new CylinderGeometry(0.1, 0.02, 0.34, 24, 1, true), jato, 0, -0.47, 0, tronco);

  // Pieces of the same material that move together become one, so the bot costs few draw calls.
  const solto = new Set<unknown>([bolinha]);
  for (const grupo of [cabeca, tronco, esquerdo.ombro, esquerdo.cotovelo, direito.ombro, direito.cotovelo]) {
    const porMaterial = new Map<Material, Mesh[]>();
    for (const o of grupo.children)
      if (o instanceof Mesh && !solto.has(o)) porMaterial.set(o.material as Material, [...(porMaterial.get(o.material as Material) ?? []), o]);
    for (const [mat, ms] of porMaterial) {
      if (ms.length < 2) continue;
      const partes = ms.map((o) => {
        o.updateMatrix();
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        return g.applyMatrix4(o.matrix);
      });
      const junta = mergeGeometries(partes);
      for (const p of partes) p.dispose();
      grupo.remove(...ms);
      geometrias.push(junta);
      grupo.add(new Mesh(junta, mat));
    }
  }

  const antena = malha(new SphereGeometry(0.12, 10, 8), brilho, 0, 0.4, 0, cabeca);
  antena.visible = false;

  let humor: Humor = 'calmo';
  let raiva = 0;
  const luzCalma = brilho.color.clone();
  const luzBrava = new Color(3, 0.25, 0.15);
  const cascaCalma = casca.color.clone();
  const cascaBrava = new Color(0xff7466);
  let falaAte = 0;
  let acenoAte = 0;
  let aponta = 0;
  let quer = 0;
  let agora = 0;
  let pintado = '';
  const alvo = new Vector3(0, 1.6, 10);
  const local = new Vector3();

  function pintar(t: number): void {
    const pisca = humor !== 'feliz' && t % 3.7 < 0.13;
    const boca = t < falaAte ? Math.round((Math.sin(t * 21) * 0.5 + Math.sin(t * 13.7) * 0.5 + 1) * 5) : -1;
    const ponto = humor === 'pensando' ? Math.floor(t * 4) % 4 : 0;
    const chave = `${humor}${pisca}${boca}${ponto}`;
    if (chave === pintado) return;
    pintado = chave;
    c.clearRect(0, 0, 320, 208);
    c.strokeStyle = c.fillStyle = humor === 'bravo' ? '#ff5a48' : guarda ? '#ffc861' : '#8fe3ff';
    c.shadowColor = humor === 'bravo' ? '#ff1f0f' : guarda ? '#ff8a1f' : '#3fb8ff';
    c.shadowBlur = 16;
    c.lineCap = 'round';
    c.lineWidth = 13;
    for (const x of [98, 222]) {
      c.beginPath();
      if (humor === 'feliz') c.arc(x, 92, 24, Math.PI * 1.08, Math.PI * 1.92);
      else if (humor === 'bravo') {
        const dentro = Math.sign(160 - x);
        c.moveTo(x - dentro * 26, 50);
        c.lineTo(x + dentro * 24, 78);
        c.moveTo(x, 98);
        c.lineTo(x, 102);
      } else if (pisca || humor === 'serio') {
        c.moveTo(x - 17, 80);
        c.lineTo(x + 17, 80);
      } else {
        const h = humor === 'surpreso' ? 34 : 27;
        c.roundRect(x - 13, 78 - h, 26, h * 2, 13);
        c.fill();
        continue;
      }
      c.stroke();
    }
    c.beginPath();
    if (humor === 'pensando') {
      for (let i = 0; i < 3; i++) {
        c.globalAlpha = i < ponto ? 1 : 0.3;
        c.beginPath();
        c.arc(130 + i * 30, 154, 8, 0, 7);
        c.fill();
      }
      c.globalAlpha = 1;
    } else if (boca >= 0) {
      c.roundRect(134 - boca, 150 - boca * 1.5, 52 + boca * 2, 9 + boca * 3, 12);
      c.fill();
    } else if (humor === 'serio') {
      c.moveTo(138, 154);
      c.lineTo(182, 154);
      c.stroke();
    } else if (humor === 'bravo') {
      c.arc(160, 182, 34, Math.PI * 1.2, Math.PI * 1.8);
      c.stroke();
    } else if (humor === 'surpreso') {
      c.arc(160, 154, 12, 0, 7);
      c.stroke();
    } else {
      c.arc(160, humor === 'feliz' ? 126 : 118, humor === 'feliz' ? 36 : 42, Math.PI * 0.22, Math.PI * 0.78);
      c.stroke();
    }
    textura.needsUpdate = true;
  }
  pintar(0);

  return {
    corpo,
    antena,
    humor: (h) => {
      humor = h;
    },
    falar: (s) => {
      falaAte = agora + s;
    },
    acenar: () => {
      acenoAte = agora + 2.4;
    },
    apontar: (sim) => {
      quer = sim ? 1 : 0;
    },
    olhar: (v) => alvo.copy(v),
    atualizar(t, dt, velocidade) {
      agora = t;
      const suave = 1 - Math.exp(-dt * 6);
      flutua.position.y = Math.sin(t * 1.9) * 0.028;
      flutua.rotation.x += (Math.min(0.32, velocidade * 0.07) - flutua.rotation.x) * suave;
      // The head turns to the target up to where a neck would allow.
      corpo.worldToLocal(local.copy(alvo));
      const giro = Math.max(-1.25, Math.min(1.25, Math.atan2(local.x, local.z)));
      const sobe = Math.max(-0.45, Math.min(0.45, Math.atan2(local.y - 0.55, Math.hypot(local.x, local.z))));
      cabeca.rotation.y += (giro - cabeca.rotation.y) * suave;
      cabeca.rotation.x += (-sobe - flutua.rotation.x - cabeca.rotation.x) * suave;
      cabeca.rotation.z = Math.sin(t * 0.9) * 0.035 + (humor === 'pensando' ? 0.14 : 0) + raiva * Math.sin(t * 38) * 0.035;
      raiva += ((humor === 'bravo' ? 1 : 0) - raiva) * suave;
      brilho.color.lerpColors(luzCalma, luzBrava, raiva);
      casca.color.lerpColors(cascaCalma, cascaBrava, raiva);
      aponta += (quer - aponta) * suave;
      const fala = t < falaAte ? Math.sin(t * 5) * 0.16 : 0;
      esquerdo.ombro.rotation.set(-0.12 - fala, 0, -0.32 + Math.sin(t * 1.9) * 0.05);
      esquerdo.cotovelo.rotation.x = -0.5 - fala * 2;
      const acena = Math.min(1, Math.max(0, acenoAte - t) * 3);
      direito.ombro.rotation.set(-0.12 + fala - aponta * 1.35, 0, 0.32 - Math.sin(t * 1.9) * 0.05 + acena * 2.25);
      direito.cotovelo.rotation.set((-0.5 + fala * 2) * (1 - acena) * (1 - aponta * 0.8), 0, acena * (0.35 + Math.sin(t * 11) * 0.45));
      const pulso = 1 + Math.sin(t * 5) * 0.12;
      bolinha.scale.setScalar(humor === 'pensando' ? pulso * 1.25 : pulso);
      jato.opacity = 0.13 + Math.sin(t * 17) * 0.03;
      pintar(t);
    },
    soltar() {
      for (const g of geometrias) g.dispose();
      for (const x of materiais) x.dispose();
      textura.dispose();
      texturaDoCracha.dispose();
    },
  };
}
