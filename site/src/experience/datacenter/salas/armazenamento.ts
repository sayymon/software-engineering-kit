// SPDX-License-Identifier: MIT
// Storage: disks with platters in sight, a robot that fetches tapes, memory towers and the data silos at the end.
import type { Oficina } from '../oficina';
import { acaso } from '../telas';
import { GRAFITE, mesa, moldura } from './moveis';
import type { Tema } from './tema';

const AGUA = 0x5fe0c8;
const PRATA = 0xdfe6f0;

function silo(o: Oficina, x: number, z: number, r: number, h: number, cor: number): void {
  const n = Math.round(h / 0.5);
  for (let i = 0; i < n; i++)
    o.cilindro([x, 0.08 + i * 0.5, z], r, 0.42, 0x54707d, { m: 'metal', lados: 40 }).cilindro([x, 0.5 + i * 0.5, z], r * 0.97, 0.08, cor, {
      m: 'luz',
      lados: 40,
    });
  o.cilindro([x, 0, z], r * 1.08, 0.08, GRAFITE, { m: 'metal', lados: 40 }).cilindro([x, 0.08 + n * 0.5, z], r * 1.02, 0.07, PRATA, { m: 'metal', lados: 40 });
}

export const armazenamento: Tema = {
  cor: AGUA,
  parede: 0x46616b,
  piso: 0x1c2c33,
  teto: 0x22343b,
  longe: 0x062024,
  claridade: 0.85,
  rack: 0x22323a,
  aspecto: 2.6,
  // Drawer of disk with label, handle and light.
  gaveta(o, c, i) {
    const l = c.largura - 0.016;
    const a = c.altura - 0.016;
    o.caixa([c.x, c.y - a / 2, 0], [l, a, 0.05], 0x7d97a3, { m: 'metal', r: 0.01 });
    o.cilindro([c.x - l * 0.27, c.y - 0.006, 0.026], Math.min(a * 0.38, l * 0.16), 0.012, PRATA, { rx: Math.PI / 2, m: 'metal', lados: 28 }).cilindro(
      [c.x - l * 0.27, c.y - 0.004, 0.034],
      Math.min(a * 0.1, l * 0.05),
      0.01,
      GRAFITE,
      { rx: Math.PI / 2 },
    );
    o.caixa([c.x + l * 0.14, c.y - a * 0.02, 0.026], [l * 0.42, a * 0.28, 0.004], 0xf2f7f8).caixa(
      [c.x + l * 0.14, c.y - a * 0.34, 0.03],
      [l * 0.42, a * 0.12, 0.02],
      GRAFITE,
      { r: 0.006 },
    );
    o.caixa([c.x + l * 0.43, c.y - 0.008, 0.027], [0.012, 0.016, 0.006], i % 8 === 5 ? 0xffb454 : AGUA, { m: 'luz' });
  },
  baias: [
    // Giant open disk: platters turning and the arm that reads.
    (o) => {
      o.caixa([0, 0, -0.85], [2.5, 0.75, 1.3], 0x34474f, { r: 0.05, m: 'metal' })
        .caixa([0, 0.75, -0.85], [2.55, 0.03, 1.35], AGUA, { m: 'luz' })
        .caixa([0, 0.78, -0.85], [2.4, 0.16, 1.24], 0x54707d, { r: 0.04, m: 'metal' });
      o.vivo(
        [-0.35, 0.96, -0.85],
        0,
        (k) => {
          for (let i = 0; i < 4; i++)
            k.cilindro([0, i * 0.12, 0], 0.62, 0.02, PRATA, { m: 'metal', lados: 48 }).caixa([0.3, i * 0.12 + 0.021, 0], [0.5, 0.002, 0.02], 0x86d6ff, {
              m: 'luz',
            });
          k.cilindro([0, 0, 0], 0.13, 0.46, GRAFITE, { m: 'metal' });
        },
        (g, t) => {
          g.rotation.y = t * 2.4;
        },
      );
      o.vivo(
        [0.85, 0.95, -0.5],
        0,
        (k) => {
          k.cilindro([0, 0, 0], 0.11, 0.5, 0xffb454, { m: 'metal' });
          for (let i = 0; i < 4; i++) k.caixa([-0.4, 0.05 + i * 0.12, 0], [0.8, 0.018, 0.09], 0xc3ccd9, { m: 'metal' });
        },
        (g, t) => {
          g.rotation.y = -0.35 + Math.sin(t * 2.6) * 0.22 + Math.sin(t * 7.1) * 0.06;
        },
      );
      moldura(o, 'grafico', -1, 2.35, -1.56, 1.6, 1);
      moldura(o, 'terminal', 1, 2.35, -1.56, 1.6, 1);
    },
    // Tape library with a robot on rails.
    (o) => {
      for (let l = 0; l < 7; l++)
        for (let c = 0; c < 20; c++) {
          const s = l * 20 + c;
          if (acaso(s) < 0.12) continue;
          o.caixa([-2.05 + c * 0.216, 0.3 + l * 0.4, -1.4], [0.17, 0.33, 0.26], [0x2d6f86, 0x37455a, 0x7c5cb8, 0x2f8a6b][Math.floor(acaso(s * 3) * 4)]!, {
            r: 0.012,
          }).caixa([-2.05 + c * 0.216, 0.4 + l * 0.4, -1.267], [0.12, 0.1, 0.003], 0xf2f7f8);
        }
      for (let l = 0; l < 8; l++) o.caixa([0, 0.26 + l * 0.4, -1.4], [4.4, 0.03, 0.32], 0x2b3b43);
      for (const y of [0.12, 3.1])
        o.cabo(
          [
            [-2.25, y, -0.8],
            [2.25, y, -0.8],
          ],
          0.03,
          PRATA,
          0,
          'metal',
        );
      o.vivo(
        [0, 0, -0.8],
        0,
        (k) =>
          k
            .caixa([0, 0.12, 0], [0.16, 3, 0.09], 0x9fb4be, { m: 'metal' })
            .caixa([0, 0.08, 0], [0.42, 0.12, 0.2], GRAFITE, { r: 0.02 })
            .caixa([0, 3.02, 0], [0.42, 0.12, 0.2], GRAFITE, { r: 0.02 }),
        (g, t) => {
          g.position.x = Math.sin(t * 0.55) * 1.75;
        },
      );
      o.vivo(
        [0, 0, -0.8],
        0,
        (k) =>
          k
            .caixa([0, 0, 0.02], [0.4, 0.42, 0.24], 0xffb454, { r: 0.03, m: 'polido' })
            .caixa([0, 0.05, -0.2], [0.2, 0.3, 0.2], 0x2d6f86)
            .caixa([0, 0.34, 0.145], [0.24, 0.03, 0.01], AGUA, { m: 'luz' }),
        (g, t) => {
          g.position.set(Math.sin(t * 0.55) * 1.75, 1.35 + Math.sin(t * 0.9) * 0.95, 0);
        },
      );
    },
    // Memory: towers of chips and a bench with parts.
    (o) => {
      for (let i = 0; i < 5; i++) {
        const x = -1.7 + i * 0.85;
        o.caixa([x, 0.5, -1.35], [0.62, 2.2, 0.05], 0x1d6b52);
        for (let k = 0; k < 8; k++)
          o.caixa([x, 0.6 + k * 0.255, -1.315], [0.44, 0.19, 0.04], 0x14181d, { r: 0.008 }).caixa(
            [x + 0.17, 0.72 + k * 0.255, -1.293],
            [0.03, 0.03, 0.005],
            (i + k) % 5 ? AGUA : 0xffb454,
            { m: 'luz' },
          );
        for (let k = 0; k < 11; k++) o.caixa([x - 0.27 + k * 0.054, 0.5, -1.318], [0.034, 0.08, 0.008], 0xe8b23a, { m: 'metal' });
      }
      mesa(o, 0, -0.4, 2.8, 0.7, 0x54707d);
      for (let i = 0; i < 5; i++)
        o.caixa([-1.1 + i * 0.36, 0.74, -0.4], [0.24, 0.07, 0.34], i % 2 ? 0x9fb4be : 0x37455a, { m: 'metal', r: 0.012 }).cilindro(
          [-1.1 + i * 0.36, 0.81, -0.44],
          0.085,
          0.008,
          PRATA,
          { m: 'metal' },
        );
      o.monitor('grafico', [1, 0.74, -0.5], 0.62, { ry: -0.25 });
    },
  ],
  fim(o) {
    o.caixa([0, 0, 0], [8.8, 4.2, 0.1], 0x16282e).tela('painel', [0, 3.05, 0.08], [3.4, 1.7]);
    silo(o, 0, 1.9, 1.05, 2.1, AGUA);
    for (const s of [-1, 1]) {
      silo(o, s * 2.9, 1.4, 0.9, 3.2, 0x4bb8ff);
      silo(o, s * 3.35, 3.6, 0.65, 1.7, 0xffb454);
      // Pipes that carry data between the silos.
      o.cabo(
        [
          [s * 1, 1.2, 1.8],
          [s * 2.1, 1.2, 1.5],
        ],
        0.1,
        PRATA,
        0,
        'metal',
      ).cabo(
        [
          [s * 3.2, 1.1, 2.2],
          [s * 3.35, 1.1, 3],
        ],
        0.08,
        PRATA,
        0,
        'metal',
      );
      for (let i = 0; i < 3; i++)
        o.vivo(
          [s * 1.05, 1.36, 1.82],
          0,
          (k) => k.esfera([0, 0, 0], 0.05, 0xffffff, { m: 'luz' }),
          (g, t) => {
            const p = (t * 0.6 + i / 3) % 1;
            g.position.set(s * p * 1.05, 0, -p * 0.32);
          },
        );
    }
  },
  pendurado(o) {
    for (const s of [-1, 1])
      o.caixa([s * 1.4, -0.05, 0], [0.16, 0.03, 4.4], 0xdcfff8, { m: 'luz' }).cabo(
        [
          [s * 0.55, -0.3, -2.9],
          [s * 0.55, -0.3, 2.9],
        ],
        0.08,
        s > 0 ? 0x9fb4be : 0x2d8f86,
        0,
        'metal',
      );
  },
};
