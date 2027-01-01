// SPDX-License-Identifier: MIT
// Networks: patch panels full of cables, antennas, a map of the traffic, a switchboard and the satellite dish.
import type { Oficina } from '../oficina';
import { acaso } from '../telas';
import { cadeira, GRAFITE, mesa, moldura } from './moveis';
import type { Tema } from './tema';

const LARANJA = 0xff7a59;
const CABOS = [0xff7a59, 0x4fb3ff, 0xffd24a, 0x5fd38d, 0xc08bff, 0xf2f2f2];

/** Light running along a cable between two points. */
function pacote(o: Oficina, a: readonly [number, number, number], b: readonly [number, number, number], fase: number, cor: number, barriga = 0): void {
  o.vivo(
    [0, 0, 0],
    0,
    (k) => k.esfera([0, 0, 0], 0.045, cor, { m: 'luz' }),
    (g, t) => {
      const p = (t * 0.45 + fase) % 1;
      g.position.set(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - barriga * 4 * p * (1 - p), a[2] + (b[2] - a[2]) * p);
    },
  );
}

export const redes: Tema = {
  cor: LARANJA,
  parede: 0x5a4650,
  piso: 0x2a2029,
  teto: 0x2a2229,
  longe: 0x1c0c10,
  claridade: 0.85,
  rack: 0x241d26,
  aspecto: 3.2,
  // Switch: rows of ports with a plug and its cable.
  gaveta(o, c, i) {
    const l = c.largura - 0.014;
    const a = c.altura - 0.014;
    o.caixa([c.x, c.y - a / 2, 0], [l, a, 0.05], 0x4d4452, { m: 'metal', r: 0.008 });
    const n = Math.max(3, Math.round(l / 0.075));
    const p = (l * 0.88) / n;
    for (let k = 0; k < n; k++) {
      const x = c.x - l * 0.44 + (k + 0.5) * p;
      o.caixa([x, c.y - a * 0.3, 0.026], [p * 0.72, a * 0.4, 0.006], 0x0d0b10).caixa(
        [x, c.y + a * 0.24, 0.027],
        [p * 0.3, 0.012, 0.005],
        acaso(i * 7 + k) > 0.25 ? 0x5dff9e : 0xffb454,
        { m: 'luz' },
      );
      if (acaso(i * 13 + k * 3) > 0.45) {
        const cor = CABOS[(i + k) % 6]!;
        o.caixa([x, c.y - a * 0.24, 0.05], [p * 0.52, a * 0.26, 0.05], cor).cabo(
          [
            [x, c.y - a * 0.12, 0.075],
            [x + (acaso(i + k) - 0.5) * 0.12, c.y - a * 0.7, 0.12],
          ],
          0.007,
          cor,
          0.02,
        );
      }
    }
  },
  baias: [
    // Patch wall: a waterfall of cables.
    (o) => {
      o.caixa([0, 0.4, -1.4], [4.2, 2.6, 0.2], 0x2a222c, { m: 'metal', r: 0.02 });
      for (let l = 0; l < 6; l++) {
        o.caixa([0, 0.6 + l * 0.4, -1.29], [4, 0.2, 0.03], 0x5b5162, { m: 'metal' });
        for (let c = 0; c < 26; c++)
          o.caixa([-1.9 + c * 0.152, 0.65 + l * 0.4, -1.27], [0.09, 0.09, 0.01], 0x0d0b10).caixa(
            [-1.9 + c * 0.152, 0.76 + l * 0.4, -1.27],
            [0.03, 0.015, 0.012],
            acaso(l * 26 + c) > 0.2 ? 0x5dff9e : LARANJA,
            { m: 'luz' },
          );
      }
      for (let i = 0; i < 38; i++) {
        const de = [-1.9 + Math.floor(acaso(i) * 26) * 0.152, 0.69 + Math.floor(acaso(i * 3) * 6) * 0.4, -1.25] as const;
        const ate = [-1.9 + Math.floor(acaso(i * 5) * 26) * 0.152, 0.69 + Math.floor(acaso(i * 7) * 6) * 0.4, -1.25] as const;
        const frente = -1.1 + acaso(i * 11) * 0.25;
        o.cabo([de, [de[0], de[1] - 0.06, frente], [ate[0], ate[1] - 0.06, frente], ate], 0.013, CABOS[i % 6]!, 0.09);
      }
      for (let i = 0; i < 6; i++) pacote(o, [-2, 2.9, -0.95 + i * 0.05], [2, 2.9, -0.95 + i * 0.05], i / 6, CABOS[i]!, 0.12);
      for (let i = 0; i < 6; i++)
        o.cabo(
          [
            [-2.2, 2.9, -0.95 + i * 0.05],
            [2.2, 2.9, -0.95 + i * 0.05],
          ],
          0.016,
          CABOS[i]!,
          0.12,
        );
    },
    // Traffic desk.
    (o) => {
      moldura(o, 'rede', 0, 2.2, -1.56, 3.4, 1.7, 0x171218);
      mesa(o, 0, -0.6, 3, 0.75, 0x7c6470);
      for (const x of [-0.85, 0.35]) o.monitor(x < 0 ? 'terminal' : 'rede', [x, 0.74, -0.75], 0.78).teclado([x, 0.74, -0.4]);
      cadeira(o, -0.2, 0.3, 0.2, 0xb1503a);
      // Router with antennas.
      o.caixa([1.2, 0.74, -0.7], [0.4, 0.07, 0.26], 0xf2f2f2, { r: 0.03 });
      for (const k of [-1, 0, 1])
        o.cilindro([1.2 + k * 0.15, 0.8, -0.8], 0.011, 0.32, 0x22222a, { rz: -k * 0.22 }).caixa(
          [1.12 + k * 0.05, 0.77, -0.565],
          [0.02, 0.012, 0.006],
          0x5dff9e,
          { m: 'luz' },
        );
    },
    // Tower with waves.
    (o) => {
      for (const s of [-1, 1])
        for (const z of [-1, 1])
          o.cabo(
            [
              [s * 0.5, 0, -0.75 + z * 0.4],
              [s * 0.09, 2.7, -0.75 + z * 0.08],
            ],
            0.025,
            0xe2e6ee,
            0,
            'metal',
          );
      for (let i = 0; i < 6; i++) {
        const k = 1 - (i + 0.5) / 7;
        const y = i * 0.43 + 0.15;
        for (const z of [-1, 1])
          o.cabo(
            [
              [-0.5 * k - 0.05, y, -0.75 + z * 0.4 * k],
              [0.45 * k + 0.05, y + 0.4, -0.75 + z * 0.36 * k],
            ],
            0.014,
            i % 2 ? 0xe2e6ee : LARANJA,
          ).cabo(
            [
              [0.5 * k + 0.05, y, -0.75 + z * 0.4 * k],
              [-0.45 * k - 0.05, y + 0.4, -0.75 + z * 0.36 * k],
            ],
            0.014,
            i % 2 ? 0xe2e6ee : LARANJA,
          );
      }
      o.cilindro([0, 2.65, -0.75], 0.02, 0.45, 0xe2e6ee, { m: 'metal' }).esfera([0, 3.12, -0.75], 0.05, 0xff4d4d, { m: 'luz' });
      for (let i = 0; i < 3; i++)
        o.vivo(
          [0, 2.75, -0.7],
          0,
          (k) =>
            k
              .aro([0, 0, 0], 0.5, 0.012, LARANJA, { m: 'luz', arco: 1.5, rz: -0.75 })
              .aro([0, 0, 0], 0.5, 0.012, LARANJA, { m: 'luz', arco: 1.5, rz: Math.PI - 0.75 }),
          (g, t) => {
            g.scale.setScalar(0.25 + ((t * 0.5 + i / 3) % 1) * 1.5);
          },
        );
      for (const s of [-1, 1]) moldura(o, s < 0 ? 'onda' : 'grafico', s * 1.55, 1.8, -1.56, 1.15, 0.72);
    },
  ],
  fim(o) {
    o.caixa([0, 0, 0], [8.8, 4.2, 0.1], 0x2a1c24).tela('rede', [0, 2.6, 0.08], [5.6, 2.8]);
    // Satellite dish on a base that turns.
    o.cilindro([0, 0, 2.3], 0.75, 0.25, 0x4d4452, { m: 'metal', topo: 0.85, lados: 32 }).aro([0, 0.27, 2.3], 0.6, 0.02, LARANJA, { m: 'luz', rx: Math.PI / 2 });
    o.vivo(
      [0, 0.25, 2.3],
      0,
      (k) => {
        k.cilindro([0, 0, 0], 0.16, 0.85, 0xc9ced9, { m: 'metal', topo: 0.7 });
        k.em(0, 1.35, 0.1, 0, () => {
          for (let i = 0; i < 6; i++)
            k.cilindro([0, -0.04 + i * 0.05, 0.04 + i * 0.05], 0.3 + i * 0.15, 0.03, 0xf4f1f3, { rx: Math.PI / 2 - 0.7, topo: 0.96, lados: 40 });
          for (let i = 0; i < 3; i++)
            k.cabo(
              [
                [Math.cos(i * 2.1) * 0.8, 0.35 + Math.sin(i * 2.1) * 0.55, 0.3],
                [0, 0.62, 0.85],
              ],
              0.014,
              0x8f8794,
              0,
              'metal',
            );
          k.esfera([0, 0.62, 0.85], 0.07, LARANJA, { m: 'luz' });
        });
      },
      (g, t) => {
        g.rotation.y = Math.sin(t * 0.4) * 0.7;
      },
    );
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const x = s * (3.7 - i * 0.05);
        o.caixa([x, 0, 0.8 + i * 1.2], [0.7, 1.9, 0.75], 0x2a222c, { r: 0.03, m: 'metal' });
        for (let k = 0; k < 7; k++) o.caixa([x - s * 0.355, 0.25 + k * 0.22, 0.8 + i * 1.2], [0.012, 0.03, 0.5], CABOS[(k + i) % 6]!, { m: 'luz' });
        o.cabo(
          [
            [x, 1.9, 0.8 + i * 1.2],
            [s * 0.6, 0.3, 2.3],
          ],
          0.03,
          CABOS[i]!,
          -0.5,
        );
      }
    o.caixa([0, 0, 0], [0.01, 0.01, 0.01], GRAFITE);
  },
  pendurado(o) {
    for (let i = 0; i < 6; i++)
      o.cabo(
        [
          [-0.7 + i * 0.28, -0.22, -2.95],
          [-0.7 + i * 0.28, -0.22, 0],
          [-0.7 + i * 0.28, -0.22, 2.95],
        ],
        0.024,
        CABOS[i]!,
        0.16,
      );
    for (const s of [-1, 1]) o.caixa([s * 1.6, -0.05, 0], [0.12, 0.03, 3.2], 0xffe3d6, { m: 'luz' });
  },
};
