// SPDX-License-Identifier: MIT
// Coworking: desks with notebooks and monitors, kanban and sticky notes, coffee, a sofa and the city outside.
import { acaso } from '../telas';
import { cadeira, caneca, GRAFITE, livros, MADEIRA, mesa, moldura, notebook, pendente, planta, postits, sofa } from './moveis';
import type { Tema } from './tema';

const CORES = [0x3f7bd9, 0xe8743b, 0x2f9e78, 0xe2b13c, 0x8b5fc7, 0xd9536f];

export const coworking: Tema = {
  cor: 0xffb454,
  parede: 0xb9a48c,
  piso: 0x6e4a30,
  teto: 0x3a3634,
  longe: 0x2a1a10,
  claridade: 1,
  rack: 0x8a5a36,
  aspecto: 1.5,
  // Pigeonholes: notebook lids with stickers, storage boxes and folders.
  gaveta(o, c, i) {
    const l = c.largura - 0.03;
    const a = c.altura - 0.03;
    o.caixa([c.x, c.y - c.altura / 2, -0.12], [c.largura, 0.018, 0.3], MADEIRA);
    const cor = CORES[Math.floor(acaso(i * 7) * 6)]!;
    if (i % 3 === 0) {
      o.caixa([c.x, c.y - a / 2, 0], [l, a, 0.03], 0xaab2c2, { m: 'metal', r: 0.012 });
      for (let k = 0; k < 3; k++)
        o.caixa([c.x + (acaso(i + k) - 0.5) * l * 0.7, c.y + (acaso(i * 3 + k) - 0.6) * a * 0.6, 0.014], [0.04, 0.035, 0.004], CORES[(i + k) % 6]!, {
          rz: acaso(k),
        });
    } else {
      o.caixa([c.x, c.y - a / 2, -0.04], [l, a * 0.92, 0.12], cor, { r: 0.012 }).caixa([c.x, c.y - a * 0.1, 0.021], [l * 0.5, a * 0.26, 0.004], 0xf7f2e8);
    }
  },
  baias: [
    // Pair of desks with code on the screens, under a wall of notes.
    (o) => {
      moldura(o, 'kanban', -0.85, 2.12, -1.56, 2.2, 1.24, 0xd9dce3);
      postits(o, 1.3, 2.62, -1.585, 8, 7);
      mesa(o, 0, -0.75, 4, 0.8);
      for (const [x, k] of [
        [-1.25, 0],
        [0.75, 1],
      ] as const) {
        o.monitor('codigo', [x, 0.74, -0.95], 0.72, { ry: 0.06 }).teclado([x, 0.74, -0.55]);
        notebook(o, x + 0.68, 0.74, -0.72, -0.35, k ? 'terminal' : 'grafico');
        o.esfera([x + 0.31, 0.752, -0.53], [0.032, 0.018, 0.05], 0x20242e);
        cadeira(o, x + 0.1, 0.12, k ? -0.35 : 0.25, CORES[k * 2]!);
      }
      caneca(o, -0.15, 0.74, -0.55, 0xe8743b);
      caneca(o, 1.8, 0.74, -0.5);
      livros(o, -1.95, 0.74, -1, 0.32, 4);
      planta(o, -1.95, 0.35, 1.25);
      pendente(o, -1.1, 3.4, -0.5, 0.75, 0xe8743b);
      pendente(o, 1.1, 3.4, -0.5, 0.75, 0x2f9e78);
    },
    // Coffee corner.
    (o) => {
      o.caixa([0, 0, -1.25], [4, 0.92, 0.6], 0x2f5d50, { r: 0.02 }).caixa([0, 0.92, -1.22], [4.1, 0.045, 0.7], 0xe9e2d4, { r: 0.015, m: 'polido' });
      for (let i = 0; i < 5; i++)
        o.caixa([-1.6 + i * 0.8, 0.1, -0.945], [0.74, 0.74, 0.02], 0x37705f).caixa([-1.6 + i * 0.8 + 0.28, 0.5, -0.925], [0.02, 0.16, 0.02], 0xd8b36a, {
          m: 'metal',
        });
      o.caixa([-1.1, 0.965, -1.25], [0.62, 0.46, 0.44], 0xc9ced8, { m: 'metal', r: 0.05 }).caixa([-1.1, 1.05, -1.02], [0.44, 0.05, 0.12], 0x1a1c22);
      for (const x of [-1.22, -0.98]) o.cilindro([x, 1.2, -1.01], 0.035, 0.05, 0x1a1c22).caixa([x, 1.2, -0.95], [0.03, 0.03, 0.16], 0x1a1c22);
      for (let i = 0; i < 6; i++) caneca(o, -1.32 + i * 0.09, 1.425, -1.25, CORES[i]!);
      o.cilindro([-0.4, 0.965, -1.2], 0.1, 0.3, 0xd9e6ea, { m: 'vidro' }).cilindro([-0.4, 0.97, -1.2], 0.09, 0.2, 0x4a2a17);
      for (const y of [1.75, 2.25]) {
        o.caixa([0.55, y, -1.42], [2.6, 0.04, 0.3], MADEIRA);
        for (let i = 0; i < 9; i++) o.cilindro([-0.6 + i * 0.29, y + 0.04, -1.42], 0.06, 0.13 + acaso(i + y) * 0.12, CORES[(i + Math.round(y)) % 6]!);
      }
      moldura(o, 'cartaz', -1.35, 2.3, -1.56, 0.62, 0.87, MADEIRA);
      for (const x of [-0.6, 0.6]) {
        o.cilindro([x, 0.6, 0.1], 0.2, 0.06, 0xe8743b)
          .cilindro([x, 0, 0.1], 0.03, 0.6, GRAFITE, { m: 'metal' })
          .cilindro([x, 0, 0.1], 0.2, 0.03, GRAFITE, { m: 'metal' });
      }
      planta(o, 1.8, 0.05, 0.6, 0xe8743b);
      pendente(o, 0, 3.4, -0.7, 0.6, 0xe2b13c);
    },
    // Lounge: sofa, low table and a shelf of games.
    (o) => {
      o.caixa([0, 0, -0.35], [3.6, 0.015, 2], 0xd98a5b, { r: 0.007 });
      sofa(o, 0, -1.05, 0, 2.3, 0x35608f);
      for (const [x, c] of [
        [-0.75, 0xe8743b],
        [0.7, 0xe2b13c],
      ] as const)
        o.caixa([x, 0.5, -1.05], [0.38, 0.34, 0.14], c, { r: 0.06, rx: -0.25, rz: x * 0.2 });
      o.cilindro([0, 0.36, 0.05], 0.5, 0.045, MADEIRA, { lados: 30 })
        .cilindro([0, 0, 0.05], 0.04, 0.36, GRAFITE, { m: 'metal' })
        .cilindro([0, 0.01, 0.05], 0.26, 0.02, GRAFITE, { m: 'metal' });
      notebook(o, -0.12, 0.405, 0.05, 0.5, 'codigo');
      caneca(o, 0.28, 0.405, 0.15, 0x2f9e78);
      moldura(o, 'cartaz', -1.3, 2.2, -1.56, 0.7, 0.98, 0x222222);
      moldura(o, 'lousa', 0.6, 2.2, -1.56, 1.9, 0.95, MADEIRA);
      planta(o, -1.95, -0.9, 1.6);
      o.cilindro([1.9, 0, -0.9], 0.17, 0.03, GRAFITE)
        .cilindro([1.9, 0, -0.9], 0.015, 1.65, GRAFITE, { m: 'metal' })
        .cilindro([1.9, 1.55, -0.9], 0.2, 0.26, 0xffe2b0, { m: 'luz', topo: 0.7 });
    },
    // Meeting booth with a shared screen.
    (o) => {
      for (const s of [-1, 1]) o.caixa([s * 2.1, 0, -0.7], [0.08, 2.7, 1.8], 0x4a5a80);
      moldura(o, 'painel', 0, 1.95, -1.56, 2.2, 1.1);
      mesa(o, 0, -0.6, 1.7, 0.9, 0xe9e2d4);
      for (const s of [-1, 1]) {
        sofa(o, s * 1.5, -0.6, -s * (Math.PI / 2), 1.2, 0xe2b13c);
        notebook(o, s * 0.45, 0.74, -0.6, s * 1.35, s > 0 ? 'codigo' : 'terminal');
      }
      caneca(o, 0, 0.74, -0.35, 0xd9536f);
      postits(o, 0, 1.22, -1.56, 9, 2);
      pendente(o, 0, 3.4, -0.6, 0.9, 0x35608f);
    },
  ],
  fim(o) {
    // Window to the city, long shared desk in front.
    o.caixa([0, 0, 0], [8.8, 4.2, 0.12], 0x8a6a4d).tela('cidade', [0, 2.2, 0.08], [8, 3]);
    for (let i = 0; i < 6; i++) o.caixa([-4 + i * 1.6, 0.68, 0.1], [0.07, 3.05, 0.09], 0x1f2025, { m: 'metal' });
    for (const y of [0.66, 2.1, 3.7]) o.caixa([0, y, 0.1], [8.1, 0.07, 0.09], 0x1f2025, { m: 'metal' });
    o.caixa([0, 0, 0.35], [8, 0.62, 0.45], MADEIRA, { r: 0.02 });
    mesa(o, 0, 2.2, 5, 1.3);
    for (let i = 0; i < 4; i++) {
      const x = -1.8 + i * 1.2;
      notebook(o, x, 0.74, 2.42, Math.PI + (acaso(i) - 0.5) * 0.4, (['codigo', 'terminal', 'grafico', 'codigo'] as const)[i]!);
      cadeira(o, x, 3.15, (acaso(i * 3) - 0.5) * 0.6, CORES[i]!);
      caneca(o, x + 0.4, 0.74, 2.6, CORES[(i + 2) % 6]!);
      pendente(o, x, 4.2, 2.2, 1.4, CORES[(i + 1) % 6]!);
    }
    planta(o, -3.7, 1.4, 2);
    planta(o, 3.7, 1.4, 1.8, 0xe8743b);
  },
  pendurado(o) {
    for (const s of [-1, 1])
      o.caixa([s * 1.35, -0.4, 0], [0.1, 0.05, 2.6], 0xfff0d6, { m: 'luz' })
        .caixa([s * 1.35, -0.35, 0], [0.14, 0.05, 2.7], GRAFITE)
        .cilindro([s * 1.35, -0.35, 0.9], 0.005, 0.35, 0x111111)
        .cilindro([s * 1.35, -0.35, -0.9], 0.005, 0.35, 0x111111);
    o.cilindro([0, -0.42, 1], 0.17, 1.6, 0x8d939f, { m: 'metal', rx: Math.PI / 2 });
  },
};
