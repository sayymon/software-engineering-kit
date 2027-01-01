// SPDX-License-Identifier: MIT
// Studio: set with cameras and lights, sound desk behind glass, editing room, 3D printer and the big stage at the end.
import type { Oficina } from '../oficina';
import { acaso } from '../telas';
import { cadeira, filmadora, GRAFITE, mesa, moldura, sofa } from './moveis';
import type { Tema } from './tema';

const ROSA = 0xff4d9d;
const CORES = [0xff4d9d, 0x7a5cff, 0x3fd0ff, 0xffc247];

function refletor(o: Oficina, x: number, z: number, ry: number, cor: number, h = 2.1): void {
  o.em(x, 0, z, ry, () => {
    for (let i = 0; i < 3; i++)
      o.cabo(
        [
          [0, 0.5, 0],
          [Math.sin(i * 2.1) * 0.35, 0, Math.cos(i * 2.1) * 0.35],
        ],
        0.014,
        0x1b1d24,
        0,
        'metal',
      );
    o.cilindro([0, 0.4, 0], 0.016, h - 0.4, 0x1b1d24, { m: 'metal' })
      .caixa([0, h, 0], [0.58, 0.44, 0.13], 0x20222b, { rx: 0.35, r: 0.02 })
      .caixa([0, h + 0.03, 0.075], [0.5, 0.36, 0.02], cor, { rx: 0.35, m: 'luz' });
  });
}

export const estudio: Tema = {
  cor: ROSA,
  parede: 0x3b2740,
  piso: 0x1c141f,
  teto: 0x16101a,
  longe: 0x180818,
  claridade: 0.7,
  rack: 0x241a28,
  aspecto: 1.6,
  // Reels, clappers and lenses.
  gaveta(o, c, i) {
    const l = c.largura - 0.02;
    const a = c.altura - 0.02;
    const k = Math.min(l, a);
    const cor = CORES[i % 4]!;
    o.caixa([c.x, c.y - a / 2, -0.02], [l, a, 0.06], 0x3d2d44, { r: 0.012 });
    if (i % 3 === 0) {
      o.cilindro([c.x, c.y - 0.01, 0.02], k * 0.4, 0.02, 0xc9c3d0, { rx: Math.PI / 2, m: 'metal', lados: 28 });
      for (let h = 0; h < 5; h++)
        o.cilindro([c.x + Math.cos(h * 1.257) * k * 0.23, c.y + Math.sin(h * 1.257) * k * 0.23 - 0.005, 0.032], k * 0.08, 0.01, 0x17111a, { rx: Math.PI / 2 });
    } else if (i % 3 === 1) {
      o.caixa([c.x, c.y - a * 0.38, 0.02], [l * 0.8, a * 0.52, 0.015], 0x17111a);
      for (let h = 0; h < 5; h++)
        o.caixa([c.x - l * 0.32 + h * l * 0.16, c.y + a * 0.18, 0.02], [l * 0.1, a * 0.15, 0.015], h % 2 ? 0xf5f0f7 : 0x17111a, { rz: -0.3 });
      o.caixa([c.x, c.y - a * 0.18, 0.029], [l * 0.6, a * 0.08, 0.003], cor, { m: 'luz' });
    } else
      o.cilindro([c.x, c.y - 0.03, 0.03], k * 0.38, 0.06, 0x17111a, { rx: Math.PI / 2, m: 'metal' })
        .cilindro([c.x, c.y - 0.004, 0.064], k * 0.27, 0.01, 0x3b4fae, { rx: Math.PI / 2, m: 'polido' })
        .aro([c.x, c.y, 0.062], k * 0.33, 0.006, cor, { m: 'luz' });
  },
  baias: [
    // Interview set.
    (o) => {
      o.caixa([0, 0, -1.5], [4.2, 3.1, 0.06], 0x4a2f6b).caixa([0, 0, -0.6], [4.2, 0.02, 1.8], 0x4a2f6b);
      for (let i = 0; i < 7; i++) o.caixa([-1.8 + i * 0.6, 0.3, -1.45], [0.05, 2.5, 0.03], i % 2 ? ROSA : 0x7a5cff, { m: 'luz' });
      sofa(o, 0, -0.95, 0, 1.6, 0xffc247);
      o.cilindro([1.25, 0, -0.75], 0.22, 0.45, 0xf5f0f7)
        .cilindro([1.25, 0.45, -0.75], 0.02, 0.22, GRAFITE)
        .caixa([1.25, 0.66, -0.75], [0.07, 0.16, 0.07], 0x17111a, { r: 0.03 });
      filmadora(o, -1, 0.65, Math.PI - 0.45, 1.3);
      refletor(o, -1.95, -0.1, 0.9, 0xfff0e0);
      refletor(o, 1.95, 0, -0.9, 0xffc9e4);
    },
    // Sound desk and booth.
    (o) => {
      for (let i = 0; i < 90; i++)
        o.caixa(
          [-2.12 + (i % 15) * 0.303, 1.15 + Math.floor(i / 15) * 0.36, -1.57],
          [0.27, 0.32, 0.03 + acaso(i) * 0.12],
          (i + Math.floor(i / 15)) % 2 ? 0x2a1c30 : 0x3f2a48,
        );
      o.caixa([0, 0.72, -0.65], [3.1, 0.1, 0.85], 0x2b2130, { rx: 0.14, r: 0.03 }).caixa([0, 0, -0.75], [2.7, 0.7, 0.5], 0x1c141f, { r: 0.03 });
      for (let c = 0; c < 24; c++) {
        const x = -1.4 + c * 0.121;
        for (let l = 0; l < 3; l++) o.cilindro([x, 0.88 - l * 0.013, -0.93 + l * 0.085], 0.022, 0.035, CORES[(l + Math.floor(c / 6)) % 4]!);
        o.caixa([x, 0.835, -0.5], [0.012, 0.012, 0.34], 0x0d090f, { rx: 0.14 }).caixa([x, 0.84, -0.4 - acaso(c * 3) * 0.22], [0.055, 0.03, 0.035], 0xf5f0f7, {
          r: 0.006,
        });
      }
      moldura(o, 'onda', 0, 2.05, -1.38, 2.3, 1.1);
      for (const s of [-1, 1]) {
        o.caixa([s * 1.55, 1.05, -1], [0.42, 0.68, 0.36], 0x17111a, { r: 0.03, ry: -s * 0.35 }).em(s * 1.55, 1.05, -1, -s * 0.35, () =>
          o
            .cilindro([0, 0.23, 0.18], 0.15, 0.03, 0x4a3d50, { rx: Math.PI / 2 })
            .cilindro([0, 0.52, 0.18], 0.07, 0.03, 0xffc247, { rx: Math.PI / 2 })
            .aro([0, 0.24, 0.2], 0.16, 0.01, ROSA, { m: 'luz' }),
        );
      }
      cadeira(o, 0, 0.3, 0.15, 0x7a5cff);
    },
    // 3D printer and models.
    (o) => {
      mesa(o, 0, -0.75, 3.5, 0.9, 0x5b4366);
      o.em(-0.95, 0.74, -0.8, 0, () => {
        for (const a of [-0.36, 0.36]) for (const b of [-0.3, 0.3]) o.caixa([a, 0, b], [0.05, 0.95, 0.05], 0xffc247, { m: 'polido' });
        o.caixa([0, 0, 0], [0.8, 0.07, 0.68], 0x20222b, { r: 0.02 })
          .caixa([0, 0.92, 0], [0.8, 0.06, 0.68], 0x20222b, { r: 0.02 })
          .caixa([0, 0.08, 0], [0.55, 0.02, 0.5], 0x8f879a, { m: 'metal' });
        for (let i = 0; i < 9; i++) o.cilindro([0, 0.1 + i * 0.035, 0], 0.16 - Math.abs(i - 4) * 0.014, 0.036, ROSA, { ry: i * 0.2, lados: 8 });
        o.cabo(
          [
            [-0.36, 0.56, 0],
            [0.36, 0.56, 0],
          ],
          0.014,
          0xd9d4e0,
          0,
          'metal',
        );
        o.vivo(
          [0, 0.46, 0],
          0,
          (k) => k.caixa([0, 0, 0], [0.13, 0.16, 0.13], 0x7a5cff, { r: 0.015 }).cilindro([0, -0.04, 0], 0.02, 0.05, 0xffc247, { m: 'luz' }),
          (g, t) => {
            g.position.x = Math.sin(t * 3.1) * 0.13;
          },
        );
      });
      o.vivo(
        [0.35, 1.18, -0.75],
        0,
        (k) => k.aro([0, 0, 0], 0.2, 0.07, 0x3fd0ff, { m: 'polido' }).aro([0, 0, 0], 0.32, 0.012, ROSA, { m: 'luz', rx: 1.1 }),
        (g, t) => {
          g.rotation.set(t * 0.5, t * 0.8, 0);
        },
      );
      o.cilindro([0.35, 0.74, -0.75], 0.2, 0.05, 0x20222b).monitor('render', [1.2, 0.74, -0.8], 0.78, { ry: -0.25 });
      moldura(o, 'render', 0, 2.35, -1.56, 2.4, 1.3);
      for (let i = 0; i < 4; i++) o.cilindro([-1.9, 0.02 + i * 0.12, 0], 0.16, 0.1, CORES[i]!, { lados: 28 });
    },
    // Editing room.
    (o) => {
      moldura(o, 'render', 0, 2.15, -1.56, 2.8, 1.55);
      for (const s of [-1, 1])
        o.caixa([s * 1.85, 1.35, -1.45], [0.4, 1.3, 0.26], 0x17111a, { r: 0.03 })
          .cilindro([s * 1.85, 1.7, -1.31], 0.15, 0.03, 0x4a3d50, { rx: Math.PI / 2 })
          .cilindro([s * 1.85, 2.15, -1.31], 0.15, 0.03, 0x4a3d50, { rx: Math.PI / 2 });
      mesa(o, 0, -0.6, 3, 0.8, 0x5b4366);
      for (const [x, tela] of [
        [-0.62, 'render'],
        [0.22, 'onda'],
      ] as const)
        o.monitor(tela, [x, 0.74, -0.75], 0.78, { ry: x * -0.15 });
      o.teclado([-0.4, 0.74, -0.38])
        .caixa([0.95, 0.74, -0.45], [0.46, 0.015, 0.32], 0x20222b, { r: 0.007, ry: -0.2 })
        .cabo(
          [
            [0.95, 0.77, -0.45],
            [1.05, 0.87, -0.35],
          ],
          0.007,
          0xf5f0f7,
        );
      cadeira(o, -0.1, 0.25, 0.2, ROSA);
    },
  ],
  fim(o) {
    // LED wall, camera on a crane and a rig of colored lights.
    o.caixa([0, 0, 0], [8.8, 4.2, 0.1], 0x120c16).caixa([0, 0.25, 0.1], [7.2, 3.5, 0.1], 0x0a0710).tela('render', [0, 2, 0.17], [7, 3.35]);
    o.cilindro([0, 0, 2.1], 1.7, 0.16, 0x2b2130, { lados: 48, m: 'polido' }).aro([0, 0.165, 2.1], 1.62, 0.022, ROSA, { m: 'luz', rx: Math.PI / 2 });
    o.cilindro([0, 0.16, 2], 0.2, 0.04, GRAFITE)
      .cilindro([0, 0.16, 2], 0.016, 1.35, 0xc9c3d0, { m: 'metal' })
      .caixa([0, 1.5, 2], [0.12, 0.22, 0.12], 0xc9c3d0, { m: 'metal', r: 0.05 })
      .caixa([0, 1.55, 2], [0.13, 0.03, 0.13], ROSA, { m: 'luz' });
    filmadora(o, 2.4, 4, Math.PI - 0.6, 1.4);
    filmadora(o, -2.5, 3.8, Math.PI + 0.7, 1.4);
    refletor(o, -3.6, 2.2, 1.2, 0xffd7ea, 2.4);
    refletor(o, 3.6, 2.2, -1.2, 0xd6e4ff, 2.4);
    o.caixa([0, 3.75, 2.3], [7.4, 0.07, 0.07], 0x8f879a, { m: 'metal' }).caixa([0, 3.95, 2.3], [7.4, 0.07, 0.07], 0x8f879a, { m: 'metal' });
    for (let i = 0; i < 6; i++) {
      const x = -3 + i * 1.2;
      o.cilindro([x, 3.42, 2.3], 0.13, 0.28, 0x17111a, { topo: 0.7 })
        .cilindro([x, 3.41, 2.3], 0.115, 0.02, CORES[i % 4]!, { m: 'luz' })
        .feixe([x, 3.4, 2.3], 0.7, 3.3, CORES[i % 4]!);
    }
  },
  pendurado(o) {
    // Lighting truss.
    for (const y of [-0.3, -0.52])
      for (const s of [-1, 1])
        o.cabo(
          [
            [-3.6, y, s * 0.12],
            [3.6, y, s * 0.12],
          ],
          0.02,
          0x8f879a,
          0,
          'metal',
        );
    for (let i = 0; i < 12; i++)
      o.cabo(
        [
          [-3.6 + i * 0.6, i % 2 ? -0.3 : -0.52, 0.12],
          [-3 + i * 0.6, i % 2 ? -0.52 : -0.3, 0.12],
        ],
        0.012,
        0x8f879a,
        0,
        'metal',
      );
    for (const [i, x] of [-2.4, -0.8, 0.8, 2.4].entries())
      o.cilindro([x, -0.82, 0], 0.12, 0.26, 0x17111a, { topo: 0.7 })
        .cilindro([x, -0.83, 0], 0.105, 0.02, CORES[i]!, { m: 'luz' })
        .feixe([x, -0.84, 0], 0.65, 3.2, CORES[i]!);
  },
};
