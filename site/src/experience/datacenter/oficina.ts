// SPDX-License-Identifier: MIT
// Workshop of the scenery: rooms are described with simple solids, and everything of the same material becomes a single mesh, so a
// room full of details costs a handful of draw calls. Boxes and cylinders are placed by the center of their base.
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Euler,
  Group,
  type Material,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  type Object3D,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Tela, Telas } from './telas';

export type Acabamento = 'fosco' | 'polido' | 'metal' | 'luz' | 'vidro' | 'feixe' | 'chao';
type V3 = readonly [number, number, number];
export interface Opcoes {
  m?: Acabamento;
  rx?: number;
  ry?: number;
  rz?: number;
  /** Radius of the rounded corners of a box. */
  r?: number;
  /** Top radius over base radius, in a cylinder. */
  topo?: number;
  lados?: number;
}

export type Materiais = Record<Acabamento, Material>;
export function criarMateriais(): Materiais {
  const padrao = (roughness: number, metalness: number) => new MeshStandardMaterial({ vertexColors: true, roughness, metalness });
  return {
    fosco: padrao(0.82, 0.02),
    polido: padrao(0.3, 0.08),
    metal: padrao(0.34, 0.85),
    luz: new MeshBasicMaterial({ vertexColors: true }),
    // Floor: a little of the mirrored room shows through it.
    chao: new MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.1, transparent: true, opacity: 0.8 }),
    vidro: new MeshStandardMaterial({ vertexColors: true, roughness: 0.06, metalness: 0.3, transparent: true, opacity: 0.17, depthWrite: false }),
    feixe: new MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.09, blending: AdditiveBlending, side: DoubleSide, depthWrite: false }),
  };
}

const guardadas = new Map<string, BufferGeometry>();
/** Base shapes are made once, without index, ready to be copied. */
function forma(chave: string, criar: () => BufferGeometry): BufferGeometry {
  let g = guardadas.get(chave);
  if (!g) {
    const nova = criar();
    g = nova.index ? nova.toNonIndexed() : nova;
    guardadas.set(chave, g);
  }
  return g;
}

interface Pilha {
  pos: number[];
  nor: number[];
  cor: number[];
  uv: number[];
}
export type Vivo = (t: number) => void;

export class Oficina {
  private readonly pilhas = new Map<Acabamento | Tela, Pilha>();
  private readonly grupos: Object3D[] = [];
  private base = new Matrix4();
  readonly vivos: Vivo[];

  constructor(
    private readonly materiais: Materiais,
    private readonly telas: Telas,
    vivos: Vivo[] = [],
  ) {
    this.vivos = vivos;
  }

  /** Runs `fazer` with the origin moved to a point and turned around y. */
  em(x: number, y: number, z: number, ry: number, fazer: () => void): this {
    const antes = this.base;
    this.base = antes.clone().multiply(new Matrix4().makeRotationY(ry).setPosition(x, y, z));
    fazer();
    this.base = antes;
    return this;
  }

  private por(chave: Acabamento | Tela, g: BufferGeometry, em: V3, tamanho: V3, o: Opcoes, cor = 0xffffff): this {
    let p = this.pilhas.get(chave);
    if (!p) this.pilhas.set(chave, (p = { pos: [], nor: [], cor: [], uv: [] }));
    const m = this.base
      .clone()
      .multiply(
        new Matrix4().compose(new Vector3(...em), new Quaternion().setFromEuler(new Euler(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0, 'YXZ')), new Vector3(...tamanho)),
      );
    const giro = m.clone().invert().transpose();
    const v = new Vector3();
    const pos = g.getAttribute('position');
    const nor = g.getAttribute('normal');
    const uv = g.getAttribute('uv');
    const c = new Color(cor);
    // Lights go above white, for the glow to pick them.
    if (chave === 'luz') c.multiplyScalar(1.7);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m);
      p.pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(nor, i).transformDirection(giro);
      p.nor.push(v.x, v.y, v.z);
      // A beam fades on its way down.
      const k = chave === 'feixe' ? uv.getY(i) ** 1.4 : 1;
      p.cor.push(c.r * k, c.g * k, c.b * k);
      p.uv.push(uv.getX(i), uv.getY(i));
    }
    return this;
  }

  caixa([x, y, z]: V3, [l, a, p]: V3, cor: number, o: Opcoes = {}): this {
    if (!o.r)
      return this.por(
        o.m ?? 'fosco',
        forma('caixa', () => new BoxGeometry(1, 1, 1)),
        [x, y + a / 2, z],
        [l, a, p],
        o,
        cor,
      );
    const chave = `r${l.toFixed(3)},${a.toFixed(3)},${p.toFixed(3)},${o.r}`;
    return this.por(
      o.m ?? 'fosco',
      forma(chave, () => new RoundedBoxGeometry(l, a, p, 2, Math.min(o.r!, l / 2, a / 2, p / 2))),
      [x, y + a / 2, z],
      [1, 1, 1],
      o,
      cor,
    );
  }
  cilindro([x, y, z]: V3, raio: number, altura: number, cor: number, o: Opcoes = {}): this {
    const lados = o.lados ?? 18;
    const topo = o.topo ?? 1;
    return this.por(
      o.m ?? 'fosco',
      forma(`c${lados},${topo}`, () => new CylinderGeometry(topo, 1, 1, lados)),
      [x, y + altura / 2, z],
      [raio, altura, raio],
      o,
      cor,
    );
  }
  /** By its center. */
  esfera(em: V3, raio: number | V3, cor: number, o: Opcoes = {}): this {
    const g = forma('esfera', () => new SphereGeometry(1, 18, 12));
    return this.por(o.m ?? 'fosco', g, em, typeof raio === 'number' ? [raio, raio, raio] : raio, o, cor);
  }
  /** By its center, standing up like a wheel seen from the front. */
  aro(em: V3, raio: number, grossura: number, cor: number, o: Opcoes & { arco?: number } = {}): this {
    const arco = o.arco ?? Math.PI * 2;
    const g = forma(`t${(grossura / raio).toFixed(3)},${arco.toFixed(2)}`, () => new TorusGeometry(1, grossura / raio, 8, 36, arco));
    return this.por(o.m ?? 'fosco', g, em, [raio, raio, raio], o, cor);
  }
  /** Pipe or cable through the points, sagging `barriga` in the middle of each stretch. */
  cabo(pontos: readonly V3[], raio: number, cor: number, barriga = 0, m: Acabamento = 'fosco'): this {
    const PARTES = barriga ? 7 : 1;
    pontos.slice(1).forEach((b, i) => {
      const a = pontos[i]!;
      const no = (t: number) => new Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - barriga * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t);
      for (let k = 0; k < PARTES; k++) {
        const de = no(k / PARTES);
        const ate = no((k + 1) / PARTES);
        const meio = de.clone().add(ate).multiplyScalar(0.5);
        const d = ate.clone().sub(de);
        const e = new Euler().setFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()), 'YXZ');
        this.por(
          m,
          forma('c7,1', () => new CylinderGeometry(1, 1, 1, 7)),
          [meio.x, meio.y, meio.z],
          [raio, d.length() * 1.04, raio],
          { rx: e.x, ry: e.y, rz: e.z },
          cor,
        );
      }
    });
    return this;
  }
  /** Cone of light from a lamp down to the floor. */
  feixe([x, y, z]: V3, raio: number, altura: number, cor: number, o: Opcoes = {}): this {
    const g = forma('feixe', () => new CylinderGeometry(0.12, 1, 1, 28, 5, true));
    return this.por('feixe', g, [x, y - altura / 2, z], [raio, altura, raio], o, cor);
  }
  /** Flat picture or live screen, by its center, facing +z. */
  tela(qual: Tela, em: V3, [l, a]: readonly [number, number], o: Opcoes = {}): this {
    return this.por(
      qual,
      forma('plano', () => new PlaneGeometry(1, 1)),
      em,
      [l, a, 1],
      o,
    );
  }
  /** Monitor with stand, by the center of its base. */
  monitor(qual: Tela, [x, y, z]: V3, l = 0.62, o: Opcoes = {}): this {
    const a = l * 0.6;
    return this.em(x, y, z, o.ry ?? 0, () => {
      this.caixa([0, 0, 0], [l * 0.36, 0.02, 0.18], 0x23262f, { m: 'metal' }).caixa([0, 0, -0.03], [0.05, 0.2, 0.03], 0x23262f, { m: 'metal' });
      this.caixa([0, 0.13, 0], [l, a, 0.035], 0x14161d, { r: 0.012, m: 'polido' }).tela(qual, [0, 0.13 + a / 2, 0.019], [l - 0.03, a - 0.03]);
    });
  }
  teclado([x, y, z]: V3, ry = 0): this {
    return this.em(x, y, z, ry, () => {
      this.caixa([0, 0, 0], [0.42, 0.018, 0.14], 0x2a2e3a, { r: 0.008 });
      for (let l = 0; l < 4; l++) this.caixa([0, 0.018, -0.045 + l * 0.03], [0.39, 0.008, 0.022], 0x565d70);
    });
  }

  /** Piece that moves: made apart, so it can turn or slide on its own. */
  vivo(em: V3, ry: number, fazer: (o: Oficina) => void, mover: (g: Object3D, t: number) => void): this {
    const o = new Oficina(this.materiais, this.telas, this.vivos);
    fazer(o);
    const fora = new Group();
    fora.applyMatrix4(this.base.clone().multiply(new Matrix4().makeRotationY(ry).setPosition(...em)));
    const dentro = o.construir();
    fora.add(dentro);
    this.grupos.push(fora);
    this.vivos.push((t) => mover(dentro, t));
    mover(dentro, 0);
    return this;
  }

  /** Secret passage around a piece that is not a screen: a ball that is never drawn, only clicked. */
  segredo(em: V3, raio: number): this {
    const bola = new Mesh(new SphereGeometry(raio, 12, 8), this.materiais.fosco);
    bola.visible = false;
    bola.userData.segredo = true;
    const fora = new Group();
    fora.applyMatrix4(this.base.clone().multiply(new Matrix4().setPosition(...em)));
    fora.add(bola);
    this.grupos.push(fora);
    return this;
  }

  construir(): Group {
    const grupo = new Group();
    for (const [chave, p] of this.pilhas) {
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(p.pos), 3));
      g.setAttribute('normal', new BufferAttribute(new Float32Array(p.nor), 3));
      g.setAttribute('uv', new BufferAttribute(new Float32Array(p.uv), 2));
      const pronto = chave in this.materiais;

      if (pronto) g.setAttribute('color', new BufferAttribute(new Float32Array(p.cor), 3));
      const malha = new Mesh(g, pronto ? this.materiais[chave as Acabamento] : this.telas.material(chave as Tela));
      if (chave === 'chao') malha.renderOrder = 1;
      if (chave === 'vidro' || chave === 'feixe') malha.renderOrder = 2;
      malha.userData.chao = chave === 'chao';
      malha.userData.segredo = /^(cerebro|rede|cartaz)$/.test(chave) && chave;
      malha.userData.passa = chave === 'chao' || chave === 'vidro' || chave === 'feixe';
      grupo.add(malha);
    }
    if (this.grupos.length) grupo.add(...this.grupos);
    this.pilhas.clear();
    return grupo;
  }
}

/**
 * The room upside down under a floor that lets it show: a polished floor without drawing the scene to a texture. Moving pieces are
 * copied at each frame by the function returned.
 */
export function espelhar(raiz: Group): () => void {
  const copia = raiz.clone(true);
  const pares: Array<[Object3D, Object3D]> = [];
  const juntar = (a: Object3D, b: Object3D): void => {
    if (a !== raiz && a instanceof Group) pares.push([a, b]);
    a.children.forEach((f, i) => juntar(f, b.children[i]!));
  };
  juntar(raiz, copia);
  for (const f of [...copia.children]) if (f.userData.chao) copia.remove(f);
  copia.scale.y = -1;
  copia.name = 'espelho';
  raiz.add(copia);
  return () => {
    for (const [a, b] of pares) {
      b.position.copy(a.position);
      b.quaternion.copy(a.quaternion);
      b.scale.copy(a.scale);
    }
  };
}

/** Frees the geometry of a group; materials and pictures are shared and stay. */
export function soltar(raiz: Object3D): void {
  raiz.traverse((o) => {
    if (o instanceof Mesh) o.geometry.dispose();
  });
}
