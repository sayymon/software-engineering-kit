// SPDX-License-Identifier: MIT
// One piece of scenery: a shape with a size, a place and a color. The renderer draws all pieces of a shape in one call.
export type Forma = 'caixa' | 'cilindro' | 'esfera';
export interface Peca {
  forma: Forma;
  /** Center of the piece. */
  em: [number, number, number];
  tamanho: [number, number, number];
  cor: number;
  giro?: number;
  /** Address opened by a click on the piece, and the id it lights up with. */
  alvo?: string;
  de?: string;
  /** Height it moves up and down while the scene is not paused. */
  balanco?: number;
}
export const caixa = (em: Peca['em'], tamanho: Peca['tamanho'], cor: number, extra: Partial<Peca> = {}): Peca => ({
  forma: 'caixa',
  em,
  tamanho,
  cor,
  ...extra,
});
export const cilindro = (em: Peca['em'], tamanho: Peca['tamanho'], cor: number, extra: Partial<Peca> = {}): Peca => ({
  forma: 'cilindro',
  em,
  tamanho,
  cor,
  ...extra,
});
export const esfera = (em: Peca['em'], diametro: number, cor: number, extra: Partial<Peca> = {}): Peca => ({
  forma: 'esfera',
  em,
  tamanho: [diametro, diametro, diametro],
  cor,
  ...extra,
});
/** Size of the room the scenery fills. */
export interface Espaco {
  largura: number;
  profundidade: number;
}
