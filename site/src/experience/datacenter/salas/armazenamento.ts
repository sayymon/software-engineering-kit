// SPDX-License-Identifier: MIT
// Storage room: piles of disks along the walls.
import { caixa, cilindro, type Espaco, type Peca } from './peca';

export function armazenamento({ largura, profundidade }: Espaco): Peca[] {
  const pecas: Peca[] = [];
  for (const lado of [-1, 1])
    for (let z = -profundidade / 2 + 0.8; z < profundidade / 2; z += 1.8) {
      const x = lado * (largura / 2 - 0.6);
      pecas.push(caixa([x, 0.15, z], [1, 0.3, 1], 0x39415c));
      for (let n = 0; n < 4; n++) pecas.push(cilindro([x, 0.42 + n * 0.24, z], [0.85, 0.18, 0.85], n % 2 ? 0x8fa2d6 : 0xb9c8ff));
    }
  return pecas;
}
