// SPDX-License-Identifier: MIT
// Cloud: open sky, floating platforms, containers with a crane, a delivery line and drones.
import type { Oficina } from '../oficina';
import { acaso } from '../telas';
import { moldura, planta } from './moveis';
import type { Tema } from './tema';

const CEU = 0x6fc4ff;
const CORES = [0x3f8fe0, 0xf08a4b, 0x46b98a, 0xf2c14e, 0xe26d7d, 0x7c7ff0];

export function nuvemzinha(o: Oficina, x: number, y: number, z: number, k: number): void {
  for (const [a, b, c, r] of [
    [0, 0, 0, 0.34],
    [0.32, -0.05, 0.04, 0.26],
    [-0.34, -0.06, 0, 0.25],
    [0.12, 0.17, -0.06, 0.25],
    [-0.14, 0.13, 0.05, 0.22],
    [0.58, -0.12, 0, 0.15],
    [-0.58, -0.12, 0.02, 0.15],
  ] as const)
    o.esfera([x + a * k, y + b * k, z + c * k], [r * k, r * k * 0.82, r * k], 0xf7fbff);
}
function conteiner(o: Oficina, x: number, y: number, z: number, cor: number, ry = 0): void {
  o.em(x, y, z, ry, () => {
    o.caixa([0, 0, 0], [1.25, 0.55, 0.55], cor);
    for (let i = 0; i < 12; i++)
      o.caixa([-0.56 + i * 0.102, 0.03, 0.28], [0.04, 0.49, 0.02], cor).caixa([-0.56 + i * 0.102, 0.03, -0.28], [0.04, 0.49, 0.02], cor);
    for (const a of [-0.61, 0.61]) for (const b of [-0.27, 0.27]) o.caixa([a, 0, b], [0.05, 0.56, 0.05], 0xe9eef5, { m: 'metal' });
    o.caixa([-0.2, 0.2, 0.293], [0.34, 0.14, 0.004], 0xffffff);
  });
}

export const nuvem: Tema = {
  cor: CEU,
  parede: 0x9cc4e4,
  piso: 0xb4cfe4,
  teto: 0x86b4da,
  longe: 0x8fc0e8,
  claridade: 1.1,
  rack: 0xe4edf6,
  aspecto: 1.9,
  // Little shipping containers.
  gaveta(o, c, i) {
    const l = c.largura - 0.022;
    const a = c.altura - 0.022;
    const cor = CORES[(i * 5 + Math.floor(acaso(i * 3) * 4)) % 6]!;
    o.caixa([c.x, c.y - a / 2, -0.03], [l, a, 0.1], cor);
    const n = Math.max(3, Math.round(l / 0.045));
    for (let k = 0; k < n; k++) o.caixa([c.x - l / 2 + (k + 0.5) * (l / n), c.y - a * 0.42, 0.024], [(l / n) * 0.45, a * 0.84, 0.014], cor);
    o.caixa([c.x, c.y - a * 0.14, 0.034], [l * 0.5, a * 0.3, 0.004], 0xffffff);
  },
  baias: [
    // Port: stacked containers and a crane.
    (o) => {
      o.tela('ceu', [0, 1.9, -1.57], [4.6, 3]);
      for (const [x, y, c] of [
        [-1.4, 0, 0],
        [0, 0, 1],
        [1.4, 0, 2],
        [-0.75, 0.56, 3],
        [0.7, 0.56, 4],
        [-0.1, 1.12, 5],
      ] as const)
        conteiner(o, x, y, -0.95, CORES[c]!, (acaso(x + y) - 0.5) * 0.06);
      for (const x of [-2.1, 2.1]) o.caixa([x, 0, -0.5], [0.13, 2.9, 0.13], 0xf2c14e);
      o.caixa([0, 2.85, -0.5], [4.5, 0.16, 0.2], 0xf2c14e);
      o.vivo(
        [0, 0, -0.5],
        0,
        (k) => {
          k.caixa([0, 2.7, 0], [0.36, 0.16, 0.3], 0x3a4860, { m: 'metal' });
          for (const s of [-1, 1])
            k.cabo(
              [
                [s * 0.1, 2.7, 0],
                [s * 0.4, 2.2, 0],
              ],
              0.01,
              0x2a3140,
            );
          k.em(0, 1.72, 0, 0, () => conteiner(k, 0, 0, 0, 0x46b98a));
        },
        (g, t) => {
          g.position.x = Math.sin(t * 0.5) * 1.1;
        },
      );
    },
    // Islands in the air, linked by light.
    (o) => {
      o.tela('ceu', [0, 1.9, -1.57], [4.6, 3]);
      [
        [-1.35, 0.9, -0.8],
        [0.1, 1.5, -1],
        [1.45, 0.75, -0.75],
      ].forEach(([x, y, z], i) =>
        o.vivo(
          [x!, y!, z!],
          0,
          (k) => {
            k.cilindro([0, 0, 0], 0.52, 0.1, 0xffffff, { m: 'polido', lados: 32 })
              .cilindro([0, -0.38, 0], 0.12, 0.38, 0xb9cfe2, { topo: 4, lados: 9 })
              .aro([0, 0.05, 0], 0.53, 0.016, CEU, { m: 'luz', rx: Math.PI / 2 });
            for (let b = 0; b < 5; b++)
              k.caixa([Math.cos(b * 1.3) * 0.27, 0.1, Math.sin(b * 1.3) * 0.27], [0.17, 0.2 + acaso(b + i * 5) * 0.42, 0.17], CORES[(b + i) % 6]!, {
                r: 0.012,
              });
            nuvemzinha(k, 0, -0.42, 0.1, 0.8);
          },
          (g, t) => {
            g.position.y = Math.sin(t * 0.8 + i * 2) * 0.07;
          },
        ),
      );
      o.cabo(
        [
          [-1.35, 1.05, -0.8],
          [0.1, 1.65, -1],
          [1.45, 0.9, -0.75],
        ],
        0.012,
        CEU,
        0.12,
        'luz',
      );
      planta(o, -2, 0.2, 0.7, 0xffffff);
    },
    // Delivery line: boxes that go through the gate.
    (o) => {
      moldura(o, 'terminal', -1.1, 2.3, -1.56, 1.7, 1.06, 0xffffff);
      moldura(o, 'painel', 1, 2.3, -1.56, 2, 1.06, 0xffffff);
      o.caixa([0, 0.62, -0.7], [4.2, 0.08, 0.62], 0x3a4860, { m: 'metal' });
      for (let i = 0; i < 20; i++) o.cilindro([-2 + i * 0.21, 0.66, -0.98], 0.045, 0.56, 0xaab9ca, { rx: Math.PI / 2, m: 'metal' });
      for (const x of [-1.8, -0.6, 0.6, 1.8]) o.caixa([x, 0, -0.7], [0.08, 0.62, 0.5], 0x3a4860, { m: 'metal' });
      for (const s of [-1, 1]) o.caixa([0, 0.7, -0.7 + s * 0.42], [0.5, 0.85, 0.09], 0xffffff, { r: 0.03 });
      o.caixa([0, 1.5, -0.7], [0.5, 0.16, 0.94], 0xffffff, { r: 0.03 })
        .caixa([0.255, 1.55, -0.7], [0.01, 0.06, 0.6], 0x46e08a, { m: 'luz' })
        .caixa([0, 1.56, -0.225], [0.4, 0.05, 0.01], 0x46e08a, { m: 'luz' });
      for (let i = 0; i < 4; i++)
        o.vivo(
          [0, 0.72, -0.7],
          0,
          (k) => k.caixa([0, 0, 0], [0.34, 0.3, 0.34], CORES[i]!, { r: 0.02 }).caixa([0, 0.001, 0], [0.06, 0.302, 0.345], 0xf2dcb5),
          (g, t) => {
            g.position.x = -2 + ((t * 0.4 + i) % 4);
          },
        );
    },
  ],
  fim(o) {
    o.tela('ceu', [0, 2.1, 0.02], [8.8, 4.2]);
    // Server island over the clouds, with stairs of light.
    o.vivo(
      [0, 0.75, 2],
      0,
      (k) => {
        k.cilindro([0, 0, 0], 1.7, 0.18, 0xffffff, { m: 'polido', lados: 48 }).aro([0, 0.09, 0], 1.72, 0.03, CEU, { m: 'luz', rx: Math.PI / 2 });
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2;
          const h = 0.8 + acaso(i * 3) * 1.1;
          k.em(Math.cos(a) * 1.05, 0.18, Math.sin(a) * 1.05, -a + Math.PI / 2, () => {
            k.caixa([0, 0, 0], [0.46, h, 0.36], 0xf4f8fc, { r: 0.03, m: 'polido' });
            for (let l = 0; l < h / 0.16 - 1; l++) k.caixa([0, 0.09 + l * 0.16, 0.183], [0.36, 0.06, 0.006], CORES[(i + l) % 6]!);
          });
        }
        k.cilindro([0, 0.18, 0], 0.4, 2, 0xcfe8ff, { m: 'vidro' }).cilindro([0, 0.18, 0], 0.09, 2, CEU, { m: 'luz' });
      },
      (g, t) => {
        g.rotation.y = t * 0.12;
        g.position.y = Math.sin(t * 0.7) * 0.06;
      },
    );
    for (let i = 0; i < 9; i++) nuvemzinha(o, -3.6 + i * 0.9, 0.28 + acaso(i) * 0.2, 1.2 + acaso(i * 3) * 1.9, 1 + acaso(i * 5) * 0.8);
    for (const s of [-1, 1]) {
      conteiner(o, s * 3.3, 0, 3.7, CORES[s + 2]!, s * 0.5);
      conteiner(o, s * 3.35, 0.56, 3.7, CORES[s + 3]!, s * 0.3);
    }
  },
  pendurado(o) {
    nuvemzinha(o, -1.4, -0.5, 0.6, 1.2);
    nuvemzinha(o, 1.5, -0.35, -1.4, 0.95);
    // Drone with a parcel.
    o.vivo(
      [0.3, -1, 0],
      0,
      (k) => {
        k.caixa([0, 0, 0], [0.26, 0.09, 0.26], 0xffffff, { r: 0.04, m: 'polido' }).caixa([0, -0.22, 0], [0.2, 0.18, 0.2], 0xf2c14e, { r: 0.015 });
        for (const a of [-1, 1])
          for (const b of [-1, 1])
            k.cabo(
              [
                [0, 0.05, 0],
                [a * 0.24, 0.09, b * 0.24],
              ],
              0.014,
              0x3a4860,
            )
              .cilindro([a * 0.24, 0.1, b * 0.24], 0.13, 0.006, 0x9cc4e4, { m: 'vidro' })
              .esfera([a * 0.24, 0.07, b * 0.24], 0.015, a > 0 ? 0x46e08a : 0xff5d5d, { m: 'luz' });
      },
      (g, t) => {
        g.position.set(Math.sin(t * 0.6) * 0.6, Math.sin(t * 1.7) * 0.06, Math.cos(t * 0.45) * 1.4);
        g.rotation.y = t * 0.3;
      },
    );
  },
};
