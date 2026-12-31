// SPDX-License-Identifier: MIT
// Server room: blinking units, cooling, cable trays, operations desk and the cold aisle behind glass.
import { acaso } from '../telas';
import { cadeira, GRAFITE, maquina, mesa, moldura } from './moveis';
import type { Tema } from './tema';

const AZUL = 0x3ea6ff;
const CABOS = [0x2f7de0, 0xf2b632, 0x34b37a, 0xe0524d];

export const servidores: Tema = {
  cor: AZUL,
  parede: 0x39465a,
  piso: 0x1a2230,
  teto: 0x1c2430,
  longe: 0x061327,
  claridade: 0.8,
  rack: 0x171b24,
  aspecto: 5,
  // Server unit: grille, handles, disks and lights.
  gaveta(o, c, i) {
    const l = c.largura - 0.012;
    const a = c.altura - 0.012;
    o.caixa([c.x, c.y - a / 2, 0], [l, a, 0.05], 0x3a4352, { m: 'metal' });
    for (const s of [-1, 1]) o.caixa([c.x + s * (l / 2 - 0.012), c.y - a * 0.35, 0.035], [0.012, a * 0.7, 0.025], 0xb4bfd0, { m: 'metal' });
    const n = Math.max(2, Math.round((l * 0.6) / 0.075));
    for (let k = 0; k < n; k++)
      o.caixa([c.x - l * 0.4 + (k + 0.5) * ((l * 0.6) / n), c.y - a * 0.32, 0.026], [((l * 0.6) / n) * 0.86, a * 0.64, 0.01], 0x11151c);
    for (let k = 0; k < 4; k++)
      if (acaso(i * 11 + k) > 0.25)
        o.caixa([c.x + l * 0.27 + k * l * 0.045, c.y - 0.006, 0.028], [l * 0.025, 0.013, 0.008], acaso(i * 3 + k) > 0.88 ? 0xffb454 : k % 2 ? 0x4dffa6 : AZUL, {
          m: 'luz',
        });
  },
  baias: [
    // Row of machines behind glass, with cables overhead.
    (o) => {
      for (let i = 0; i < 6; i++) maquina(o, -1.75 + i * 0.7, -1.15, 2.3, i % 3 === 1 ? 0x4dffa6 : AZUL, i);
      for (const x of [-1.15, 1.15]) o.caixa([x, 0, -0.35], [2.2, 2.75, 0.03], 0x9fd0ff, { m: 'vidro' });
      for (const x of [-2.25, 0, 2.25]) o.caixa([x, 0, -0.35], [0.06, 2.8, 0.07], 0xaab6c8, { m: 'metal' });
      o.caixa([0, 2.78, -0.35], [4.6, 0.07, 0.08], 0xaab6c8, { m: 'metal' }).caixa([0, 2.95, -1.05], [4.5, 0.04, 0.4], 0x7d899c, { m: 'metal' });
      for (let i = 0; i < 12; i++)
        o.cabo(
          [
            [-2.2, 3.02 + (i % 2) * 0.05, -1.2 + i * 0.026],
            [2.2, 3.02 + (i % 2) * 0.05, -1.2 + i * 0.026],
          ],
          0.014,
          CABOS[i % 4]!,
        );
    },
    // Operations desk.
    (o) => {
      moldura(o, 'painel', 0, 2.25, -1.56, 2.9, 1.45);
      for (const s of [-1, 1]) moldura(o, 'grafico', s * 1.85, 2.25, -1.56, 0.62, 1.4);
      mesa(o, 0, -0.6, 3.2, 0.75, 0x56657c);
      for (const [x, tela] of [
        [-1, 'terminal'],
        [0, 'grafico'],
        [1, 'terminal'],
      ] as const)
        o.monitor(tela, [x, 0.74, -0.75], 0.72, { ry: -x * 0.2 }).teclado([x, 0.74, -0.42]);
      cadeira(o, -0.6, 0.25, 0.25, AZUL);
      cadeira(o, 0.8, 0.22, -0.3, 0x2c3850);
    },
    // Cooling: fans that turn and pipes.
    (o) => {
      o.caixa([0, 0, -1.2], [4.2, 2.8, 0.65], 0x8a96a8, { m: 'metal', r: 0.03 });
      for (const [i, x] of [-1.35, 0, 1.35].entries()) {
        o.cilindro([x, 1.85, -0.87], 0.58, 0.03, 0x0d1118, { rx: Math.PI / 2, lados: 36 }).aro([x, 1.865, -0.84], 0.58, 0.035, 0xd3dbe7, { m: 'metal' });
        for (const r of [0.2, 0.38]) o.aro([x, 1.865, -0.79], r, 0.008, 0xd3dbe7, { m: 'metal' });
        o.vivo(
          [x, 1.865, -0.83],
          0,
          (k) => {
            k.cilindro([0, -0.03, 0], 0.1, 0.06, AZUL, { rx: Math.PI / 2 });
            for (let p = 0; p < 5; p++)
              k.em(0, 0, 0, 0, () =>
                k.caixa([Math.cos((p / 5) * 6.283) * 0.3, Math.sin((p / 5) * 6.283) * 0.3 - 0.08, 0], [0.42, 0.16, 0.012], 0x5b6a80, {
                  rz: (p / 5) * 6.283,
                  rx: 0.4,
                }),
              );
          },
          (g, t) => {
            g.rotation.z = t * (5 + i);
          },
        );
        o.caixa([x, 0.35, -0.86], [0.9, 0.55, 0.02], 0x2c3850);
        for (let k = 0; k < 6; k++) o.caixa([x, 0.4 + k * 0.08, -0.845], [0.82, 0.03, 0.02], 0x55637a, { rx: 0.5 });
      }
      for (const s of [-1, 1])
        o.cabo(
          [
            [s * 2.05, 0, -0.7],
            [s * 2.05, 3.4, -0.7],
          ],
          0.085,
          s > 0 ? 0xd8574a : AZUL,
          0,
          'polido',
        ).aro([s * 2.05, 1.25, -0.56], 0.13, 0.018, 0xf2b632, { m: 'metal' });
    },
    // Someone was changing a part.
    (o) => {
      for (const x of [-1.6, -0.9, 0.95, 1.65]) maquina(o, x, -1.15, 2.3, AZUL, x + 9);
      o.caixa([0, 0, -1.2], [0.6, 2.3, 0.6], 0x10131a).caixa([0, 1.05, -0.65], [0.5, 0.1, 0.9], 0x4a5568, { m: 'metal' });
      for (let i = 0; i < 6; i++) o.caixa([-0.18 + i * 0.07, 1.15, -0.6], [0.04, 0.05, 0.5], [0x2f9e78, 0x1d2230][i % 2]!);
      for (let i = 0; i < 7; i++)
        o.cabo(
          [
            [-0.2 + i * 0.06, 2.15 - i * 0.1, -0.9],
            [-0.35 + i * 0.12, 1.2, -0.88],
          ],
          0.01,
          CABOS[i % 4]!,
          0.1,
        );
      o.em(0.75, 0, -0.1, 0.4, () => {
        o.caixa([0, 0.62, 0], [0.6, 0.04, 0.42], 0x8a96a8, { m: 'metal' }).caixa([0, 0.2, 0], [0.6, 0.04, 0.42], 0x8a96a8, { m: 'metal' });
        for (const a of [-0.27, 0.27])
          for (const b of [-0.18, 0.18]) o.cilindro([a, 0.05, b], 0.012, 0.6, GRAFITE, { m: 'metal' }).esfera([a, 0.035, b], 0.035, 0x111318);
        o.caixa([0.05, 0.24, 0], [0.4, 0.16, 0.2], 0xe0524d, { r: 0.02 });
      });
      o.em(0.72, 0.66, -0.1, 0.4, () =>
        o.caixa([0, 0, 0], [0.32, 0.02, 0.22], 0xb9c0cf, { m: 'metal' }).tela('terminal', [0, 0.12, -0.13], [0.32, 0.2], { rx: -0.25 }),
      );
    },
  ],
  fim(o) {
    // Cold aisle: two rows getting smaller, a wall of light and the control panel.
    o.caixa([0, 0, 0], [8.8, 4.2, 0.1], 0x101b2e).tela('painel', [0, 2.55, 0.08], [4.4, 2.2]);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 6; i++) o.em(s * 3.55, 0, 0.75 + i * 0.68, -s * (Math.PI / 2), () => maquina(o, 0, 0, 2.7, i % 2 ? 0x4dffa6 : AZUL, i + s * 9));
      o.caixa([s * 3.1, 2.78, 2.4], [0.05, 0.03, 4.2], AZUL, { m: 'luz' }).caixa([s * 2.9, 0.005, 2.4], [0.05, 0.012, 4.2], AZUL, { m: 'luz' });
      for (let i = 0; i < 7; i++)
        o.cabo(
          [
            [s * (3.35 + i * 0.05), 3.05, 0.2],
            [s * (3.35 + i * 0.05), 3.05, 4.8],
          ],
          0.018,
          CABOS[i % 4]!,
        );
    }
    for (let i = 0; i < 12; i++) o.caixa([((i % 4) - 1.5) * 1.2, 0.004, 0.9 + Math.floor(i / 4) * 1.3], [1.05, 0.01, 1.1], 0x46546b, { m: 'metal' });
    o.em(0, 0, 1.5, 0, () =>
      o.caixa([0, 0, 0], [2.4, 0.95, 0.6], 0x2b3850, { r: 0.04, m: 'metal' }).caixa([0, 0.95, 0.03], [2.5, 0.03, 0.7], AZUL, { m: 'luz' }),
    );
    for (const x of [-0.75, 0, 0.75]) o.monitor(x ? 'terminal' : 'grafico', [x, 0.98, 1.45], 0.66);
  },
  pendurado(o) {
    // Cable tray and strip lights.
    o.caixa([0, -0.45, 0], [0.7, 0.03, 5.8], 0x7d899c, { m: 'metal' });
    for (const s of [-1, 1])
      o.caixa([s * 0.35, -0.45, 0], [0.02, 0.12, 5.8], 0x7d899c, { m: 'metal' }).caixa([s * 1.5, -0.06, 0], [0.12, 0.03, 3], 0xd9ecff, { m: 'luz' });
    for (let i = 0; i < 9; i++)
      o.cabo(
        [
          [-0.26 + i * 0.065, -0.39, -2.9],
          [-0.26 + ((i * 4) % 9) * 0.065, -0.39, 2.9],
        ],
        0.022,
        CABOS[i % 4]!,
      );
  },
};
