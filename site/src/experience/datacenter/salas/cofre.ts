// SPDX-License-Identifier: MIT
// Strongroom: biometric gate, security desk with code rain, safes, laser room and the round door at the end.
import { acaso } from '../telas';
import { cadeira, GRAFITE, mesa } from './moveis';
import type { Tema } from './tema';

const ACO = 0x8d97a8;
const VERDE = 0x39ff88;
const OURO = 0xe8b23a;

export const cofre: Tema = {
  cor: VERDE,
  parede: 0x2a3138,
  piso: 0x14191d,
  teto: 0x171c21,
  longe: 0x04110a,
  claridade: 0.85,
  rack: 0x3b444f,
  aspecto: 1.25,
  // Safe deposit boxes: steel door, dial, handle and a light.
  gaveta(o, c, i) {
    const l = c.largura - 0.018;
    const a = c.altura - 0.018;
    const k = Math.min(l, a);
    o.caixa([c.x, c.y - a / 2, 0], [l, a, 0.05], ACO, { m: 'metal' }).caixa([c.x, c.y - a * 0.42, 0.02], [l * 0.88, a * 0.84, 0.014], 0x6c7686, { m: 'metal' });
    o.cilindro([c.x - l * 0.16, c.y - 0.01, 0.036], k * 0.2, 0.02, 0xc9d1de, { rx: Math.PI / 2, m: 'metal' });
    o.caixa([c.x + l * 0.24, c.y - k * 0.14, 0.036], [k * 0.06, k * 0.28, 0.022], OURO, { m: 'metal' });
    o.caixa([c.x + l * 0.36, c.y + a * 0.3, 0.028], [0.014, 0.014, 0.008], i % 9 === 4 ? 0xff4d4d : VERDE, { m: 'luz' });
  },
  baias: [
    // Biometric gate: fingerprint, hand and iris, with glass wings.
    (o) => {
      for (const x of [-1.45, 0, 1.45])
        o.caixa([x, 0, 0.1], [0.28, 1.02, 1.3], 0x3c4652, { r: 0.05, m: 'metal' }).caixa([x, 1.02, 0.1], [0.3, 0.03, 1.32], VERDE, { m: 'luz' });
      for (const x of [-1.05, -0.4, 0.4, 1.05]) o.caixa([x, 0.2, 0.05], [0.46, 1.25, 0.03], 0x7fffc0, { m: 'vidro' });
      for (const [x, ry] of [
        [-1.45, 0.2],
        [0, 0],
        [1.45, -0.2],
      ] as const)
        o.em(x, 1.05, 0.55, ry, () =>
          o.caixa([0, 0, 0], [0.24, 0.05, 0.3], 0x12161b, { rx: 0.55, r: 0.02 }).tela('digital', [0, 0.056, 0.016], [0.19, 0.25], { rx: 0.55 - Math.PI / 2 }),
        );
      // Big fingerprint on the wall and the iris reader.
      o.caixa([0, 1.42, -1.55], [1.16, 1.5, 0.06], 0x12161b, { r: 0.03 }).tela('digital', [0, 2.17, -1.51], [1.02, 1.36]);
      for (const s of [-1, 1]) {
        o.caixa([s * 1.45, 1.92, -1.52], [1.3, 1.1, 0.05], 0x0c0f13, { r: 0.02 }).tela('matrix', [s * 1.45, 2.47, -1.49], [1.24, 1.04]);
        o.caixa([s * 1.45, 1.08, -1.5], [0.72, 0.72, 0.16], 0x1b2127, { r: 0.12 })
          .aro([s * 1.45, 1.44, -1.4], 0.25, 0.025, 0xc9d1de, { m: 'metal' })
          .aro([s * 1.45, 1.44, -1.39], 0.17, 0.014, VERDE, { m: 'luz' });
        o.esfera([s * 1.45, 1.44, -1.42], 0.1, 0x0a0f0c, { m: 'polido' }).esfera([s * 1.42, 1.47, -1.325], 0.018, 0xffffff, { m: 'luz' });
      }
    },
    // Security desk.
    (o) => {
      for (let l = 0; l < 2; l++)
        for (let c = 0; c < 4; c++) {
          const x = (c - 1.5) * 0.98;
          o.caixa([x, 1.32 + l * 0.72, -1.5], [0.94, 0.66, 0.05], 0x0c0f13, { r: 0.02 }).tela(
            (c + l) % 3 === 1 ? 'vigia' : 'matrix',
            [x, 1.65 + l * 0.72, -1.473],
            [0.89, 0.61],
          );
        }
      mesa(o, 0, -0.55, 3.3, 0.75, 0x39424d);
      for (const x of [-1, 0, 1]) o.monitor('matrix', [x, 0.74, -0.72], 0.66, { ry: -x * 0.22 }).teclado([x, 0.74, -0.38]);
      cadeira(o, -0.55, 0.3, 0.3, 0x1f262d);
      cadeira(o, 0.75, 0.25, -0.2, 0x1f262d);
    },
    // Wall of safes with one open, full of keys and gold.
    (o) => {
      for (let i = 0; i < 12; i++) {
        const x = ((i % 4) - 1.5) * 1.02;
        const y = 0.15 + Math.floor(i / 4) * 0.98;
        const aberto = i === 5;
        o.caixa([x, y, -1.3], [0.94, 0.9, 0.5], 0x4b5663, { r: 0.03, m: 'metal' });
        if (aberto) {
          o.caixa([x, y + 0.08, -1.04], [0.76, 0.74, 0.02], 0x07090b).em(x - 0.4, y + 0.06, -1.02, -1.9, () =>
            o.caixa([0.4, 0, 0], [0.8, 0.78, 0.07], ACO, { m: 'metal' }),
          );
          for (let b = 0; b < 9; b++)
            o.caixa([x - 0.2 + (b % 3) * 0.2, y + 0.1 + Math.floor(b / 3) * 0.075, -1], [0.17, 0.065, 0.1], OURO, { m: 'metal', r: 0.012 });
          o.esfera([x, y + 0.75, -1], 0.03, 0xffe9b0, { m: 'luz' });
          continue;
        }
        o.caixa([x, y + 0.06, -1.05], [0.78, 0.78, 0.05], ACO, { m: 'metal', r: 0.02 }).aro([x + 0.14, y + 0.45, -0.98], 0.13, 0.014, 0xdfe5ee, { m: 'metal' });
        for (let r = 0; r < 3; r++) o.caixa([x + 0.14, y + 0.44, -0.985], [0.25, 0.018, 0.015], 0xdfe5ee, { m: 'metal', rz: (r * Math.PI) / 3 });
        o.caixa([x - 0.2, y + 0.36, -1.02], [0.16, 0.22, 0.02], 0x14191f, { r: 0.01 });
        for (let t = 0; t < 9; t++)
          o.caixa([x - 0.24 + (t % 3) * 0.04, y + 0.39 + Math.floor(t / 3) * 0.045, -1.006], [0.026, 0.028, 0.006], acaso(i * 9 + t) > 0.8 ? VERDE : 0x9fb0a8, {
            m: 'luz',
          });
      }
    },
    // The key behind lasers.
    (o) => {
      o.cilindro([0, 0, -0.7], 0.42, 0.95, 0x39424d, { m: 'metal', topo: 0.8 })
        .cilindro([0, 0.95, -0.7], 0.36, 0.02, VERDE, { m: 'luz' })
        .cilindro([0, 0.97, -0.7], 0.34, 0.85, 0xbfffe0, { m: 'vidro' });
      o.vivo(
        [0, 1.38, -0.7],
        0,
        (k) =>
          k
            .aro([0, 0.13, 0], 0.09, 0.024, OURO, { m: 'metal' })
            .caixa([0, -0.26, 0], [0.035, 0.31, 0.035], OURO, { m: 'metal' })
            .caixa([0.05, -0.25, 0], [0.08, 0.035, 0.03], OURO, { m: 'metal' })
            .caixa([0.045, -0.17, 0], [0.065, 0.035, 0.03], OURO, { m: 'metal' }),
        (g, t) => {
          g.rotation.y = t * 0.9;
          g.position.y = Math.sin(t * 1.6) * 0.03;
        },
      );
      for (let i = 0; i < 9; i++)
        o.cabo(
          [
            [-2.2, 0.25 + acaso(i) * 2.4, -1.4 + acaso(i * 3) * 1.4],
            [2.2, 0.25 + acaso(i * 5) * 2.4, -1.4 + acaso(i * 7) * 1.4],
          ],
          0.007,
          0xff2b2b,
          0,
          'luz',
        );
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) o.caixa([s * 2.2, 0.3 + i * 0.7, -0.8], [0.12, 0.2, 0.3], 0x14191f, { r: 0.02 });
      o.tela('matrix', [0, 2.2, -1.57], [3.9, 1.5]);
    },
  ],
  fim(o) {
    o.caixa([0, 0, 0], [8.8, 4.2, 0.2], 0x343d47, { m: 'metal' });
    for (const s of [-1, 1]) {
      o.tela('matrix', [s * 3.45, 2, 0.12], [1.5, 3.4]);
      for (let i = 0; i < 24; i++) o.caixa([s * 2.55 + (i % 3) * 0.24 * s, Math.floor(i / 3) * 0.09, 0.9], [0.22, 0.08, 0.46], OURO, { m: 'metal', r: 0.014 });
    }
    // The door: rings, bolts and a wheel that turns.
    o.cilindro([0, 2.05, 0.2], 1.86, 0.3, 0x5b6675, { rx: Math.PI / 2, m: 'metal', lados: 48 }).cilindro([0, 1.93, 0.42], 1.6, 0.24, ACO, {
      rx: Math.PI / 2,
      m: 'metal',
      lados: 48,
    });
    o.aro([0, 2.05, 0.4], 1.74, 0.045, VERDE, { m: 'luz' }).aro([0, 2.05, 0.56], 1.2, 0.05, 0x5b6675, { m: 'metal' });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      o.cilindro([Math.cos(a) * 1.41, 2.05 + Math.sin(a) * 1.41 - 0.05, 0.57], 0.08, 0.1, 0xd5dce6, { rx: Math.PI / 2, m: 'metal' });
    }
    o.vivo(
      [0, 2.05, 0.72],
      0,
      (k) => {
        k.aro([0, 0, 0.1], 0.72, 0.055, 0xe4e9f1, { m: 'metal' }).cilindro([0, -0.13, 0.02], 0.2, 0.26, OURO, { rx: Math.PI / 2, m: 'metal' });
        for (let i = 0; i < 3; i++) k.caixa([0, -0.035, 0.09], [1.42, 0.07, 0.07], 0xe4e9f1, { rz: (i * Math.PI) / 3, m: 'metal' });
      },
      (g, t) => {
        g.rotation.z = Math.sin(t * 0.35) * 1.6;
      },
    );
    for (let i = 0; i < 5; i++)
      o.cabo(
        [
          [-4.3, 0.4 + i * 0.75, 3.1],
          [4.3, 0.75 + ((i * 2) % 5) * 0.7, 3.1],
        ],
        0.008,
        0xff2b2b,
        0,
        'luz',
      );
    o.caixa([-2.9, 0, 3.6], [0.3, 1.05, 0.3], GRAFITE, { m: 'metal', r: 0.03 }).tela('digital', [-2.9, 1.3, 3.72], [0.32, 0.42]);
  },
  // Dome cameras.
  pendurado(o) {
    for (const s of [-1, 1])
      o.cilindro([s * 1.6, -0.08, 0], 0.17, 0.08, 0xd6dce4)
        .esfera([s * 1.6, -0.09, 0], 0.13, 0x0a0d10, { m: 'polido' })
        .esfera([s * 1.55, -0.19, 0.07], 0.016, 0xff3b30, { m: 'luz' });
  },
};
