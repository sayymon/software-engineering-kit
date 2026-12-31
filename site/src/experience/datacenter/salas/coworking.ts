// SPDX-License-Identifier: MIT
// Coworking: desks with screens and generic people working, who move a little.
import { caixa, cilindro, esfera, type Espaco, type Peca } from './peca';

const CAMISAS = [0x6fa58c, 0x7f93c9, 0xc9785a, 0xa77fb8];

export function coworking({ largura, profundidade }: Espaco): Peca[] {
  const pecas: Peca[] = [];
  let n = 0;
  for (const lado of [-1, 1])
    for (let z = -profundidade / 2 + 1; z < profundidade / 2 - 0.3; z += 2.2, n++) {
      const x = lado * (largura / 2 - 0.7);
      pecas.push(caixa([x, 0.75, z], [1.1, 0.08, 0.7], 0x8a6a4a), caixa([x, 0.37, z], [0.9, 0.72, 0.08], 0x39415c));
      pecas.push(caixa([x, 1.12, z - 0.15], [0.7, 0.45, 0.05], 0x8fe0ff, { balanco: n % 3 ? 0 : 0.01 }));
      pecas.push(cilindro([x, 0.75, z + 0.55], [0.42, 0.7, 0.42], CAMISAS[n % CAMISAS.length]!));
      pecas.push(esfera([x, 1.28, z + 0.55], 0.34, 0xe8c39e, { balanco: 0.04 }));
    }
  return pecas;
}
