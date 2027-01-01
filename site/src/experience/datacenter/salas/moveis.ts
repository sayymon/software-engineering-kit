// SPDX-License-Identifier: MIT
// Furniture shared by the rooms.
import type { Oficina } from '../oficina';
import { acaso, type Tela } from '../telas';

export const MADEIRA = 0xb07a4a;
export const MADEIRA_ESCURA = 0x6b4128;
export const GRAFITE = 0x23262f;
export const PAPEIS = [0xffe066, 0xff9fb2, 0x9be7c4, 0x9cc9ff, 0xffb86b];

export function mesa(o: Oficina, x: number, z: number, l: number, p: number, tampo = MADEIRA, h = 0.74): void {
  o.caixa([x, h - 0.04, z], [l, 0.04, p], tampo, { r: 0.015 });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) o.caixa([x + sx * (l / 2 - 0.07), 0, z + sz * (p / 2 - 0.07)], [0.045, h - 0.04, 0.045], GRAFITE, { m: 'metal' });
    o.caixa([x + sx * (l / 2 - 0.07), h - 0.1, z], [0.03, 0.05, p - 0.18], GRAFITE, { m: 'metal' });
  }
}
/** Office chair; with `ry` = 0 the person sits looking at -z. */
export function cadeira(o: Oficina, x: number, z: number, ry = 0, cor = 0x3a4a78): void {
  o.em(x, 0, z, ry, () => {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      o.cabo(
        [
          [0, 0.1, 0],
          [Math.sin(a) * 0.27, 0.06, Math.cos(a) * 0.27],
        ],
        0.018,
        GRAFITE,
        0,
        'metal',
      ).esfera([Math.sin(a) * 0.27, 0.035, Math.cos(a) * 0.27], 0.035, 0x111318);
    }
    o.cilindro([0, 0.08, 0], 0.025, 0.36, 0x9aa3b5, { m: 'metal' });
    o.caixa([0, 0.43, 0], [0.5, 0.09, 0.48], cor, { r: 0.04 }).caixa([0, 0.62, 0.25], [0.46, 0.55, 0.07], cor, { r: 0.035, rx: 0.12 });
    o.caixa([0, 0.46, 0.27], [0.06, 0.24, 0.03], GRAFITE, { m: 'metal' });
    for (const s of [-1, 1]) o.caixa([s * 0.28, 0.45, 0.02], [0.03, 0.2, 0.03], GRAFITE).caixa([s * 0.28, 0.65, 0], [0.06, 0.03, 0.26], GRAFITE, { r: 0.012 });
  });
}
export function planta(o: Oficina, x: number, z: number, h = 1.3, vaso = 0xe8e2d6, y = 0): void {
  const e = h / 1.3;
  // The soil ends a little above the pot: at the same height the two surfaces flicker.
  o.cilindro([x, y, z], 0.17 * e, 0.3 * e, vaso, { topo: 1.25 }).cilindro([x, y + 0.28 * e, z], 0.19 * e, 0.035 * e, 0x3b2a1f);
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4;
    const alto = y + (0.55 + acaso(i + x) * 0.65) * e;
    const longe = (0.12 + acaso(i * 3 + z) * 0.27) * e;
    const f: [number, number, number] = [x + Math.sin(a) * longe, alto, z + Math.cos(a) * longe];
    o.cabo([[x, y + 0.28 * e, z], f], 0.008 * e, 0x4f7a3a);
    o.esfera(f, [0.055 * e, 0.19 * e, 0.02 * e], [0x3f8f4e, 0x57ad5f, 0x2f7443][i % 3]!, { ry: a, rx: 0.5 + acaso(i) * 0.6 });
  }
}
export function notebook(o: Oficina, x: number, y: number, z: number, ry: number, tela: Tela, cor = 0xb9c0cf): void {
  o.em(x, y, z, ry, () => {
    o.caixa([0, 0, 0], [0.36, 0.018, 0.25], cor, { m: 'metal', r: 0.008 })
      .caixa([0, 0.018, -0.03], [0.31, 0.004, 0.12], 0x1b1e27)
      .caixa([0, 0.018, 0.075], [0.11, 0.003, 0.065], 0x8d95a6);
    o.em(0, 0.016, -0.125, 0, () =>
      o.caixa([0, 0, -0.035], [0.36, 0.235, 0.012], cor, { m: 'metal', rx: -0.28 }).tela(tela, [0, 0.119, -0.0265], [0.335, 0.21], { rx: -0.28 }),
    );
  });
}
export function caneca(o: Oficina, x: number, y: number, z: number, cor = 0xffffff): void {
  o.cilindro([x, y, z], 0.036, 0.09, cor, { m: 'polido' })
    .cilindro([x, y + 0.086, z], 0.031, 0.006, 0x3d2314)
    .aro([x + 0.042, y + 0.046, z], 0.024, 0.007, cor, { m: 'polido' });
}
/** Picture or screen in a frame, by its center. */
export function moldura(o: Oficina, tela: Tela, x: number, y: number, z: number, l: number, a: number, cor = GRAFITE): void {
  o.caixa([x, y - a / 2 - 0.04, z], [l + 0.08, a + 0.08, 0.04], cor, { r: 0.012, m: 'polido' }).tela(tela, [x, y, z + 0.022], [l, a]);
}
export function postits(o: Oficina, x: number, y: number, z: number, colunas: number, linhas: number): void {
  for (let i = 0; i < colunas * linhas; i++) {
    if (acaso(i * 5 + x) < 0.14) continue;
    const px = x + ((i % colunas) - (colunas - 1) / 2) * 0.135 + (acaso(i) - 0.5) * 0.02;
    const py = y - Math.floor(i / colunas) * 0.135;
    const rz = (acaso(i * 3) - 0.5) * 0.24;
    o.caixa([px, py, z], [0.105, 0.105, 0.004], PAPEIS[Math.floor(acaso(i * 7 + x) * 5)]!, { rz, rx: -0.06 });
    for (let l = 0; l < 3; l++) o.caixa([px - 0.012, py + 0.066 - l * 0.022, z + 0.006], [0.035 + acaso(i + l) * 0.035, 0.005, 0.001], 0x514b45, { rz });
  }
}
/** Hanging lamp with a cone of light. `y` is the ceiling. */
export function pendente(o: Oficina, x: number, y: number, z: number, desce: number, cor: number, luz = 0xffe2b0): void {
  o.cilindro([x, y - desce, z], 0.006, desce, 0x15171e).cilindro([x, y - desce - 0.14, z], 0.19, 0.17, cor, { topo: 0.25, m: 'polido' });
  o.esfera([x, y - desce - 0.13, z], 0.065, luz, { m: 'luz' }).feixe([x, y - desce - 0.12, z], 0.85, 1.7, luz);
}
const LOMBADAS = [0xc2473c, 0x2f6f9f, 0xe0a63b, 0x3e7d5a, 0x7a4a86, 0xe9dfca, 0x24344d, 0xd77a46];
/** Row of standing books, from left to right. */
export function livros(o: Oficina, x: number, y: number, z: number, l: number, semente: number, h = 0.26): void {
  for (let em = 0, i = 0; em < l - 0.03; i++) {
    const s = semente * 31 + i;
    const g = 0.022 + acaso(s) * 0.032;
    const a = h * (0.72 + acaso(s * 3) * 0.28);
    const cai = acaso(s * 11) > 0.93 ? 0.14 : 0;
    o.caixa([x + em + g / 2, y, z], [g * 0.93, a, 0.17], LOMBADAS[Math.floor(acaso(s * 7) * 8)]!, { rz: cai });
    if (acaso(s * 5) > 0.4) o.caixa([x + em + g / 2, y + a * 0.7, z + 0.086], [g * 0.94, a * 0.07, 0.002], 0xf1d793, { rz: cai });
    em += g + cai * 0.2;
  }
}
export function sofa(o: Oficina, x: number, z: number, ry: number, l: number, cor: number): void {
  o.em(x, 0, z, ry, () => {
    o.caixa([0, 0.1, 0], [l, 0.22, 0.78], cor, { r: 0.06 }).caixa([0, 0.25, -0.31], [l, 0.55, 0.2], cor, { r: 0.08 });
    for (const s of [-1, 1]) o.caixa([s * (l / 2 - 0.09), 0.12, 0], [0.19, 0.5, 0.8], cor, { r: 0.07 });
    const n = Math.max(1, Math.round(l / 0.75));
    for (let i = 0; i < n; i++) o.caixa([(i - (n - 1) / 2) * ((l - 0.4) / n), 0.31, 0.05], [(l - 0.42) / n, 0.14, 0.58], cor, { r: 0.05 });
  });
}
/** Block of racks as seen in a machine room, with lights on the front. */
export function maquina(o: Oficina, x: number, z: number, h: number, luz: number, semente = 1): void {
  o.caixa([x, 0, z], [0.6, h, 0.6], 0x14171f, { r: 0.02, m: 'polido' });
  for (let i = 0; i < h / 0.13 - 1; i++) {
    o.caixa([x, 0.08 + i * 0.13, z + 0.3], [0.52, 0.1, 0.012], 0x282d3a, { m: 'metal' });
    for (let k = 0; k < 4; k++)
      if (acaso(semente * 17 + i * 5 + k) > 0.35)
        o.caixa([x + 0.09 + k * 0.045, 0.125 + i * 0.13, z + 0.307], [0.02, 0.012, 0.006], acaso(i + k * 3) > 0.86 ? 0xffb454 : luz, { m: 'luz' });
  }
}
/** Camera on a tripod, looking at +z. */
export function filmadora(o: Oficina, x: number, z: number, ry: number, h = 1.35): void {
  o.em(x, 0, z, ry, () => {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      o.cabo(
        [
          [0, h - 0.1, 0],
          [Math.sin(a) * 0.42, 0, Math.cos(a) * 0.42],
        ],
        0.018,
        0x1b1d24,
        0,
        'metal',
      );
    }
    o.caixa([0, h - 0.1, 0], [0.12, 0.06, 0.12], 0x30343f, { m: 'metal' }).caixa([0, h - 0.04, -0.04], [0.19, 0.22, 0.38], 0x1d2028, { r: 0.03 });
    o.cilindro([0, h + 0.07 - 0.12, 0.25], 0.085, 0.24, 0x2a2e39, { rx: Math.PI / 2, m: 'metal' }).cilindro([0, h + 0.07, 0.372], 0.066, 0.008, 0x274a8f, {
      rx: Math.PI / 2,
      m: 'polido',
    });
    o.caixa([0.13, h, -0.1], [0.02, 0.13, 0.19], 0x101218)
      .caixa([0, h + 0.18, -0.08], [0.05, 0.05, 0.24], 0x30343f, { r: 0.02 })
      .esfera([0.07, h + 0.17, 0.12], 0.011, 0xff3b30, { m: 'luz' });
  });
}
