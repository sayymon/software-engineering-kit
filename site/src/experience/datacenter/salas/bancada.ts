// SPDX-License-Identifier: MIT
// Workbench: phones, watches and tablets on stands, soldering corner, tool wall, smart home and a giant phone taken apart.
import type { Oficina } from '../oficina';
import { acaso } from '../telas';
import { GRAFITE, MADEIRA, mesa, moldura, notebook, planta, sofa } from './moveis';
import type { Tema } from './tema';

const LIMA = 0xb4e34f;
const CORES = [0xf5785a, 0x4aa8d8, 0xb4e34f, 0xf3c33c, 0x9a7be0];

function celular(o: Oficina, x: number, y: number, z: number, h: number, ry = 0, rx = 0): void {
  o.em(x, y, z, ry, () =>
    o.caixa([0, 0, 0], [h * 0.5, h, h * 0.045], 0x1b1d24, { r: h * 0.02, rx, m: 'metal' }).tela('celular', [0, h / 2, h * 0.026], [h * 0.46, h * 0.95], { rx }),
  );
}
function relogio(o: Oficina, x: number, y: number, z: number, k = 1): void {
  o.caixa([x, y, z], [0.13 * k, 0.13 * k, 0.03 * k], 0x2a2d36, { r: 0.012, m: 'metal' }).tela(
    'relogio',
    [x, y + 0.065 * k, z + 0.016 * k],
    [0.115 * k, 0.115 * k],
  );
  o.caixa([x, y + 0.13 * k, z - 0.005], [0.085 * k, 0.12 * k, 0.012 * k], 0xf5785a).caixa(
    [x, y - 0.12 * k, z - 0.005],
    [0.085 * k, 0.12 * k, 0.012 * k],
    0xf5785a,
  );
}

export const bancada: Tema = {
  cor: LIMA,
  parede: 0x7d8a78,
  piso: 0x59605a,
  teto: 0x3d453d,
  longe: 0x1c2618,
  claridade: 0.98,
  rack: 0x4a5548,
  aspecto: 1.35,
  // Parts drawers: clear front, colored handle, and devices in some of them.
  gaveta(o, c, i) {
    const l = c.largura - 0.02;
    const a = c.altura - 0.02;
    const cor = CORES[Math.floor(acaso(i * 5) * 5)]!;
    o.caixa([c.x, c.y - a / 2, -0.02], [l, a, 0.07], 0xe6e9e0, { r: 0.012 }).caixa([c.x, c.y - a * 0.44, 0.012], [l * 0.88, a * 0.5, 0.012], 0x2d352c, {
      m: 'polido',
    });
    o.caixa([c.x, c.y + a * 0.2, 0.02], [l * 0.6, a * 0.16, 0.035], cor, { r: 0.008 });
    if (i % 2)
      o.caixa([c.x - l * 0.12, c.y - a * 0.38, 0.022], [Math.min(l, a) * 0.2, a * 0.38, 0.008], 0x14161b, { r: 0.004 }).caixa(
        [c.x - l * 0.12, c.y - a * 0.35, 0.028],
        [Math.min(l, a) * 0.16, a * 0.31, 0.004],
        cor,
        { m: 'luz' },
      );
    else
      for (let k = 0; k < 4; k++)
        o.cilindro([c.x - l * 0.25 + k * l * 0.16, c.y - a * 0.4 + acaso(i + k) * a * 0.15, 0.024], a * 0.07, 0.012, 0xc9cfc4, { rx: Math.PI / 2, m: 'metal' });
  },
  baias: [
    // Bench with devices under a magnifier.
    (o) => {
      // Tool board.
      o.caixa([0, 1.25, -1.55], [4.1, 1.6, 0.05], 0xd9a35f);
      for (let i = 0; i < 9; i++) {
        const x = -1.75 + i * 0.44;
        if (i % 3 === 0)
          o.caixa([x, 1.6, -1.49], [0.055, 0.62, 0.03], CORES[i % 5]!, { r: 0.015 }).caixa([x, 2.18, -1.49], [0.3, 0.1, 0.07], 0x8d949c, {
            m: 'metal',
            r: 0.02,
          });
        else if (i % 3 === 1) o.cilindro([x, 1.55, -1.48], 0.032, 0.26, CORES[i % 5]!).cilindro([x, 1.8, -1.48], 0.011, 0.4, 0xb8c0c8, { m: 'metal' });
        else
          o.caixa([x, 1.55, -1.49], [0.055, 0.6, 0.02], 0xb8c0c8, { m: 'metal' }).aro([x, 2.2, -1.48], 0.065, 0.022, 0xb8c0c8, {
            m: 'metal',
            arco: 4.6,
            rz: 2.4,
          });
      }
      mesa(o, 0, -0.75, 4, 0.9, MADEIRA, 0.84);
      o.caixa([-0.2, 0.84, -0.65], [1.5, 0.008, 0.6], 0x3a7d5c);
      // Phone opened in parts.
      for (let i = 0; i < 4; i++)
        o.caixa([-0.65 + i * 0.25, 0.85, -0.62], [0.17, 0.014, 0.34], [0x14161b, 0x2a7a4c, 0xf3c33c, 0xc9cfd6][i]!, {
          r: 0.006,
          m: i === 3 ? 'metal' : 'polido',
          ry: 0.05,
        });
      for (let k = 0; k < 7; k++) o.caixa([-0.43 + acaso(k) * 0.1, 0.865, -0.75 + k * 0.04], [0.035, 0.008, 0.025], 0x14161b);
      // Lens on an arm, with a ring of light.
      o.cabo(
        [
          [0.9, 0.84, -1],
          [0.75, 1.4, -1.05],
          [0.05, 1.45, -0.7],
        ],
        0.014,
        GRAFITE,
        0,
        'metal',
      )
        .aro([-0.1, 1.42, -0.62], 0.15, 0.02, 0xfaffea, { m: 'luz', rx: 1.2 })
        .cilindro([-0.1, 1.41, -0.62], 0.14, 0.012, 0xd8f0ff, { m: 'vidro', rx: -0.35 });
      celular(o, 1.05, 0.84, -0.75, 0.32, -0.3, -0.25);
      relogio(o, 1.45, 0.97, -0.75);
      notebook(o, -1.45, 0.84, -0.75, 0.35, 'terminal');
      for (const x of [-1, 0.6])
        o.cilindro([x, 0.56, 0.05], 0.18, 0.06, CORES[1]!)
          .cilindro([x, 0, 0.05], 0.028, 0.56, GRAFITE, { m: 'metal' })
          .cilindro([x, 0, 0.05], 0.2, 0.02, GRAFITE, { m: 'metal' });
    },
    // Smart home.
    (o) => {
      o.caixa([0, 0, -1.52], [4.4, 3, 0.05], 0xf0e8da).caixa([0, 0, -0.55], [3.6, 0.015, 1.7], 0x9fb890, { r: 0.007 });
      sofa(o, -0.75, -0.95, 0, 1.8, 0x5d7f8f);
      moldura(o, 'painel', -0.75, 2.15, -1.48, 1.7, 0.85);
      // Thermostat, speaker, lock and lamp.
      o.cilindro([0.85, 1.55, -1.48], 0.15, 0.04, 0xe6e9e0, { rx: Math.PI / 2, m: 'metal', lados: 32 })
        .cilindro([0.85, 1.55, -1.455], 0.12, 0.02, 0x14161b, { rx: Math.PI / 2, lados: 32 })
        .aro([0.85, 1.57, -1.43], 0.095, 0.01, 0xf5785a, { m: 'luz', arco: 4 });
      o.cilindro([0.95, 0, -0.95], 0.27, 0.5, MADEIRA, { lados: 28 })
        .cilindro([0.95, 0.5, -0.95], 0.1, 0.24, 0x3a4048, { lados: 28 })
        .aro([0.95, 0.745, -0.95], 0.085, 0.01, 0x4ad0ff, { m: 'luz', rx: Math.PI / 2 });
      o.caixa([1.75, 0, -1.47], [0.75, 2.2, 0.05], 0x4aa8d8, { r: 0.01 }).caixa([1.5, 1, -1.43], [0.1, 0.26, 0.05], 0x20242c, { r: 0.02 });
      for (let k = 0; k < 9; k++) o.caixa([1.475 + (k % 3) * 0.025, 1.1 + Math.floor(k / 3) * 0.035, -1.402], [0.015, 0.02, 0.004], LIMA, { m: 'luz' });
      planta(o, -2, -0.6, 1.2);
      // Robot vacuum.
      o.vivo(
        [0.3, 0, 0],
        0,
        (k) =>
          k
            .cilindro([0, 0.02, 0], 0.19, 0.08, 0x20242c, { lados: 32, m: 'polido' })
            .cilindro([0, 0.1, 0], 0.06, 0.025, 0xe6e9e0)
            .caixa([0, 0.1, 0.12], [0.05, 0.006, 0.02], LIMA, { m: 'luz' }),
        (g, t) => {
          g.position.set(Math.sin(t * 0.5) * 1.2, 0, Math.sin(t) * 0.25);
          g.rotation.y = t * 0.6;
        },
      );
    },
    // Test wall: many devices running at once.
    (o) => {
      o.caixa([0, 0.5, -1.45], [4.2, 2.5, 0.12], 0x3a4438, { r: 0.03 });
      for (let i = 0; i < 16; i++) celular(o, -1.83 + (i % 8) * 0.52, 0.72 + Math.floor(i / 8) * 1.1, -1.36, 0.72);
      for (let i = 0; i < 6; i++) relogio(o, -1.6 + i * 0.64, 2.82, -1.3, 0.8);
      mesa(o, 0, -0.35, 2.4, 0.6, MADEIRA);
      notebook(o, -0.5, 0.74, -0.35, 0.15, 'codigo');
      notebook(o, 0.4, 0.74, -0.35, -0.2, 'grafico');
      // Headset on a stand.
      o.cilindro([1, 0.74, -0.35], 0.07, 0.015, GRAFITE)
        .cilindro([1, 0.74, -0.35], 0.01, 0.24, GRAFITE)
        .caixa([1, 0.95, -0.33], [0.2, 0.11, 0.12], 0xf0f2ee, { r: 0.04, m: 'polido' })
        .caixa([1, 0.97, -0.265], [0.18, 0.07, 0.01], 0x14161b, { m: 'polido' });
    },
  ],
  fim(o) {
    // Giant phone in layers, turning.
    o.caixa([0, 0, 0], [8.8, 4.2, 0.1], 0x4e5a4b);
    for (const s of [-1, 1])
      for (let i = 0; i < 9; i++)
        o.caixa([s * 3.4 + ((i % 3) - 1) * 0.62, 0.5 + Math.floor(i / 3) * 1.15, 0.12], [0.56, 1.05, 0.08], 0x1b1d24, { r: 0.04 }).tela(
          i % 2 ? 'celular' : 'relogio',
          [s * 3.4 + ((i % 3) - 1) * 0.62, 1.025 + Math.floor(i / 3) * 1.15, 0.165],
          i % 2 ? [0.5, 0.98] : [0.5, 0.5],
        );
    o.cilindro([0, 0, 2.2], 1.25, 0.2, 0x3a4438, { m: 'metal', lados: 40 })
      .aro([0, 0.21, 2.2], 1.12, 0.02, LIMA, { m: 'luz', rx: Math.PI / 2 })
      .feixe([0, 4, 2.2], 1.2, 3.8, 0xf2ffd6);
    o.vivo(
      [0, 0.5, 2.2],
      0,
      (k) => {
        const camada = (z: number, cor: number, m: 'metal' | 'polido' | 'vidro') => k.caixa([0, 0, z], [1.25, 2.6, 0.05], cor, { r: 0.025, m });
        camada(-0.55, 0xc9cfd6, 'metal');
        for (let i = 0; i < 3; i++) k.cilindro([-0.36, 2.02 - i * 0.3, -0.62], 0.12, 0.05, 0x14161b, { rx: Math.PI / 2, m: 'polido' });
        // Battery and board.
        k.caixa([0.22, 0.25, -0.2], [0.6, 1.5, 0.07], 0x262b32, { r: 0.03 }).caixa([0.22, 1.35, -0.155], [0.4, 0.05, 0.006], 0xf3c33c, { m: 'luz' });
        k.caixa([-0.36, 0.2, -0.2], [0.42, 2.2, 0.04], 0x2a7a4c);
        for (let i = 0; i < 11; i++)
          k.caixa([-0.36 + (acaso(i) - 0.5) * 0.18, 0.32 + i * 0.185, -0.17], [0.1 + acaso(i * 3) * 0.12, 0.11, 0.035], i % 4 ? 0x14161b : 0xc9cfd6, {
            m: 'polido',
          });
        for (let i = 0; i < 8; i++)
          k.cabo(
            [
              [-0.2, 0.4 + i * 0.22, -0.172],
              [-0.52, 0.45 + i * 0.22, -0.172],
            ],
            0.004,
            LIMA,
            0,
            'luz',
          );
        camada(0.18, 0x20242c, 'polido');
        k.tela('celular', [0, 1.3, 0.21], [1.15, 2.46]);
        camada(0.55, 0xd8f0ff, 'vidro');
        for (const [a, b] of [
          [-0.57, 0.06],
          [0.57, 0.06],
          [-0.57, 2.52],
          [0.57, 2.52],
        ] as const)
          k.cabo(
            [
              [a, b, -0.55],
              [a, b, 0.55],
            ],
            0.008,
            0xb8c0c8,
            0,
            'metal',
          );
      },
      (g, t) => {
        g.rotation.y = Math.sin(t * 0.35) * 0.85;
        g.position.y = Math.sin(t) * 0.04;
      },
    );
  },
  pendurado(o) {
    for (const s of [-1, 1])
      o.caixa([s * 1.35, -0.45, 0], [0.24, 0.03, 2.8], 0xfaffee, { m: 'luz' })
        .caixa([s * 1.35, -0.42, 0], [0.3, 0.07, 2.9], 0xf3c33c)
        .cilindro([s * 1.35, -0.4, 1.1], 0.006, 0.4, GRAFITE)
        .cilindro([s * 1.35, -0.4, -1.1], 0.006, 0.4, GRAFITE);
  },
};
