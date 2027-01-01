// SPDX-License-Identifier: MIT
// Library: shelves up to the ceiling, reading corner, globe, card catalog and a tall window at night.
import { acaso } from '../telas';
import { livros, MADEIRA, MADEIRA_ESCURA, mesa, moldura, pendente } from './moveis';
import type { Tema } from './tema';

const LATAO = 0xd2a24c;
const COURO = 0x7c2f24;
const CAPAS = [0x8e2f2b, 0x24507a, 0x2f6b4c, 0xb8862f, 0x5d3a6e, 0xd9cbb0, 0x1f2c44, 0xa8552f];

const abajur = (o: Parameters<Tema['fim']>[0], x: number, y: number, z: number) =>
  o
    .cilindro([x, y, z], 0.08, 0.02, LATAO, { m: 'metal' })
    .cilindro([x, y, z], 0.01, 0.3, LATAO, { m: 'metal' })
    .cilindro([x, y + 0.27, z], 0.12, 0.1, 0x2f8a5b, { m: 'luz', topo: 0.55 })
    .feixe([x, y + 0.27, z], 0.3, 0.27, 0xffdf9a);

export const biblioteca: Tema = {
  cor: 0xffc46b,
  parede: 0x5b3a26,
  piso: 0x4a2c1b,
  teto: 0x2b1b12,
  longe: 0x1a0e07,
  claridade: 0.78,
  rack: MADEIRA_ESCURA,
  aspecto: 0.3,
  // One book per item, on wooden shelves.
  gaveta(o, c, i) {
    const cor = CAPAS[Math.floor(acaso(i * 13 + c.y) * 8)]!;
    const a = (c.altura - 0.035) * (0.84 + acaso(i * 3) * 0.16);
    const l = c.largura * 0.9;
    const base = c.y - c.altura / 2;
    o.caixa([c.x, base, -0.1], [c.largura * 1.02, 0.022, 0.3], MADEIRA).caixa([c.x, base + 0.022, -0.05], [l, a, 0.2], cor, { r: 0.008 });
    for (const f of [0.12, 0.82]) o.caixa([c.x, base + 0.022 + a * f, 0.051], [l * 0.98, 0.008, 0.002], LATAO, { m: 'metal' });
    o.caixa([c.x, base + 0.022 + a * 0.45, 0.051], [l * 0.6, a * 0.2, 0.002], 0xf0e2c0);
  },
  baias: [
    // Reading corner.
    (o) => {
      for (let y = 0; y < 5; y++) {
        o.caixa([0, 0.35 + y * 0.56, -1.42], [4.4, 0.04, 0.32], MADEIRA_ESCURA);
        for (const x of [-2.15, -0.7, 0.75]) livros(o, x, 0.39 + y * 0.56, -1.4, 1.36, y * 7 + x, 0.42);
      }
      for (const x of [-2.2, -0.74, 0.72, 2.2]) o.caixa([x, 0, -1.42], [0.05, 3.2, 0.33], MADEIRA_ESCURA);
      o.caixa([0, 0, -0.2], [3.4, 0.015, 1.7], 0x7a2a2a, { r: 0.007 })
        .caixa([0, 0.012, -0.2], [3.1, 0.006, 1.4], 0xc99a55)
        .caixa([0, 0.015, -0.2], [2.95, 0.006, 1.25], 0x7a2a2a);
      for (const s of [-1, 1])
        o.em(s * 1, 0, -0.35, -s * 0.55, () => {
          o.caixa([0, 0.16, 0], [0.78, 0.26, 0.74], COURO, { r: 0.08 }).caixa([0, 0.36, -0.3], [0.78, 0.8, 0.18], COURO, { r: 0.08, rx: -0.14 });
          for (const k of [-1, 1])
            o.caixa([k * 0.36, 0.2, 0.02], [0.17, 0.46, 0.74], COURO, { r: 0.07 })
              .cilindro([k * 0.3, 0, 0.28], 0.025, 0.17, MADEIRA_ESCURA)
              .cilindro([k * 0.3, 0, -0.28], 0.025, 0.17, MADEIRA_ESCURA);
          for (let b = 0; b < 6; b++)
            o.esfera([-0.2 + (b % 3) * 0.2, 0.75 + Math.floor(b / 3) * 0.2, -0.235 - Math.floor(b / 3) * 0.03], 0.014, LATAO, { m: 'metal' });
        });
      o.cilindro([0, 0.5, -0.25], 0.32, 0.035, MADEIRA, { lados: 28 })
        .cilindro([0, 0, -0.25], 0.035, 0.5, MADEIRA_ESCURA)
        .cilindro([0, 0, -0.25], 0.2, 0.03, MADEIRA_ESCURA);
      abajur(o, 0.08, 0.535, -0.3);
      for (let i = 0; i < 3; i++) o.caixa([-0.13, 0.535 + i * 0.04, -0.2], [0.2, 0.036, 0.15], CAPAS[i]!, { ry: i * 0.3 });
    },
    // Card catalog and globe.
    (o) => {
      o.caixa([-0.6, 0, -1.25], [2.6, 1.7, 0.55], MADEIRA_ESCURA, { r: 0.02 });
      for (let i = 0; i < 40; i++) {
        const x = -1.74 + (i % 8) * 0.326;
        const y = 0.18 + Math.floor(i / 8) * 0.295;
        const sai = i === 19 ? 0.24 : 0;
        o.caixa([x, y, -0.975 + sai / 2], [0.3, 0.27, 0.04 + sai], MADEIRA)
          .caixa([x, y + 0.15, -0.952 + sai], [0.15, 0.06, 0.004], 0xf0e2c0)
          .esfera([x, y + 0.08, -0.94 + sai], 0.018, LATAO, { m: 'metal' });
        if (sai) for (let f = 0; f < 9; f++) o.caixa([x, y + 0.05, -0.93 + f * 0.022], [0.25, 0.22, 0.004], f % 4 ? 0xf5ecd6 : 0xe2a24a);
      }
      livros(o, -1.8, 1.7, -1.25, 1.1, 21, 0.32);
      abajur(o, 0.4, 1.7, -1.2);
      moldura(o, 'cartaz', -0.6, 2.55, -1.56, 0.7, 0.98, LATAO);
      o.cilindro([1.5, 0, -0.75], 0.27, 0.04, MADEIRA_ESCURA)
        .cilindro([1.5, 0, -0.75], 0.03, 0.72, MADEIRA_ESCURA)
        .aro([1.5, 1.16, -0.75], 0.45, 0.018, LATAO, { m: 'metal', rz: 0.4 });
      o.vivo(
        [1.5, 1.16, -0.75],
        0,
        (k) => {
          k.esfera([0, 0, 0], 0.4, 0x2d5f86, { m: 'polido' });
          for (let i = 0; i < 11; i++)
            k.esfera([Math.cos(i * 1.7) * 0.31 * Math.cos(i), Math.sin(i) * 0.27, Math.sin(i * 1.7) * 0.31 * Math.cos(i)], [0.13, 0.1, 0.13], 0xc9a566);
        },
        (g, t) => {
          g.rotation.y = t * 0.25;
        },
      );
    },
    // Ladder on a rail.
    (o) => {
      for (let y = 0; y < 5; y++) {
        o.caixa([0, 0.25 + y * 0.6, -1.4], [4.4, 0.04, 0.34], MADEIRA_ESCURA);
        for (let x = 0; x < 4; x++) livros(o, -2.15 + x * 1.08, 0.29 + y * 0.6, -1.38, 0.9 + acaso(x + y) * 0.14, y * 11 + x * 3 + 50, 0.46);
      }
      for (let x = 0; x < 5; x++) o.caixa([-2.2 + x * 1.1, 0, -1.4], [0.05, 3.3, 0.35], MADEIRA_ESCURA);
      o.cabo(
        [
          [-2.2, 2.75, -1.12],
          [2.2, 2.75, -1.12],
        ],
        0.018,
        LATAO,
        0,
        'metal',
      );
      o.em(0.75, 0, -0.75, 0, () => {
        for (const s of [-1, 1])
          o.cabo(
            [
              [s * 0.23, 0, 0.12],
              [s * 0.23, 2.85, -0.37],
            ],
            0.028,
            MADEIRA,
          );
        for (let i = 1; i < 9; i++)
          o.cabo(
            [
              [-0.23, i * 0.32, 0.12 - i * 0.055],
              [0.23, i * 0.32, 0.12 - i * 0.055],
            ],
            0.018,
            MADEIRA,
          );
      });
      for (let i = 0; i < 5; i++) o.caixa([-1.2, i * 0.07, -0.55], [0.42, 0.065, 0.3], CAPAS[i + 2]!, { ry: (acaso(i) - 0.5) * 0.7 });
    },
  ],
  fim(o) {
    o.caixa([0, 0, 0], [8.8, 4.2, 0.12], 0x4a2f1f).tela('noite', [0, 2.3, 0.09], [2.7, 3.2]);
    for (const x of [-1.35, -0.45, 0.45, 1.35]) o.caixa([x, 0.7, 0.12], [0.06, 3.2, 0.08], LATAO, { m: 'metal' });
    for (let i = 0; i < 5; i++) o.caixa([0, 0.68 + i * 0.79, 0.12], [2.76, 0.05, 0.08], LATAO, { m: 'metal' });
    for (const s of [-1, 1]) {
      for (let y = 0; y < 6; y++) {
        o.caixa([s * 3, 0.12 + y * 0.66, 0.3], [2.7, 0.045, 0.42], MADEIRA_ESCURA);
        livros(o, s * 3 - 1.3, 0.165 + y * 0.66, 0.32, 2.55, y * 5 + s * 40, 0.52);
      }
      for (const x of [1.62, 4.36]) o.caixa([s * x, 0, 0.3], [0.09, 4.1, 0.46], MADEIRA_ESCURA);
    }
    mesa(o, 0, 2.6, 4.4, 1.2, MADEIRA_ESCURA, 0.78);
    for (const x of [-1.4, 0, 1.4]) {
      abajur(o, x, 0.78, 2.6);
      // Open book.
      for (const s of [-1, 1]) o.caixa([x + 0.45 + s * 0.1, 0.785, 2.85], [0.2, 0.02, 0.28], 0xf7efdc, { rz: s * 0.09 });
      for (const l of [0, 1, 2, 3])
        for (const s of [-1, 1]) o.caixa([x + 0.45 + s * 0.1, 0.812, 2.77 + l * 0.05], [0.13, 0.002, 0.008], 0x7b6a55, { rz: s * 0.09 });
      o.caixa([x, 0.42, 3.55], [0.44, 0.05, 0.42], MADEIRA, { r: 0.02 }).caixa([x, 0.47, 3.75], [0.42, 0.55, 0.045], MADEIRA, { r: 0.02 });
      for (const a of [-0.18, 0.18]) for (const b of [3.38, 3.73]) o.cilindro([x + a, 0, b], 0.02, 0.42, MADEIRA_ESCURA);
    }
  },
  pendurado(o) {
    // Round chandelier.
    o.cilindro([0, -0.8, 0], 0.012, 0.8, LATAO, { m: 'metal' }).aro([0, -0.8, 0], 0.55, 0.025, LATAO, { m: 'metal', rx: Math.PI / 2 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      o.cilindro([Math.cos(a) * 0.55, -0.79, Math.sin(a) * 0.55], 0.02, 0.1, 0xf5ead2).esfera(
        [Math.cos(a) * 0.55, -0.655, Math.sin(a) * 0.55],
        [0.025, 0.045, 0.025],
        0xffd591,
        { m: 'luz' },
      );
    }
    pendente(o, 0, -0.75, 0, 0.05, LATAO);
  },
};
