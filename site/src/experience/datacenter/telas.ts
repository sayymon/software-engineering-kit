// SPDX-License-Identifier: MIT
// Pictures drawn in the browser: screens that move (code rain, terminal, waves), boards, posters and signs. Each one is a single
// texture shared by every screen that shows it. No image is downloaded.
import { CanvasTexture, MeshBasicMaterial, SRGBColorSpace } from 'three';

type Lapis = CanvasRenderingContext2D;
interface Desenho {
  l: number;
  a: number;
  /** Frames per second; without it the picture is drawn once. */
  fps?: number;
  /** How bright the screen is in the room. */
  luz?: number;
  /** `estado` keeps what the picture needs between frames. */
  pintar(c: Lapis, t: number, estado: Record<string, number[]>): void;
}

const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
export const TEXTO = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
/** Repeatable noise from 0 to 1. */
export const acaso = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const fundo = (c: Lapis, cor: string) => {
  c.fillStyle = cor;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
};
const texto = (c: Lapis, s: string, x: number, y: number, tamanho: number, cor: string, fonte = MONO, peso = 500) => {
  c.font = `${peso} ${tamanho}px ${fonte}`;
  c.fillStyle = cor;
  c.fillText(s, x, y);
};
const degrade = (c: Lapis, ...cores: string[]) => {
  const g = c.createLinearGradient(0, 0, 0, c.canvas.height);
  cores.forEach((cor, i) => g.addColorStop(i / (cores.length - 1), cor));
  c.fillStyle = g;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
};
const linhas = (c: Lapis, pontos: Array<[number, number]>, cor: string, largura = 2) => {
  c.strokeStyle = cor;
  c.lineWidth = largura;
  c.beginPath();
  pontos.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
};
const CORES_DE_CODIGO = ['#c792ea', '#82aaff', '#c3e88d', '#f78c6c', '#89ddff', '#7f8bb0'];

const DESENHOS = {
  matrix: {
    l: 256,
    a: 256,
    fps: 14,
    luz: 1.5,
    pintar(c, _t, e) {
      // Starts with the rain already falling.
      if (!e.gotas) {
        e.gotas = Array.from({ length: 22 }, (_v, i) => -acaso(i) * 26);
        for (let i = 0; i < 34; i++) this.pintar(c, 0, e);
      }
      const gotas = e.gotas;
      c.fillStyle = 'rgba(0, 10, 4, 0.2)';
      c.fillRect(0, 0, 256, 256);
      c.font = `600 12px ${MONO}`;
      const letras = 'アイウエカキクサシスタチツナニハヒフ01{}<>$#';
      gotas.forEach((y, i) => {
        const s = letras[Math.floor(Math.random() * letras.length)]!;
        c.fillStyle = '#d8ffe4';
        c.fillText(s, i * 12, y * 12);
        c.fillStyle = '#25d366';
        c.fillText(s, i * 12, (y - 1) * 12);
        gotas[i] = y > 22 + acaso(i * 7) * 8 ? 0 : y + 1;
      });
    },
  },
  codigo: {
    l: 320,
    a: 200,
    fps: 5,
    pintar(c, t) {
      fundo(c, '#0f1424');
      c.fillStyle = '#161d33';
      c.fillRect(0, 0, 34, 200);
      const sobe = Math.floor(t * 1.6);
      for (let i = 0; i < 13; i++) {
        const n = i + sobe;
        texto(c, String((n % 90) + 10), 8, 20 + i * 14, 9, '#4a5680');
        let x = 44 + Math.floor(acaso(n) * 3) * 14;
        for (let k = 0; k < 2 + acaso(n * 3) * 4; k++) {
          const l = 14 + acaso(n * 5 + k) * 46;
          c.fillStyle = CORES_DE_CODIGO[Math.floor(acaso(n * 11 + k) * 6)]!;
          c.fillRect(x, 13 + i * 14, l, 6);
          x += l + 7;
        }
      }
    },
  },
  terminal: {
    l: 320,
    a: 200,
    fps: 4,
    pintar(c, t) {
      fundo(c, '#05080f');
      const falas = [
        '$ sek deploy --sala',
        'build ............ ok',
        'testes ........... ok',
        'scan de segredos . ok',
        'imagem assinada',
        'canary 5% -> 50%',
        'latencia p95 82ms',
        'erro 0.01%',
        '$ kubectl get pods',
        'api-7d9f  Running',
        'web-5c1b  Running',
      ];
      const n = Math.floor(t * 1.4);
      for (let i = 0; i < 11; i++) {
        const f = falas[(n + i) % falas.length]!;
        texto(c, f, 12, 22 + i * 16, 12, f.startsWith('$') ? '#ffffff' : f.endsWith('ok') ? '#7ee2a8' : '#8fb4ff');
      }
      if (Math.floor(t * 2) % 2) c.fillRect(12, 190, 8, 3);
    },
  },
  grafico: {
    l: 320,
    a: 200,
    fps: 6,
    pintar(c, t) {
      fundo(c, '#0b1222');
      for (let i = 1; i < 5; i++)
        linhas(
          c,
          [
            [0, i * 40],
            [320, i * 40],
          ],
          '#1a2745',
          1,
        );
      for (const [k, cor] of ['#3ea6ff', '#5fe0b0', '#ffb454'].entries())
        linhas(
          c,
          Array.from({ length: 41 }, (_v, i) => [i * 8, 60 + k * 42 + Math.sin(i * 0.4 + t * (1 + k * 0.4)) * 14 + Math.sin(i * 1.3 + t * 2 + k) * 7]),
          cor,
          2.5,
        );
    },
  },
  painel: {
    l: 512,
    a: 256,
    fps: 5,
    pintar(c, t) {
      fundo(c, '#070d1c');
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#0f1a33';
        c.fillRect(12 + i * 125, 12, 113, 66);
        texto(c, ['99,98%', '1.284/s', '82 ms', '0,01%'][i]!, 24 + i * 125, 52, 22, ['#5fe0b0', '#3ea6ff', '#ffd84d', '#ff7a90'][i]!, TEXTO, 700);
      }
      c.fillStyle = '#0f1a33';
      c.fillRect(12, 90, 320, 154);
      c.fillRect(344, 90, 156, 154);
      linhas(
        c,
        Array.from({ length: 40 }, (_v, i) => [20 + i * 7.8, 175 + Math.sin(i * 0.5 + t * 1.5) * 26 + Math.sin(i * 1.7 - t) * 14]),
        '#3ea6ff',
        3,
      );
      for (let i = 0; i < 9; i++) {
        const h = 24 + (Math.sin(t * 1.3 + i * 1.1) + 1) * 46;
        c.fillStyle = i % 3 ? '#8e7bff' : '#5fe0b0';
        c.fillRect(356 + i * 15.6, 234 - h, 10, h);
      }
    },
  },
  onda: {
    l: 320,
    a: 160,
    fps: 14,
    pintar(c, t) {
      fundo(c, '#140a18');
      for (let i = 0; i < 64; i++) {
        const h = Math.abs(Math.sin(i * 0.32 + t * 3) * Math.sin(i * 0.11 - t * 1.4)) * 116 + 4;
        c.fillStyle = `hsl(${320 + i * 1.6} 95% 66%)`;
        c.fillRect(i * 5, 80 - h / 2, 3, h);
      }
    },
  },
  conversa: {
    l: 256,
    a: 256,
    fps: 2,
    pintar(c, t) {
      fundo(c, '#120f24');
      const n = Math.floor(t * 0.9) % 6;
      for (let i = 0; i < 5; i++) {
        const eu = i % 2;
        const l = 90 + acaso(i + Math.floor(t * 0.15) * 5) * 90;
        if (i > n) break;
        c.fillStyle = eu ? '#6c5ce7' : '#2a2450';
        c.beginPath();
        c.roundRect(eu ? 246 - l : 10, 14 + i * 48, l, 36, 10);
        c.fill();
        c.fillStyle = eu ? '#dcd6ff' : '#a99cff';
        c.fillRect(eu ? 256 - l : 20, 26 + i * 48, l - 28, 4);
        c.fillRect(eu ? 256 - l : 20, 35 + i * 48, (l - 28) * 0.6, 4);
      }
    },
  },
  rede: {
    l: 512,
    a: 256,
    fps: 10,
    pintar(c, t) {
      fundo(c, '#0d0b18');
      const nos = Array.from({ length: 16 }, (_v, i): [number, number] => [30 + acaso(i * 3) * 452, 24 + acaso(i * 7 + 1) * 208]);
      nos.forEach((a, i) =>
        nos.slice(i + 1).forEach((b, k) => {
          if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 150) return;
          linhas(c, [a, b], '#3a2f5e', 1.5);
          const p = (t * 0.5 + acaso(i * 13 + k)) % 1;
          c.fillStyle = '#ffb08f';
          c.fillRect(a[0] + (b[0] - a[0]) * p - 2, a[1] + (b[1] - a[1]) * p - 2, 5, 5);
        }),
      );
      for (const [x, y] of nos) {
        c.fillStyle = '#ff7a59';
        c.beginPath();
        c.arc(x, y, 6, 0, 7);
        c.fill();
      }
    },
  },
  vigia: {
    l: 256,
    a: 192,
    fps: 3,
    pintar(c, t) {
      fundo(c, '#0a130e');
      // A corridor seen from a camera, with noise on top.
      for (const k of [1, 0.6, 0.35, 0.2]) {
        c.strokeStyle = '#2f6b48';
        c.lineWidth = 2;
        c.strokeRect(128 - 128 * k, 96 - 96 * k, 256 * k, 192 * k);
      }
      linhas(
        c,
        [
          [0, 0],
          [256, 192],
        ],
        '#1e4530',
        1,
      );
      linhas(
        c,
        [
          [256, 0],
          [0, 192],
        ],
        '#1e4530',
        1,
      );
      for (let i = 0; i < 90; i++) {
        c.fillStyle = `rgba(140, 255, 190, ${Math.random() * 0.16})`;
        c.fillRect(Math.random() * 256, Math.random() * 192, 14, 2);
      }
      if (Math.floor(t) % 2) texto(c, '● REC', 12, 24, 15, '#ff5d5d');
      texto(c, `CAM 0${(Math.floor(t / 4) % 4) + 1}`, 186, 24, 15, '#9dffc4');
    },
  },
  digital: {
    l: 192,
    a: 256,
    fps: 14,
    luz: 1.5,
    pintar(c, t) {
      fundo(c, '#03140b');
      c.strokeStyle = '#39ff88';
      c.lineWidth = 4;
      for (let i = 0; i < 7; i++) {
        c.beginPath();
        c.ellipse(96, 128 + i * 2, 10 + i * 10, 14 + i * 14, 0, Math.PI * (0.96 + acaso(i) * 0.25), Math.PI * (2.55 - acaso(i + 9) * 0.5));
        c.stroke();
      }
      const y = 24 + ((Math.sin(t * 2) + 1) / 2) * 200;
      c.fillStyle = 'rgba(200, 255, 220, 0.9)';
      c.fillRect(12, y, 168, 3);
      c.fillStyle = 'rgba(57, 255, 136, 0.2)';
      c.fillRect(12, y - 16, 168, 32);
    },
  },
  render: {
    l: 512,
    a: 288,
    fps: 10,
    pintar(c, t) {
      degrade(c, '#2b0f45', '#b8326e', '#ff9a56');
      c.fillStyle = '#ffe3a3';
      c.beginPath();
      c.arc(256, 150, 58, 0, 7);
      c.fill();
      for (const [k, cor] of ['#5c1f5e', '#341346', '#1a0a2c'].entries()) {
        c.fillStyle = cor;
        c.beginPath();
        c.moveTo(0, 288);
        for (let x = 0; x <= 512; x += 16) c.lineTo(x, 176 + k * 32 + Math.sin(x * 0.014 * (k + 1) + t * (0.2 + k * 0.25)) * (26 - k * 5));
        c.lineTo(512, 288);
        c.fill();
      }
    },
  },
  cerebro: {
    l: 512,
    a: 288,
    fps: 8,
    pintar(c, t) {
      fundo(c, '#0c0820');
      const camadas = [5, 8, 8, 4];
      const no = (k: number, i: number): [number, number] => [70 + k * 124, 144 + (i - (camadas[k]! - 1) / 2) * 31];
      camadas.slice(1).forEach((n, k) => {
        for (let i = 0; i < camadas[k]!; i++)
          for (let j = 0; j < n; j++)
            linhas(c, [no(k, i), no(k + 1, j)], `rgba(169, 139, 255, ${0.08 + Math.max(0, Math.sin(t * 2 - k * 1.4 + i * 2 + j * 3)) * 0.5})`, 1.4);
      });
      camadas.forEach((n, k) => {
        for (let i = 0; i < n; i++) {
          c.fillStyle = Math.sin(t * 2.4 - k * 1.3 + i * 2.1) > 0.2 ? '#ffffff' : '#8f6bff';
          c.beginPath();
          c.arc(...no(k, i), 8, 0, 7);
          c.fill();
        }
      });
    },
  },
  relogio: {
    l: 128,
    a: 128,
    fps: 2,
    pintar(c, t) {
      fundo(c, '#05060a');
      c.lineWidth = 9;
      for (const [k, cor] of ['#ff4d78', '#9dff57', '#4de1ff'].entries()) {
        c.strokeStyle = cor;
        c.beginPath();
        c.arc(64, 64, 52 - k * 13, -1.57, -1.57 + 4.2 + Math.sin(t * 0.4 + k) * 1.1);
        c.stroke();
      }
    },
  },
  celular: {
    l: 160,
    a: 320,
    pintar(c) {
      degrade(c, '#3b6bd0', '#8e55a3', '#ff8f6b');
      texto(c, '10:24', 38, 62, 34, '#ffffff', TEXTO, 600);
      for (let i = 0; i < 16; i++) {
        c.fillStyle = ['#ffffff', '#ffd84d', '#5fe0b0', '#ff7a90', '#1b2140'][Math.floor(acaso(i) * 5)]!;
        c.beginPath();
        c.roundRect(14 + (i % 4) * 34, 120 + Math.floor(i / 4) * 44, 28, 28, 8);
        c.fill();
      }
    },
  },
  kanban: {
    l: 512,
    a: 288,
    luz: 0.85,
    pintar(c) {
      fundo(c, '#f3f1ea');
      ['A fazer', 'Fazendo', 'Revisão', 'Pronto'].forEach((s, i) => {
        texto(c, s, 18 + i * 126, 32, 19, '#30364a', TEXTO, 700);
        if (i)
          linhas(
            c,
            [
              [i * 126 + 6, 12],
              [i * 126 + 6, 276],
            ],
            '#c5c8d2',
            2,
          );
        for (let k = 0; k < [5, 3, 2, 5][i]!; k++) {
          c.save();
          c.translate(18 + i * 126 + (k % 2) * 52, 48 + Math.floor(k / 2) * 74);
          c.rotate((acaso(i * 9 + k) - 0.5) * 0.14);
          c.fillStyle = ['#ffe066', '#ff9fb2', '#9be7c4', '#9cc9ff'][Math.floor(acaso(i * 5 + k * 3) * 4)]!;
          c.fillRect(0, 0, 46, 58);
          c.fillStyle = '#4c4a45';
          for (let l = 0; l < 3; l++) c.fillRect(6, 14 + l * 11, 20 + acaso(k + l * 3 + i) * 14, 3);
          c.restore();
        }
      });
    },
  },
  lousa: {
    l: 768,
    a: 384,
    luz: 0.95,
    pintar(c) {
      fundo(c, '#173a30');
      for (let i = 0; i < 300; i++) {
        c.fillStyle = `rgba(255,255,255,${acaso(i) * 0.03})`;
        c.fillRect(acaso(i * 3) * 768, acaso(i * 7) * 384, 70, 5);
      }
      const giz = '#f1f5ea';
      texto(c, 'O(log n)', 40, 70, 46, giz, TEXTO, 400);
      // A search tree, and boxes with arrows.
      const no = (x: number, y: number, s: string) => {
        c.strokeStyle = giz;
        c.lineWidth = 3;
        c.beginPath();
        c.arc(x, y, 24, 0, 7);
        c.stroke();
        texto(c, s, x - 11, y + 8, 22, '#ffe08a', TEXTO, 500);
      };
      linhas(
        c,
        [
          [190, 140],
          [110, 222],
        ],
        giz,
        3,
      );
      linhas(
        c,
        [
          [190, 140],
          [270, 222],
        ],
        giz,
        3,
      );
      linhas(
        c,
        [
          [110, 222],
          [66, 312],
        ],
        giz,
        3,
      );
      linhas(
        c,
        [
          [110, 222],
          [156, 312],
        ],
        giz,
        3,
      );
      for (const [x, y, s] of [
        [190, 130, '42'],
        [110, 226, '17'],
        [270, 226, '68'],
        [66, 316, '08'],
        [156, 316, '23'],
      ] as const) {
        c.fillStyle = '#173a30';
        c.beginPath();
        c.arc(x, y, 24, 0, 7);
        c.fill();
        no(x, y, s);
      }
      ['web', 'api', 'fila', 'worker'].forEach((s, i) => {
        const x = 400 + (i % 2) * 190;
        const y = 90 + Math.floor(i / 2) * 150;
        c.strokeStyle = '#a7e0ff';
        c.strokeRect(x, y, 130, 66);
        texto(c, s, x + 24, y + 42, 28, giz, TEXTO, 400);
      });
      linhas(
        c,
        [
          [530, 123],
          [588, 123],
        ],
        '#ffb3a7',
        3,
      );
      linhas(
        c,
        [
          [650, 158],
          [480, 238],
        ],
        '#ffb3a7',
        3,
      );
      linhas(
        c,
        [
          [530, 273],
          [588, 273],
        ],
        '#ffb3a7',
        3,
      );
    },
  },
  cartaz: {
    l: 256,
    a: 360,
    luz: 0.85,
    pintar(c) {
      degrade(c, '#ffe9c9', '#ffc78f');
      c.fillStyle = '#e2553f';
      c.beginPath();
      c.arc(128, 128, 76, 0, 7);
      c.fill();
      texto(c, '{ }', 74, 150, 66, '#fff3df', MONO, 700);
      texto(c, 'Leia', 32, 252, 44, '#5a2b1d', TEXTO, 800);
      texto(c, 'o código', 32, 294, 40, '#5a2b1d', TEXTO, 800);
      texto(c, '★ GitHub', 32, 338, 32, '#c23a25', TEXTO, 800);
    },
  },
  cidade: {
    l: 1024,
    a: 384,
    pintar(c) {
      degrade(c, '#0d1536', '#3a2a63', '#c4617a');
      for (let camada = 0; camada < 3; camada++)
        for (let i = 0; i < 30; i++) {
          const n = camada * 100 + i;
          const h = 70 + acaso(n) * (210 - camada * 40);
          const x = i * 36 - 12 + acaso(n * 3) * 14;
          c.fillStyle = ['#33285a', '#1f1c42', '#10122b'][camada]!;
          c.fillRect(x, 384 - h, 34, h);
          for (let y = 384 - h + 8; y < 376; y += 11)
            for (let k = 0; k < 4; k++)
              if (acaso(n * 17 + y * 3 + k) > 0.62) {
                c.fillStyle = acaso(n + y + k) > 0.3 ? '#ffd58a' : '#a9d4ff';
                c.fillRect(x + 4 + k * 7, y, 4, 5);
              }
        }
    },
  },
  ceu: {
    l: 1024,
    a: 384,
    luz: 1.05,
    pintar(c) {
      degrade(c, '#2c6fc4', '#7fbdf0', '#f4e4d4');
      for (let i = 0; i < 26; i++) {
        const x = acaso(i * 3) * 1024;
        const y = 90 + acaso(i * 5) * 260;
        for (let k = 0; k < 9; k++) {
          const g = c.createRadialGradient(x + k * 18, y + acaso(i + k) * 18, 0, x + k * 18, y + acaso(i + k) * 18, 40);
          g.addColorStop(0, 'rgba(255,255,255,0.55)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          c.fillStyle = g;
          c.fillRect(x + k * 18 - 40, y - 40, 80, 100);
        }
      }
    },
  },
  noite: {
    l: 384,
    a: 512,
    pintar(c) {
      degrade(c, '#0b1436', '#27407c', '#7a6fa8');
      for (let i = 0; i < 90; i++) {
        c.fillStyle = `rgba(255,255,255,${0.3 + acaso(i) * 0.7})`;
        c.fillRect(acaso(i * 3) * 384, acaso(i * 7) * 360, 2, 2);
      }
      c.fillStyle = '#fff4d0';
      c.beginPath();
      c.arc(262, 130, 42, 0, 7);
      c.fill();
    },
  },
  marca: {
    l: 1024,
    a: 256,
    luz: 1.35,
    pintar(c) {
      c.clearRect(0, 0, 1024, 256);
      const g = c.createLinearGradient(0, 0, 1024, 0);
      g.addColorStop(0, '#7ab8ff');
      g.addColorStop(1, '#d79bff');
      c.font = `800 150px ${TEXTO}`;
      c.textAlign = 'center';
      c.fillStyle = g;
      c.fillText('SEK', 512, 140);
      c.font = `500 58px ${TEXTO}`;
      c.fillStyle = '#e9efff';
      c.fillText('Data center', 512, 218);
      c.textAlign = 'left';
    },
  },
} satisfies Record<string, Desenho>;

export type Tela = keyof typeof DESENHOS;

export interface Telas {
  material(qual: Tela): MeshBasicMaterial;
  /** Redraws the screens in use; true when some picture changed. */
  animar(t: number): void;
  soltar(): void;
}

export function criarTelas(): Telas {
  const usadas = new Map<
    Tela,
    { d: Desenho; c: Lapis; textura: CanvasTexture; material: MeshBasicMaterial; ultimo: number; estado: Record<string, number[]> }
  >();
  return {
    material(qual) {
      const pronta = usadas.get(qual);
      if (pronta) return pronta.material;
      const d: Desenho = DESENHOS[qual];
      const canvas = document.createElement('canvas');
      canvas.width = d.l;
      canvas.height = d.a;
      const c = canvas.getContext('2d')!;
      const estado = {};
      d.pintar(c, 0, estado);
      const textura = new CanvasTexture(canvas);
      textura.colorSpace = SRGBColorSpace;
      textura.anisotropy = 4;
      const material = new MeshBasicMaterial({ map: textura, transparent: qual === 'marca' });
      material.color.setScalar(d.luz ?? 1.1);
      usadas.set(qual, { d, c, textura, material, ultimo: 0, estado });
      return material;
    },
    animar(t) {
      for (const u of usadas.values()) {
        if (!u.d.fps || t - u.ultimo < 1 / u.d.fps) continue;
        u.ultimo = t;
        u.d.pintar(u.c, t, u.estado);
        u.textura.needsUpdate = true;
      }
    },
    soltar() {
      for (const u of usadas.values()) {
        u.textura.dispose();
        u.material.dispose();
      }
      usadas.clear();
    },
  };
}

/** Breaks a name in up to `maximo` lines that fit the width, shrinking the letter when a word does not. */
export function escrever(c: Lapis, s: string, x: number, y: number, largura: number, altura: number, tamanho: number, maximo = 2, peso = 600): void {
  let corpo = tamanho;
  let partes: string[] = [];
  for (; corpo > 7; corpo -= 1) {
    c.font = `${peso} ${corpo}px ${TEXTO}`;
    partes = [];
    let atual = '';
    for (const p of s.split(' ')) {
      const junto = atual ? `${atual} ${p}` : p;
      if (atual && c.measureText(junto).width > largura) {
        partes.push(atual);
        atual = p;
      } else atual = junto;
    }
    partes.push(atual);
    if (partes.length <= maximo && partes.length * corpo * 1.12 <= altura && partes.every((p) => c.measureText(p).width <= largura)) break;
  }
  c.textBaseline = 'middle';
  partes.slice(0, maximo).forEach((p, i, todas) => c.fillText(p, x, y + (i - (todas.length - 1) / 2) * corpo * 1.12));
  c.textBaseline = 'alphabetic';
}
