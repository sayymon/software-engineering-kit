// SPDX-License-Identifier: MIT
// Library: bookshelves with books along the walls.
import { caixa, type Espaco, type Peca } from './peca';

const LOMBADAS = [0xc9785a, 0xd9b86a, 0x6fa58c, 0x7f93c9, 0xa77fb8];

export function biblioteca({ largura, profundidade }: Espaco): Peca[] {
  const pecas: Peca[] = [];
  for (const lado of [-1, 1])
    for (let z = -profundidade / 2 + 1; z < profundidade / 2 - 0.5; z += 2.4) {
      const x = lado * (largura / 2 - 0.5);
      for (const y of [0.05, 0.75, 1.45, 2.15]) pecas.push(caixa([x, y, z], [0.5, 0.08, 1.9], 0x6b4a32));
      for (const andar of [0.09, 0.79, 1.49])
        for (let n = 0; n < 9; n++) {
          const altura = 0.42 + ((n * 7 + Math.round(andar * 10)) % 4) * 0.05;
          pecas.push(caixa([x, andar + altura / 2, z - 0.8 + n * 0.2], [0.36, altura, 0.15], LOMBADAS[(n + Math.round(andar * 3)) % LOMBADAS.length]!));
        }
    }
  return pecas;
}
