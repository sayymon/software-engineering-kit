// SPDX-License-Identifier: MIT
// The home page of the site seen from behind: who turns back in the lobby finds the page they came through, with its words mirrored
// and its lights floating on the other side.
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
  SRGBColorSpace,
} from 'three';
import { ATRIO } from '@lib/experience/datacenter/planta';
import { acaso, escrever, TEXTO } from './telas';

/** Words of the home page, and the floating terms around them. */
export interface Inicio {
  titulo: string;
  sobre: string;
  frase: string;
  busca: string;
  buscar: string;
  /** Name shown with the pointer over the page. */
  nome: string;
}
export interface Avesso {
  /** Flat page on the glass: goes in the reflection of the floor. */
  pagina: Group;
  /** What is beyond the glass. */
  alem: Group;
  /** What a click on the page finds. */
  alvo: Mesh;
  mover(t: number): void;
  soltar(): void;
}

const PX = 165;
const CORES = ['#e69f00', '#56b4e9', '#009e73', '#f0e442', '#cc79a7', '#d55e00', '#7aa8ff'];
/** The logo of the site, in its box of 64. */
const TRACO = 'M47 14.5H20.75a8.75 8.75 0 0 0 0 17.5h22.5a8.75 8.75 0 0 1 0 17.5H17';

export function criarAvesso(inicio: Inicio, termos: readonly string[], estreito: boolean): Avesso {
  const { largura, altura, frente } = ATRIO;
  const L = Math.round(largura * PX);
  const A = Math.round(altura * PX);
  const soltos: Array<{ dispose(): void }> = [];
  const guardar = <T extends { dispose(): void }>(x: T): T => {
    soltos.push(x);
    return x;
  };
  const folha = guardar(new PlaneGeometry(largura, altura));
  /** The plane faces the street, and is seen by its back: that mirrors the picture. */
  const plano = (textura: CanvasTexture, z: number, cor: Color, soma = false): Mesh => {
    const m = new Mesh(
      folha,
      guardar(
        new MeshBasicMaterial({
          map: textura,
          color: cor,
          side: BackSide,
          transparent: true,
          depthWrite: false,
          fog: false,
          ...(soma ? { blending: AdditiveBlending } : {}),
        }),
      ),
    );
    m.position.set(0, altura / 2, z);
    m.userData.passa = true;
    return m;
  };
  const desenho = (pintar: (c: CanvasRenderingContext2D) => void): CanvasTexture => {
    const canvas = document.createElement('canvas');
    canvas.width = L;
    canvas.height = A;
    const c = canvas.getContext('2d')!;
    c.textAlign = 'center';
    pintar(c);
    const t = guardar(new CanvasTexture(canvas));
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };

  // ---- the page: on a narrow screen its column is narrow too, as on a phone ----
  const util = estreito ? 4 * PX : L * 0.72;
  const esquerda = (L - util) / 2;
  const linhas = estreito ? inicio.titulo.split(' ') : [inicio.titulo];
  const corpo = estreito ? 118 : 124;
  const topo = estreito ? 290 : 385;
  const abaixo = topo + (linhas.length - 0.5) * corpo;

  const texto = desenho((c) => {
    c.fillStyle = 'rgba(5, 7, 18, 0.35)';
    c.fillRect(0, 0, L, A);
    // Terms that float around the title.
    termos.forEach((s, i) => {
      const emCima = i % 2 === 0;
      const n = Math.ceil(termos.length / 2);
      const x = ((Math.floor(i / 2) + 0.5) / n) * L * 0.92 + L * 0.04;
      if (estreito && Math.abs(x - L / 2) < util * 0.75) return;
      c.globalAlpha = 0.6 + acaso(i) * 0.4;
      c.font = `700 ${22 + Math.round(acaso(i * 3) * 14)}px ui-monospace, Menlo, Consolas, monospace`;
      c.fillStyle = CORES[i % CORES.length]!;
      c.fillText(s, x, emCima ? 60 + acaso(i * 7) * 90 : A - 96 + (Math.floor(i / 2) % 2) * 50);
    });
    c.globalAlpha = 1;
    // Logo and line over the title.
    c.save();
    c.translate(esquerda, topo - corpo / 2 - 128);
    c.scale(1.45, 1.45);
    c.fillStyle = '#0b1020';
    c.beginPath();
    c.roundRect(0, 0, 64, 64, 15);
    c.fill();
    const g = c.createLinearGradient(46, 14, 18, 50);
    g.addColorStop(0, '#6fb1ff');
    g.addColorStop(0.55, '#8f8ff5');
    g.addColorStop(1, '#e58ac0');
    c.strokeStyle = g;
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.stroke(new Path2D(TRACO));
    for (const [x, y, cor] of [
      [48.5, 14.5, '#6fb1ff'],
      [15.5, 49.5, '#e58ac0'],
    ] as const) {
      c.fillStyle = cor;
      c.beginPath();
      c.arc(x, y, 5.8, 0, 7);
      c.fill();
    }
    c.fillStyle = '#ffffff';
    c.fill(new Path2D('M32 25 39 32 32 39 25 32Z'));
    c.restore();
    c.textAlign = 'left';
    c.font = `500 24px ${TEXTO}`;
    c.fillStyle = '#9aa5c8';
    c.fillText(inicio.sobre, esquerda + 112, topo - corpo / 2 - 72);
    c.textAlign = 'center';
    // Text under the title, search and button.
    c.fillStyle = '#cfd6f2';
    const frases = inicio.frase.split('\n').slice(0, estreito ? 1 : 3);
    frases.forEach((f, i) => escrever(c, f, L / 2, abaixo + 42 + i * 42, util, estreito ? 90 : 40, estreito ? 32 : 28, estreito ? 2 : 1, 400));
    const y = abaixo + (estreito ? 110 : 168);
    const campo = util * (estreito ? 0.62 : 0.5);
    const x = L / 2 - campo / 2 - 90;
    c.strokeStyle = 'rgba(170, 185, 240, 0.6)';
    c.lineWidth = 2;
    const pilula = (px: number, l: number, cor: string | CanvasGradient, s: string, letra: string, peso = 600) => {
      c.fillStyle = cor;
      c.beginPath();
      c.roundRect(px, y, l, 62, 31);
      c.fill();
      c.stroke();
      c.fillStyle = letra;
      escrever(c, s, px + l / 2, y + 32, l - 36, 40, 24, 1, peso);
    };
    pilula(x, campo, 'rgba(24, 28, 48, 0.8)', inicio.busca, '#aab2d0', 400);
    pilula(x + campo + 8, 118, 'rgba(50, 54, 80, 0.9)', inicio.buscar, '#ffffff');
    const azul = c.createLinearGradient(x + campo + 134, y, x + campo + 224, y + 62);
    azul.addColorStop(0, '#3b6bd0');
    azul.addColorStop(1, '#8e55a3');
    pilula(x + campo + 134, 90, azul, '3D', '#ffffff');
  });

  const nome = desenho((c) => {
    const g = c.createLinearGradient(esquerda, 0, esquerda + util, 0);
    g.addColorStop(0, '#f4f7ff');
    g.addColorStop(0.45, '#9dbcff');
    g.addColorStop(0.75, '#8f9cff');
    g.addColorStop(1, '#ef8fc2');
    c.fillStyle = g;
    linhas.forEach((s, i) => escrever(c, s, L / 2, topo + i * corpo, util, corpo * 1.2, corpo, 1, 800));
    // Scan lines, as in the title of the page.
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = 'rgba(0, 0, 0, 0.16)';
    for (let y = 0; y < A; y += 6) c.fillRect(0, y, L, 2);
  });

  const pagina = new Group();
  pagina.userData.fica = true;
  const folhaDoTexto = plano(texto, frente - 0.12, new Color(1.1, 1.1, 1.1));
  const vermelho = plano(nome, frente - 0.3, new Color(0.9, 0.12, 0.1), true);
  const ciano = plano(nome, frente - 0.31, new Color(0.05, 0.4, 0.95), true);
  const titulo = plano(nome, frente - 0.34, new Color(1.25, 1.25, 1.25));
  pagina.add(folhaDoTexto, vermelho, ciano, titulo);
  [folhaDoTexto, vermelho, ciano, titulo].forEach((m, i) => {
    m.renderOrder = 0.1 * (i + 1);
  });

  // ---- beyond the glass: circuits far away and squares of light drifting ----
  const alem = new Group();
  const circuito = desenho((c) => {
    c.fillStyle = '#04050d';
    c.fillRect(0, 0, L, A);
    c.lineWidth = 1.5;
    for (let i = 0; i < 150; i++) {
      let x = acaso(i) * L;
      let y = acaso(i * 3 + 1) * A;
      c.strokeStyle = `rgba(80, 120, 230, ${0.12 + acaso(i * 5) * 0.3})`;
      c.beginPath();
      c.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        const passo = 25 + acaso(i * 7 + k) * 110;
        const rumo = Math.floor(acaso(i * 11 + k) * 8) * (Math.PI / 4);
        x += Math.cos(rumo) * passo;
        y += Math.sin(rumo) * passo;
        c.lineTo(x, y);
      }
      c.stroke();
      c.fillStyle = 'rgba(140, 200, 255, 0.75)';
      c.fillRect(x - 3, y - 3, 6, 6);
    }
  });
  const longe = new Mesh(folha, guardar(new MeshBasicMaterial({ map: circuito, side: BackSide, fog: false })));
  longe.scale.setScalar(2.9);
  longe.position.set(0, altura / 2, frente + 8);
  longe.userData.passa = true;
  alem.add(longe);

  const nuvens = (
    [
      [420, 0.06, 0.95],
      [90, 0.3, 0.4],
    ] as const
  ).map(([n, tamanho, opacidade], k) => {
    const pos = new Float32Array(n * 3);
    const cor = new Float32Array(n * 3);
    const c = new Color();
    for (let i = 0; i < n; i++) {
      const s = i + k * 1000;
      pos.set([(acaso(s) - 0.5) * 20, acaso(s * 3) * 9 - 2, frente + 0.3 + acaso(s * 7) * 6.5], i * 3);
      c.set(['#8fd0ff', '#7a7cf0', '#a77be0', '#6fb7b0'][Math.floor(acaso(s * 5) * 4)]!).toArray(cor, i * 3);
    }
    const g = guardar(new BufferGeometry());
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('color', new BufferAttribute(cor, 3));
    const m = guardar(
      new PointsMaterial({
        size: tamanho,
        vertexColors: true,
        transparent: true,
        opacity: opacidade,
        blending: AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    );
    const p = new Points(g, m);
    p.userData.passa = true;
    // The points wander, so their first box would hide them too soon.
    p.frustumCulled = false;
    alem.add(p);
    return { g, pos, inicio: pos.slice(), ritmo: k ? 0.12 : 0.22 };
  });

  return {
    pagina,
    alem,
    alvo: folhaDoTexto,
    mover(t) {
      // The colors of the title slip apart now and then, as on the page.
      const salto = t % 4.3 < 0.28 ? Math.sin(t * 90) * 0.05 : 0;
      vermelho.position.x = 0.028 + Math.sin(t * 1.3) * 0.008 + salto;
      ciano.position.x = -0.028 - Math.sin(t * 1.1) * 0.008 - salto;
      titulo.position.x = salto * 0.4;
      for (const n of nuvens) {
        for (let i = 0; i < n.pos.length; i += 3) {
          n.pos[i] = n.inicio[i]! + Math.sin(t * 0.3 + i) * 0.25;
          n.pos[i + 1] = ((n.inicio[i + 1]! + 2 + t * n.ritmo * (0.4 + acaso(i))) % 9) - 2;
        }
        n.g.getAttribute('position').needsUpdate = true;
      }
    },
    soltar() {
      for (const x of soltos) x.dispose();
    },
  };
}
