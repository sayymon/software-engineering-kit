// SPDX-License-Identifier: MIT
// Scenery of the 3D view of a flow (spec variantes-e-fluxos-3d, design-3d.md): the floor of each lane and the links between steps. The
// steps themselves are HTML (perspectives/3d.ts), placed with `projetar`. The only module of the flow page that imports three.js, and it
// is loaded on demand. Nothing here runs by itself: who calls `renderizar` decides when a frame is worth drawing.
import {
  AmbientLight,
  BoxGeometry,
  Color,
  ConeGeometry,
  CubicBezierCurve3,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from 'three';
import type { ArestaVisivel } from '@lib/flows/graph/expansao';
import type { Lugar, Percurso } from '@lib/flows/graph/percurso';

/** Pixels of a unit at 100% zoom: a card two units wide has 200 px. */
export const PX_POR_UNIDADE = 100;
const ABERTURA = 38;
const ALTURA_DO_CARTAO = 0.6;
const COR_LIGACAO = 0xb9c8ff;
const COR_DESTAQUE = 0xffffff;
const COR_CHAMADA = 0xe0b060;
const PONTA = 0.3;
/** Pieces of a link: a long one needs more to look like a curve. */
const pedacos = (comprimento: number): number => Math.min(72, Math.round(20 + comprimento * 2.5));

/**
 * Path of a link. It leaves and arrives at the sides of the cards, never under them: the cards are HTML and cover the scenery, and the
 * front of a card is taken by its artifacts. Long links rise, to pass over the cards on the way.
 */
function caminho(de: Lugar, para: Lugar, cartao: number): CubicBezierCurve3 {
  const y = ALTURA_DO_CARTAO;
  const lado = cartao / 2;
  const dx = para.x - de.x;
  const chegada = lado + PONTA / 2 + 0.03;
  if (dx > cartao) {
    const inicio = new Vector3(de.x + lado, y, de.z);
    const fim = new Vector3(para.x - chegada, y, para.z);
    const puxa = Math.max(0.4, (fim.x - inicio.x) / 2);
    const sobe = Math.min(2.6, Math.max(0, dx - cartao * 2) * 0.35);
    return new CubicBezierCurve3(inicio, new Vector3(inicio.x + puxa, y + sobe, inicio.z), new Vector3(fim.x - puxa, y + sobe, fim.z), fim);
  }
  if (dx > -cartao) {
    // Same column: around the right side.
    const inicio = new Vector3(de.x + lado, y, de.z);
    const fim = new Vector3(para.x + chegada, y, para.z);
    const fora = Math.max(inicio.x, fim.x) + 0.9;
    return new CubicBezierCurve3(inicio, new Vector3(fora, y, inicio.z), new Vector3(fora, y, fim.z), fim);
  }
  // Back in the flow: behind the cards.
  const inicio = new Vector3(de.x - lado * 0.8, y, de.z - 0.4);
  const fim = new Vector3(para.x + lado * 0.8, y, para.z - 0.4 - PONTA / 2);
  return new CubicBezierCurve3(inicio, new Vector3(inicio.x, y + 0.8, inicio.z - 1.3), new Vector3(fim.x, y + 0.8, fim.z - 1.3), fim);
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
  desenhar(percurso: Percurso, cores: ReadonlyMap<string, string>, fora: ReadonlySet<string>, larguraDoCartao: number): void;
  /** Brings forward the links of a step. The calls between lanes are many, so they stay faint until then. */
  realcar(id: string | undefined, ligacao?: ArestaVisivel): void;
  /** Link drawn at a point of the screen, up to `raio` pixels away. */
  ligacaoEm(x: number, y: number, raio: number): ArestaVisivel | undefined;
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
  let ligacoes: Array<{ aresta: ArestaVisivel; apagada: boolean; repouso: Material; realce: Material; malhas: Mesh[]; pontos: Vector3[] }> = [];
  let largura = 1;
  let altura = 1;
  const v = new Vector3();

  const limpar = (): void => {
    conteudo.clear();
    for (const g of geometrias) g.dispose();
    for (const m of materiais) m.dispose();
    geometrias = [];
    materiais = [];
    ligacoes = [];
  };

  return {
    canvas,
    desenhar(percurso, cores, fora, larguraDoCartao) {
      limpar();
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
      const destaque = new MeshBasicMaterial({ color: COR_DESTAQUE });
      const chamada = new MeshBasicMaterial({ color: COR_CHAMADA });
      const chamadaEmRepouso = new MeshBasicMaterial({ color: COR_CHAMADA, transparent: true, opacity: 0.3, depthWrite: false });
      const apagada = new MeshBasicMaterial({ color: COR_LIGACAO, transparent: true, opacity: 0.15 });
      const ponta = new ConeGeometry(0.12, PONTA, 12);
      materiais.push(normal, destaque, chamada, chamadaEmRepouso, apagada);
      geometrias.push(ponta);
      const lugar = new Map(percurso.lugares.map((l) => [l.id, l]));
      for (const a of percurso.ligacoes) {
        const de = lugar.get(a.origem);
        const para = lugar.get(a.destino);
        if (!de || !para) continue;
        const curva = caminho(de, para, larguraDoCartao);
        const partes = pedacos(curva.getLength());
        const saiu = fora.has(a.origem) || fora.has(a.destino);
        const material = saiu ? apagada : a.tracejada ? chamadaEmRepouso : normal;
        const tubo = new TubeGeometry(curva, partes, a.tracejada ? 0.022 : 0.035, 5);
        geometrias.push(tubo);
        const corpo = new Mesh(tubo, material);
        conteudo.add(corpo);
        const seta = new Mesh(ponta, material);
        seta.position.copy(curva.v3);
        seta.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), curva.getTangent(1));
        conteudo.add(seta);
        ligacoes.push({
          aresta: a,
          apagada: saiu,
          repouso: material,
          realce: a.tracejada ? chamada : destaque,
          malhas: [corpo, seta],
          pontos: curva.getPoints(partes),
        });
      }
    },
    realcar(id, ligacao) {
      for (const l of ligacoes) {
        const doPasso = !l.apagada && id !== undefined && (l.aresta.origem === id || l.aresta.destino === id);
        for (const m of l.malhas) m.material = doPasso || l.aresta === ligacao ? l.realce : l.repouso;
      }
    },
    ligacaoEm(x, y, raio) {
      let perto = raio;
      let achada: ArestaVisivel | undefined;
      for (const l of ligacoes) {
        let ax = 0;
        let ay = 0;
        let temAnterior = false;
        for (const p of l.pontos) {
          v.copy(p).project(camera);
          const bx = ((v.x + 1) / 2) * largura;
          const by = ((1 - v.y) / 2) * altura;
          const naFrente = v.z < 1;
          if (temAnterior && naFrente) {
            const tamanho = (bx - ax) ** 2 + (by - ay) ** 2;
            const f = tamanho ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / tamanho)) : 0;
            const d = Math.hypot(x - ax - f * (bx - ax), y - ay - f * (by - ay));
            if (d < perto) {
              perto = d;
              achada = l.aresta;
            }
          }
          ax = bx;
          ay = by;
          temAnterior = naFrente;
        }
      }
      return achada;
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
