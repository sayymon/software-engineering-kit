// SPDX-License-Identifier: MIT
// AI lab: robots in their charging docks, a brain made of light, robotic arm, accelerators and a wall of conversations.
import type { Oficina } from '../oficina';
import { acaso } from '../telas';
import { cadeira, GRAFITE, maquina, mesa, moldura } from './moveis';
import type { Tema } from './tema';

const ROXO = 0xa98bff;
const BRANCO = 0xe9ecf8;

/** Robot waiting in a dock, simpler than the host of the building. */
function robo(o: Oficina, x: number, z: number, cor: number): void {
  o.cilindro([x, 0, z], 0.5, 0.1, 0x2a2745, { m: 'metal', lados: 30 }).aro([x, 0.105, z], 0.42, 0.016, cor, { m: 'luz', rx: Math.PI / 2 });
  for (const s of [-1, 1]) {
    o.caixa([x + s * 0.12, 0.12, z + 0.04], [0.16, 0.08, 0.27], cor, { r: 0.03 })
      .cilindro([x + s * 0.12, 0.18, z], 0.055, 0.5, BRANCO)
      .esfera([x + s * 0.12, 0.44, z + 0.01], 0.068, GRAFITE);
    o.esfera([x + s * 0.28, 1.17, z], 0.075, GRAFITE)
      .cilindro([x + s * 0.32, 0.78, z], 0.05, 0.36, BRANCO, { rz: s * 0.12 })
      .esfera([x + s * 0.35, 0.74, z], 0.06, cor);
  }
  o.caixa([x, 0.7, z], [0.42, 0.56, 0.28], BRANCO, { r: 0.1, m: 'polido' }).cilindro([x, 0.985, z + 0.13], 0.07, 0.03, cor, { rx: Math.PI / 2, m: 'luz' });
  o.cilindro([x, 1.24, z], 0.05, 0.09, GRAFITE)
    .caixa([x, 1.32, z], [0.4, 0.31, 0.32], BRANCO, { r: 0.1, m: 'polido' })
    .caixa([x, 1.375, z + 0.135], [0.32, 0.2, 0.05], 0x0a0c18, { r: 0.02, m: 'polido' });
  for (const s of [-1, 1]) o.caixa([x + s * 0.07, 1.43, z + 0.162], [0.03, 0.085, 0.004], cor, { m: 'luz' });
}

export const ia: Tema = {
  cor: ROXO,
  parede: 0x3c3663,
  piso: 0x211d3b,
  teto: 0x1b1832,
  longe: 0x0d0922,
  claridade: 0.75,
  rack: 0x2a2548,
  aspecto: 2,
  // Neural modules: dark cartridge with a window of light.
  gaveta(o, c, i) {
    const l = c.largura - 0.02;
    const a = c.altura - 0.02;
    const cor = [ROXO, 0x6fd3ff, 0xff8fd0][i % 3]!;
    o.caixa([c.x, c.y - a / 2, 0], [l, a, 0.05], 0x4a4276, { r: 0.014, m: 'polido' }).caixa([c.x, c.y - a * 0.2, 0.022], [l * 0.8, a * 0.42, 0.01], 0x0c0a1c, {
      m: 'polido',
    });
    const n = 6;
    for (let k = 0; k < n; k++) {
      const h = a * 0.3 * (0.25 + acaso(i * 7 + k) * 0.75);
      o.caixa([c.x + ((k - (n - 1) / 2) * l * 0.68) / n, c.y - a * 0.15, 0.029], [(l * 0.4) / n, h, 0.004], cor, { m: 'luz' });
    }
  },
  baias: [
    // Dock with three robots.
    (o) => {
      robo(o, -1.35, -0.75, 0x6fd3ff);
      robo(o, 0, -0.75, ROXO);
      robo(o, 1.35, -0.75, 0xff8fd0);
      for (const x of [-1.35, 0, 1.35])
        o.caixa([x, 0, -1.4], [0.95, 2.4, 0.14], 0x2a2745, { r: 0.05 })
          .aro([x, 1.5, -1.31], 0.4, 0.014, 0x8f7bff, { m: 'luz' })
          .cilindro([x, 0.1, -0.75], 0.5, 2.15, 0xb8a8ff, { m: 'vidro', lados: 30 })
          .cilindro([x, 2.25, -0.75], 0.52, 0.12, 0x2a2745, { m: 'metal', lados: 30 });
      o.tela('conversa', [-2, 1.7, -1.3], [0.5, 0.5]).tela('conversa', [2, 1.7, -1.3], [0.5, 0.5]);
    },
    // Robotic arm sorting blocks.
    (o) => {
      mesa(o, 0, -0.75, 3.3, 1, 0x4a4276, 0.8);
      o.cilindro([0, 0.8, -0.85], 0.2, 0.12, GRAFITE, { m: 'metal' });
      o.vivo(
        [0, 0.92, -0.85],
        0,
        (k) => {
          k.cilindro([0, 0, 0], 0.13, 0.2, 0xff9d5c, { m: 'polido' }).esfera([0, 0.24, 0], 0.12, GRAFITE, { m: 'metal' });
          k.cabo(
            [
              [0, 0.24, 0],
              [0, 0.86, -0.12],
            ],
            0.065,
            0xff9d5c,
            0,
            'polido',
          ).esfera([0, 0.86, -0.12], 0.095, GRAFITE, { m: 'metal' });
          k.cabo(
            [
              [0, 0.86, -0.12],
              [0, 0.7, 0.42],
            ],
            0.05,
            0xff9d5c,
            0,
            'polido',
          )
            .esfera([0, 0.7, 0.42], 0.065, GRAFITE, { m: 'metal' })
            .cilindro([0, 0.44, 0.44], 0.03, 0.24, 0xc7cedd, { m: 'metal' });
          for (const s of [-1, 1]) k.caixa([s * 0.05, 0.3, 0.44], [0.02, 0.15, 0.05], 0xc7cedd, { m: 'metal' });
          k.caixa([0, 0.24, 0.44], [0.09, 0.09, 0.09], ROXO, { m: 'luz', r: 0.012 });
        },
        (g, t) => {
          g.rotation.y = Math.sin(t * 0.7) * 1.15;
        },
      );
      for (let i = 0; i < 10; i++)
        o.caixa([(i < 5 ? -1.35 : 1.05) + (i % 5) * 0.11, 0.8, -0.6 + acaso(i) * 0.25], [0.09, 0.09, 0.09], [ROXO, 0x6fd3ff, 0xff8fd0][i % 3]!, {
          r: 0.012,
          ry: acaso(i),
        });
      moldura(o, 'cerebro', 0, 2.25, -1.56, 2.5, 1.4, 0x14112a);
    },
    // Machines that train models.
    (o) => {
      for (let i = 0; i < 6; i++) maquina(o, -1.72 + i * 0.69, -1.15, 2.35, i % 2 ? 0x6fd3ff : ROXO, i + 3);
      for (let i = 0; i < 6; i++)
        o.cabo(
          [
            [-1.72 + i * 0.69, 2.35, -1.15],
            [-1.5 + i * 0.6, 3.35, -0.9],
          ],
          0.03,
          i % 2 ? 0x2f6fae : 0x6a4fc4,
          0.12,
        );
      mesa(o, 0.2, 0, 1.5, 0.6, 0x4a4276);
      o.monitor('painel', [0, 0.74, -0.1], 0.8).teclado([0, 0.74, 0.16]);
      cadeira(o, 0.1, 0.65, 0.3, 0x5a4a9c);
    },
    // Conversations on every wall.
    (o) => {
      for (let i = 0; i < 6; i++) {
        const x = ((i % 3) - 1) * 1.3;
        const y = 1.1 + Math.floor(i / 3) * 1.2;
        o.caixa([x, y - 0.55, -1.5 + (i % 2) * 0.12], [1.12, 1.12, 0.04], 0x14112a, { r: 0.05 }).tela(
          i % 2 ? 'conversa' : 'cerebro',
          [x, y + 0.01, -1.475 + (i % 2) * 0.12],
          [1.02, 1.02],
        );
      }
      o.cilindro([0, 0, -0.2], 0.42, 0.42, 0x5a4a9c, { lados: 28 })
        .cilindro([-1.25, 0, 0], 0.32, 0.4, 0xff8fd0, { lados: 28 })
        .cilindro([1.2, 0, -0.05], 0.32, 0.4, 0x6fd3ff, { lados: 28 });
    },
  ],
  fim(o) {
    // Brain of light over a round base, with rings turning.
    o.caixa([0, 0, 0], [8.8, 4.2, 0.12], 0x1b1735);
    for (const s of [-1, 1]) {
      moldura(o, 'cerebro', s * 3.1, 2.5, 0.12, 2.1, 1.2, 0x0f0c22);
      moldura(o, 'conversa', s * 3.1, 1.05, 0.12, 1.3, 1.3, 0x0f0c22);
    }
    o.cilindro([0, 0, 2.4], 1.35, 0.22, 0x3c3663, { m: 'metal', lados: 44 })
      .aro([0, 0.23, 2.4], 1.2, 0.022, ROXO, { m: 'luz', rx: Math.PI / 2 })
      .cilindro([0, 0.22, 2.4], 0.62, 0.3, 0x2a2548, { m: 'metal', topo: 0.75, lados: 36 });
    o.feixe([0, 3.9, 2.4], 1.15, 3.4, ROXO).feixe([0, 0.5, 2.4], 0.9, 1.6, 0x6fd3ff, { rx: Math.PI });
    o.segredo([0, 2, 2.4], 0.8);
    o.vivo(
      [0, 2, 2.4],
      0,
      (k) => {
        const ponto = (i: number): [number, number, number] => {
          const lado = i % 2 ? 1 : -1;
          const a = Math.acos(1 - 2 * acaso(i * 3 + 1));
          const b = acaso(i * 7 + 2) * Math.PI * 2;
          return [lado * 0.09 + (Math.sin(a) * Math.cos(b) * 0.5 + lado * 0.24) * 0.95, Math.cos(a) * 0.56, Math.sin(a) * Math.sin(b) * 0.78];
        };
        const n = 110;
        for (let i = 0; i < n; i++) {
          const p = ponto(i);
          k.esfera(p, 0.022 + acaso(i) * 0.018, [ROXO, 0x6fd3ff, 0xff8fd0, 0xffffff][i % 4]!, { m: 'luz' });
          let ligados = 0;
          for (let j = i + 1; j < n && ligados < 2; j++) {
            const q = ponto(j);
            if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.3) {
              k.cabo([p, q], 0.0045, 0x8f7bff, 0, 'luz');
              ligados++;
            }
          }
        }
      },
      (g, t) => {
        g.rotation.y = t * 0.35;
        g.position.y = Math.sin(t * 1.1) * 0.05;
      },
    );
    for (const [r, v] of [
      [1.15, 0.5],
      [1.32, -0.35],
    ] as const)
      o.vivo(
        [0, 2, 2.4],
        0,
        (k) => k.aro([0, 0, 0], r, 0.011, 0x6fd3ff, { m: 'luz', arco: 4.6 }),
        (g, t) => {
          g.rotation.set(1.25 + v * 0.3, 0, t * v);
        },
      );
  },
  pendurado(o) {
    // Hexagon of light.
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const b = ((i + 1) / 6) * Math.PI * 2;
      o.cabo(
        [
          [Math.cos(a) * 0.95, -0.12, Math.sin(a) * 0.95],
          [Math.cos(b) * 0.95, -0.12, Math.sin(b) * 0.95],
        ],
        0.022,
        ROXO,
        0,
        'luz',
      );
    }
  },
};
