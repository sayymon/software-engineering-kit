// SPDX-License-Identifier: MIT
// How the view fits the screen (spec catalogo-data-center-3d): where to stand so that the whole rack shows in the part of the stage
// that nothing covers, with the bot beside it, and how two fingers zoom. Pure.
import { RACK } from './planta';

export const ZOOM = { menor: 0.75, maior: 4 } as const;
/** How far up and down the person can look, in radians. */
export const SOBE = { menor: -0.8, maior: 0.9 } as const;
export const limitar = (v: number, { menor, maior }: { menor: number; maior: number }): number => Math.max(menor, Math.min(maior, v));

export interface Tela {
  largura: number;
  altura: number;
  /** Pixels covered at the top and at the bottom. */
  topo: number;
  base: number;
  /** Vertical field of view, in degrees. */
  fov: number;
}
export interface Moldura {
  /** From the front of the rack to the eyes. */
  longe: number;
  /** Step to the right, which leaves the place of the bot. */
  passo: number;
  /** The bot, from the eyes: ahead, to the right, and above the middle of the view. */
  robo: { frente: number; direita: number; sobe: number; escala: number };
}

/** Meters seen from the middle to the edges of what is free, at one meter. */
function meia({ largura, altura, topo, base, fov }: Tela): { x: number; y: number } {
  const t = Math.tan((fov * Math.PI) / 360);
  return { x: (t * largura) / altura, y: t * Math.max(0.2, (altura - topo - base) / altura) };
}

/** In front of a rack with the panel below it (`item`: near one drawer). With its arms, the bot is about 1.4 times its scale wide, in meters. */
export function moldura(tela: Tela, item: boolean): Moldura {
  const m = meia(tela);
  const longe = item ? 1.7 : Math.max(2.7, Math.min(6, (RACK.altura + 0.15) / 2 / m.y));
  const largo = item ? 0.5 : RACK.largura;
  const passo = Math.max(0, Math.min(largo * 0.42, longe * m.x - largo / 2 - 0.05));
  const frente = longe - 0.45;
  const escala = Math.min(0.68, frente * m.x * 2 * 0.3);
  // Beside the rack; on a tall screen, as far as the edge allows.
  const direita = Math.min(frente * m.x - escala * 0.74, ((largo / 2 - passo) * frente) / longe + escala * 0.8);
  return { longe, passo, robo: { frente, direita, sobe: -frente * m.y * (item ? 0.5 : 0.3), escala } };
}

/** Turn that keeps what is between the fingers in its place when the zoom changes. `x` and `y`: tangents from the middle, at zoom 1. */
export function giroDaPinca(x: number, y: number, antes: number, depois: number): { giro: number; sobe: number } {
  return { giro: Math.atan(x / depois) - Math.atan(x / antes), sobe: Math.atan(y / antes) - Math.atan(y / depois) };
}
