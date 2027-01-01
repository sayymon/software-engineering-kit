// SPDX-License-Identifier: MIT
// Classroom: blackboard, desks, recording corner, models to take apart and an auditorium at the end.
import { acaso } from '../telas';
import { filmadora, GRAFITE, livros, MADEIRA, mesa, moldura, notebook, PAPEIS, planta, postits } from './moveis';
import type { Oficina } from '../oficina';
import type { Tema } from './tema';

const CORES = [0xff8a5b, 0x4fc3c7, 0xffd24a, 0x7c8cff, 0xf06a9b, 0x6ccf7f];

function carteira(o: Oficina, x: number, z: number, cor: number): void {
  mesa(o, x, z, 0.72, 0.48, 0xf1e6d2, 0.7);
  o.caixa([x, 0.4, z + 0.5], [0.4, 0.035, 0.38], cor, { r: 0.015 }).caixa([x, 0.55, z + 0.68], [0.4, 0.32, 0.03], cor, { r: 0.015 });
  for (const a of [-0.17, 0.17])
    o.cilindro([x + a, 0, z + 0.35], 0.012, 0.4, GRAFITE, { m: 'metal' }).cilindro([x + a, 0, z + 0.68], 0.012, 0.6, GRAFITE, { m: 'metal' });
}

export const aprendizagem: Tema = {
  cor: 0x4fd8dc,
  parede: 0x8fb3b8,
  piso: 0x8a6a48,
  teto: 0x51686d,
  longe: 0x153338,
  claridade: 1.02,
  rack: 0xe3d6bd,
  aspecto: 1.3,
  // Colored binders and activity boxes with a round label.
  gaveta(o, c, i) {
    const l = c.largura - 0.025;
    const a = c.altura - 0.025;
    const cor = CORES[(i * 5 + Math.floor(acaso(i) * 3)) % 6]!;
    o.caixa([c.x, c.y - a / 2, -0.03], [l, a, 0.1], cor, { r: 0.018 }).cilindro([c.x, c.y - 0.003, 0.02], Math.min(l, a) * 0.27, 0.006, 0xfffaf0, {
      rx: Math.PI / 2,
    });
    o.caixa([c.x, c.y - a * 0.42, 0.021], [l * 0.6, a * 0.07, 0.004], 0xffffff);
  },
  baias: [
    // Lesson in front of the blackboard.
    (o) => {
      moldura(o, 'lousa', 0, 2.05, -1.56, 3.4, 1.7, MADEIRA);
      o.caixa([0, 1.1, -1.48], [3.3, 0.03, 0.12], MADEIRA);
      for (let i = 0; i < 5; i++) o.cilindro([-0.9 + i * 0.14, 1.145, -1.46], 0.011, 0.09, PAPEIS[i]!, { rz: Math.PI / 2 });
      for (const x of [-1.3, 0, 1.3]) carteira(o, x, -0.35, CORES[Math.round(x + 2)]!);
      notebook(o, -1.3, 0.7, -0.35, 0, 'codigo');
      livros(o, -0.2, 0.7, -0.4, 0.2, 3, 0.2);
      o.caixa([1.3, 0.7, -0.3], [0.21, 0.012, 0.29], 0xffffff, { ry: 0.2 }).cilindro([1.45, 0.712, -0.3], 0.006, 0.16, 0xffd24a, { rx: 1.57, ry: 0.4 });
    },
    // Recording a lesson.
    (o) => {
      moldura(o, 'painel', -0.6, 1.95, -1.56, 2.4, 1.2, 0xffffff);
      mesa(o, -0.5, -0.95, 1.7, 0.6, 0xf1e6d2);
      o.cabo(
        [
          [0.1, 0.74, -0.9],
          [0.05, 1.05, -0.85],
          [-0.2, 1.12, -0.75],
        ],
        0.01,
        GRAFITE,
        0,
        'metal',
      ).cilindro([-0.26, 1.06, -0.73], 0.035, 0.13, 0x20242e);
      notebook(o, -0.8, 0.74, -0.95, 0.2, 'grafico');
      filmadora(o, 0.5, 0.3, Math.PI + 0.5, 1.3);
      for (const x of [-1.85, 1.75]) {
        o.cilindro([x, 0, -0.5], 0.015, 2, GRAFITE, { m: 'metal' })
          .caixa([x, 1.75, -0.48], [0.5, 0.5, 0.1], 0x20242e, { rx: 0.35 })
          .caixa([x, 1.78, -0.42], [0.44, 0.44, 0.02], 0xfff4dd, { m: 'luz', rx: 0.35 });
      }
      postits(o, 1.55, 2.6, -1.585, 6, 5);
    },
    // Workshop table: blocks, molecule and robot kit.
    (o) => {
      mesa(o, 0, -0.75, 3.4, 0.95, 0xf1e6d2, 0.82);
      for (let i = 0; i < 21; i++) {
        const linha = i < 6 ? 0 : i < 11 ? 1 : i < 15 ? 2 : i < 18 ? 3 : i < 20 ? 4 : 5;
        const nela = [0, 6, 11, 15, 18, 20][linha]!;
        o.caixa([-1.35 + (i - nela) * 0.13 + linha * 0.065, 0.82 + linha * 0.115, -0.75], [0.12, 0.11, 0.12], CORES[(i * 5) % 6]!, { r: 0.012 });
      }
      o.vivo(
        [0.3, 1.38, -0.75],
        0,
        (k) => {
          k.esfera([0, 0, 0], 0.13, 0xff8a5b, { m: 'polido' });
          for (let i = 0; i < 7; i++) {
            const p: [number, number, number] = [Math.cos(i * 2.4) * 0.3, (i / 6 - 0.5) * 0.5, Math.sin(i * 2.4) * 0.3];
            k.cabo([[0, 0, 0], p], 0.012, 0xe8edf5, 0, 'metal').esfera(p, 0.07, CORES[i % 6]!, { m: 'polido' });
          }
        },
        (g, t) => {
          g.rotation.y = t * 0.5;
        },
      );
      o.cilindro([0.3, 0.82, -0.75], 0.12, 0.03, GRAFITE).cilindro([0.3, 0.84, -0.75], 0.01, 0.42, GRAFITE);
      // Little car being built.
      o.caixa([1.15, 0.91, -0.7], [0.42, 0.09, 0.24], 0x7c8cff, { r: 0.02 }).caixa([1.12, 1, -0.7], [0.2, 0.03, 0.16], 0x2f9e78);
      for (const a of [-0.14, 0.14]) for (const b of [-0.13, 0.13]) o.cilindro([1.15 + a, 0.87, -0.7 + b - 0.02], 0.06, 0.04, 0x1b1d24, { rx: 1.57 });
      moldura(o, 'cartaz', -1.4, 2.25, -1.56, 0.7, 0.98, MADEIRA);
      moldura(o, 'cerebro', 0.6, 2.25, -1.56, 1.9, 1.07, MADEIRA);
      for (const x of [-1, 0.3, 1.3])
        o.cilindro([x, 0.5, 0.05], 0.18, 0.05, CORES[Math.round(x + 1)]!)
          .cilindro([x, 0, 0.05], 0.025, 0.5, GRAFITE, { m: 'metal' })
          .cilindro([x, 0, 0.05], 0.17, 0.02, GRAFITE, { m: 'metal' });
      planta(o, 2, -0.2, 1);
    },
  ],
  fim(o) {
    // Auditorium: big screen, stage and steps to sit on.
    o.caixa([0, 0, 0], [8.8, 4.2, 0.12], 0x2b5a60)
      .caixa([0, 0, 1], [7.4, 0.25, 1.9], MADEIRA, { r: 0.02 })
      .caixa([0, 0.2, 1.96], [7.4, 0.03, 0.03], 0x4fd8dc, { m: 'luz' });
    moldura(o, 'cerebro', 0, 2.4, 0.12, 5.2, 2.9, 0x10292d);
    o.caixa([-2.9, 0.25, 1.3], [0.55, 1, 0.4], 0xf1e6d2, { r: 0.03 }).caixa([-2.9, 1.25, 1.32], [0.62, 0.03, 0.46], MADEIRA, { rx: 0.2 });
    o.cabo(
      [
        [-2.8, 1.28, 1.2],
        [-2.8, 1.5, 1.3],
      ],
      0.008,
      GRAFITE,
    ).esfera([-2.8, 1.52, 1.31], 0.028, 0x15171e);
    for (let f = 0; f < 2; f++)
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.95;
        if (Math.abs(x) < 0.3) continue;
        o.caixa([x, 0, 3.6 + f * 1], [0.62, 0.42, 0.55], CORES[(i + f * 2) % 6]!, { r: 0.09 });
      }
    planta(o, 3.9, 0.8, 2);
    planta(o, -3.95, 0.7, 1.7, 0xffd24a);
  },
  pendurado(o) {
    // Paper planes and round lamps.
    for (const s of [-1, 1])
      o.cilindro([s * 1.3, -0.5, 0], 0.34, 0.05, 0xfff8e8, { m: 'luz', lados: 32 })
        .cilindro([s * 1.3, -0.45, 0], 0.36, 0.05, CORES[s + 1]!, { lados: 32 })
        .cilindro([s * 1.3, -0.4, 0], 0.006, 0.4, GRAFITE);
    for (const s of [-1, 1]) o.caixa([s * 0.07, -0.72, 1.6], [0.16, 0.006, 0.36], 0xffffff, { rz: s * 0.5, rx: 0.25 });
  },
};
