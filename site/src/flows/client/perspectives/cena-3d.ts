// SPDX-License-Identifier: MIT
// Scenery of the 3D view of a flow (spec variantes-e-fluxos-3d, design-3d.md): the floor of each lane and the links between steps. The
// steps themselves are HTML (perspectives/3d.ts), placed with `projetar`. The only module of the flow page that imports three.js, and it
// is loaded on demand. Nothing here runs by itself: who calls `renderizar` decides when a frame is worth drawing.
import {
  AmbientLight,
  BoxGeometry,
  CapsuleGeometry,
  Color,
  ConeGeometry,
  DirectionalLight,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  QuadraticBezierCurve3,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from 'three';
import type { Percurso } from '@lib/flows/graph/percurso';

/** Pixels of a unit at 100% zoom: a card two units wide has 200 px. */
export const PX_POR_UNIDADE = 100;
const ABERTURA = 38;
const ALTURA_DO_CARTAO = 0.6;
const COR_LIGACAO = 0x8fa3d8;
const COR_CHAMADA = 0xe0b060;

/** A little person standing on the floor. */
export interface Figura {
  x: number;
  z: number;
  cor: string;
  apagada: boolean;
}

export interface Camera {
  /** Point of the floor in the middle of the screen. */
  x: number;
  z: number;
  zoom: number;
  /** Turn around the point, in radians. */
  giro: number;
  /** Height of the look: 0 is level with the floor. */
  inclinacao: number;
}

export interface NaTela {
  x: number;
  y: number;
  escala: number;
  profundidade: number;
  visivel: boolean;
}

export interface Cena {
  canvas: HTMLCanvasElement;
  desenhar(percurso: Percurso, cores: ReadonlyMap<string, string>, fora: ReadonlySet<string>, figuras: readonly Figura[]): void;
  /** Brings forward the links of a step. The calls between lanes are many, so they stay faint until then. */
  realcar(id: string | undefined): void;
  redimensionar(largura: number, altura: number): void;
  mover(camera: Camera): void;
  projetar(x: number, z: number, desce: number): NaTela;
  renderizar(): void;
  destruir(): void;
}

/** Throws when the browser has no WebGL. */
export function criarCena(doc: Document): Cena {
  const canvas = doc.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const cena = new Scene();
  const camera = new PerspectiveCamera(ABERTURA, 1, 0.1, 400);
  cena.add(new AmbientLight(0xffffff, 1.6));
  const sol = new DirectionalLight(0xffffff, 1.8);
  sol.position.set(-4, 10, 6);
  cena.add(sol);
  const conteudo = new Group();
  cena.add(conteudo);
  let geometrias: BufferGeometry[] = [];
  let materiais: Material[] = [];
  let ligacoes: Array<{ origem: string; destino: string; apagada: boolean; repouso: Material; realce: Material; malhas: Mesh[] }> = [];
  let povo: InstancedMesh[] = [];
  let largura = 1;
  let altura = 1;
  const v = new Vector3();

  const limpar = (): void => {
    conteudo.clear();
    for (const p of povo) p.dispose();
    povo = [];
    for (const g of geometrias) g.dispose();
    for (const m of materiais) m.dispose();
    geometrias = [];
    materiais = [];
    ligacoes = [];
  };

  /** One draw call per part of the body, however many people there are. */
  const povoar = (figuras: readonly Figura[]): void => {
    if (!figuras.length) return;
    const partes: Array<{ geometria: BufferGeometry; x: number; y: number; clara: number }> = [
      { geometria: new CapsuleGeometry(0.065, 0.2, 3, 8), x: -0.075, y: 0.165, clara: -0.35 },
      { geometria: new CapsuleGeometry(0.065, 0.2, 3, 8), x: 0.075, y: 0.165, clara: -0.35 },
      { geometria: new CapsuleGeometry(0.145, 0.2, 4, 12), x: 0, y: 0.5, clara: 0 },
      { geometria: new CapsuleGeometry(0.05, 0.22, 3, 8), x: -0.2, y: 0.5, clara: -0.12 },
      { geometria: new CapsuleGeometry(0.05, 0.22, 3, 8), x: 0.2, y: 0.5, clara: -0.12 },
      { geometria: new SphereGeometry(0.15, 16, 12), x: 0, y: 0.88, clara: 0.55 },
    ];
    const material = new MeshLambertMaterial();
    materiais.push(material);
    const lugar = new Matrix4();
    const branco = new Color('#ffffff');
    const escuro = new Color('#1a2036');
    for (const p of partes) {
      const malha = new InstancedMesh(p.geometria, material, figuras.length);
      figuras.forEach((f, i) => {
        malha.setMatrixAt(i, lugar.makeTranslation(f.x + p.x, p.y, f.z));
        const cor = new Color(f.cor).lerp(p.clara < 0 ? escuro : branco, Math.abs(p.clara));
        malha.setColorAt(i, f.apagada ? cor.lerp(escuro, 0.7) : cor);
      });
      geometrias.push(p.geometria);
      povo.push(malha);
      conteudo.add(malha);
    }
  };

  return {
    canvas,
    desenhar(percurso, cores, fora, figuras) {
      limpar();
      povoar(figuras);
      for (const p of percurso.plataformas) {
        const apagada = percurso.lugares.filter((l) => l.raia === p.raia).every((l) => fora.has(l.id));
        const cor = new Color(cores.get(p.raia) ?? '#cccccc').multiplyScalar(0.55);
        const geometria = new BoxGeometry(p.largura, 0.18, p.profundidade);
        const material = new MeshLambertMaterial({ color: cor, transparent: true, opacity: apagada ? 0.18 : 0.85 });
        geometrias.push(geometria);
        materiais.push(material);
        const chao = new Mesh(geometria, material);
        chao.position.set(p.x, -0.09, p.z);
        conteudo.add(chao);
      }
      const normal = new MeshBasicMaterial({ color: COR_LIGACAO });
      const chamada = new MeshBasicMaterial({ color: COR_CHAMADA });
      const chamadaEmRepouso = new MeshBasicMaterial({ color: COR_CHAMADA, transparent: true, opacity: 0.16, depthWrite: false });
      const apagada = new MeshBasicMaterial({ color: COR_LIGACAO, transparent: true, opacity: 0.15 });
      const ponta = new ConeGeometry(0.1, 0.26, 10);
      materiais.push(normal, chamada, chamadaEmRepouso, apagada);
      geometrias.push(ponta);
      const lugar = new Map(percurso.lugares.map((l) => [l.id, l]));
      for (const a of percurso.ligacoes) {
        const de = lugar.get(a.origem);
        const para = lugar.get(a.destino);
        if (!de || !para) continue;
        const inicio = new Vector3(de.x, ALTURA_DO_CARTAO, de.z);
        const fim = new Vector3(para.x, ALTURA_DO_CARTAO, para.z);
        const direcao = fim.clone().sub(inicio);
        const comprimento = direcao.length();
        // A link leaves and arrives at the edge of the cards, and rises with the distance so that long ones do not cross the short ones.
        const recuo = Math.min(1.05, comprimento * 0.35);
        inicio.addScaledVector(direcao, recuo / comprimento);
        fim.addScaledVector(direcao, -recuo / comprimento);
        const meio = inicio.clone().add(fim).multiplyScalar(0.5);
        meio.y += Math.min(2.2, Math.max(0, comprimento - 3) * 0.16);
        if (direcao.x < 0) meio.z += 1;
        const curva = new QuadraticBezierCurve3(inicio, meio, fim);
        const saiu = fora.has(a.origem) || fora.has(a.destino);
        const material = saiu ? apagada : a.tracejada ? chamadaEmRepouso : normal;
        const tubo = new TubeGeometry(curva, 14, a.tracejada ? 0.022 : 0.035, 5);
        geometrias.push(tubo);
        const corpo = new Mesh(tubo, material);
        conteudo.add(corpo);
        const seta = new Mesh(ponta, material);
        seta.position.copy(fim);
        seta.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), curva.getTangent(1));
        conteudo.add(seta);
        ligacoes.push({
          origem: a.origem,
          destino: a.destino,
          apagada: saiu,
          repouso: material,
          realce: a.tracejada ? chamada : normal,
          malhas: [corpo, seta],
        });
      }
    },
    realcar(id) {
      for (const l of ligacoes) for (const m of l.malhas) m.material = !l.apagada && (l.origem === id || l.destino === id) ? l.realce : l.repouso;
    },
    redimensionar(l, a) {
      largura = Math.max(1, l);
      altura = Math.max(1, a);
      renderer.setPixelRatio(Math.min(2, doc.defaultView?.devicePixelRatio ?? 1));
      renderer.setSize(largura, altura, false);
      camera.aspect = largura / altura;
      camera.updateProjectionMatrix();
    },
    mover(c) {
      const distancia = altura / (2 * Math.tan((ABERTURA * Math.PI) / 360)) / PX_POR_UNIDADE / c.zoom;
      const chao = Math.cos(c.inclinacao) * distancia;
      camera.position.set(c.x + Math.sin(c.giro) * chao, Math.sin(c.inclinacao) * distancia, c.z + Math.cos(c.giro) * chao);
      camera.lookAt(c.x, 0, c.z);
      camera.updateMatrixWorld();
    },
    projetar(x, z, desce) {
      v.set(x, ALTURA_DO_CARTAO - desce, z);
      const profundidade = -v.clone().applyMatrix4(camera.matrixWorldInverse).z;
      v.project(camera);
      return {
        x: ((v.x + 1) / 2) * largura,
        y: ((1 - v.y) / 2) * altura,
        escala: altura / (2 * Math.tan((ABERTURA * Math.PI) / 360)) / PX_POR_UNIDADE / Math.max(0.1, profundidade),
        profundidade,
        visivel: profundidade > 0.2,
      };
    },
    renderizar: () => renderer.render(cena, camera),
    destruir() {
      limpar();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
