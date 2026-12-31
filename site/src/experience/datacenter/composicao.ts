// SPDX-License-Identifier: MIT
// From what the page shows to what the scene draws: pieces, names with their place, and where the camera goes. No three.js here.
import { PORTA, plantaDaRecepcao, plantaDaSala, RACK, unidade, type Caixa } from '@lib/experience/datacenter/planta';
import type { Destino, Estado } from './renderer';
import { CENARIOS } from './salas';
import { caixa, cilindro, esfera, type Peca } from './salas/peca';

/** Name shown over a point of the scene. */
export interface Ancora extends Destino {
  em: [number, number, number];
}
export interface Composicao {
  pecas: Peca[];
  ancoras: Ancora[];
  caixa: Caixa;
  inclinacao: number;
}

const PISO = 0x1b2140;
const PAREDE = 0x262e55;
const ARMARIO = 0x2f3762;
const UNIDADE = 0x6fd0c0;
const ESCOLHIDA = 0xffd866;
const PORTAS = [0x7f93c9, 0x6fa58c, 0xc9785a, 0xa77fb8, 0xd9b86a];

function piso(c: Caixa): Peca[] {
  return [caixa([c.x, -0.06, c.z], [c.largura, 0.1, c.profundidade], PISO), caixa([c.x, 0.3, c.z - c.profundidade / 2], [c.largura, 0.6, 0.1], PAREDE)];
}

function recepcao(portas: Destino[]): Composicao {
  const planta = plantaDaRecepcao(portas.length);
  const pecas = piso(planta.caixa);
  const ancoras: Ancora[] = [];
  portas.forEach((p, i) => {
    const { x, z, giro } = planta.portas[i]!;
    const extra = { giro, alvo: p.href, de: p.id };
    pecas.push(caixa([x, PORTA.altura / 2, z], [PORTA.largura, PORTA.altura, PORTA.profundidade], PORTAS[i % PORTAS.length]!, extra));
    pecas.push(caixa([x - Math.sin(giro) * -0.17, 0.95, z + Math.cos(giro) * 0.17], [0.9, 1.9, 0.06], PISO, extra));
    // Names alternate in height, so neighbours don't cover each other.
    ancoras.push({ ...p, em: [x, PORTA.altura + (i % 2 ? 1.7 : 0.35), z] });
  });
  // The counter, with the bot behind it.
  const z = planta.caixa.profundidade / 2 - 2;
  pecas.push(caixa([0, 0.45, z], [3, 0.9, 0.8], ARMARIO));
  pecas.push(cilindro([0, 1.15, z - 0.6], [0.6, 0.7, 0.6], 0xb9c8ff), esfera([0, 1.75, z - 0.6], 0.55, 0xffffff, { balanco: 0.05 }));
  return { pecas, ancoras, caixa: planta.caixa, inclinacao: 0.62 };
}

/** A screen taller than wide takes fewer columns, so the racks don't shrink to fit the width. */
export function compor(e: Estado, estreito = false): Composicao {
  if (e.nivel === 'recepcao') return recepcao(e.portas);
  const planta = plantaDaSala(e.racks.length, estreito ? 4 : undefined);
  const pecas = [...piso(planta.caixa), ...(CENARIOS[e.sala]?.(planta.caixa) ?? [])];
  const ancoras: Ancora[] = [];
  let foco: Caixa | undefined;
  e.racks.forEach((r, i) => {
    const { x, y, z } = planta.racks[i]!;
    // The step under the rack, once for each row.
    if (y && (i === 0 || planta.racks[i - 1]!.y !== y)) pecas.push(caixa([0, y / 2 - 0.02, z], [planta.caixa.largura - 2.4, y, 1.5], PAREDE));
    const escolhido = r.id === e.rack;
    const extra = { alvo: r.href, de: r.id };
    // Open at the front: back, sides and top, with the units inside.
    pecas.push(caixa([x, y + RACK.altura / 2, z - RACK.profundidade / 2], [RACK.largura, RACK.altura, 0.06], ARMARIO, extra));
    for (const lado of [-1, 1])
      pecas.push(caixa([x + lado * (RACK.largura / 2), y + RACK.altura / 2, z], [0.07, RACK.altura, RACK.profundidade], ARMARIO, extra));
    pecas.push(caixa([x, y + 0.04, z], [RACK.largura + 0.07, 0.08, RACK.profundidade], ARMARIO, extra));
    const unidades = escolhido ? e.unidades : undefined;
    for (let n = 0; n < (unidades?.length ?? r.itens); n++) {
      const u = unidade(n);
      const item = unidades?.[n];
      const marcada = item !== undefined && item.id === e.item;
      // The chosen unit shows its name beside it.
      if (marcada) ancoras.push({ ...item, em: [x + RACK.largura / 2 + 0.5, y + u.y - 0.1, z + 0.3] });
      pecas.push(
        caixa([x, y + u.y, z + (marcada ? 0.18 : 0)], [RACK.largura - 0.16, u.altura, RACK.profundidade - 0.14], marcada ? ESCOLHIDA : UNIDADE, {
          alvo: item?.href ?? r.href,
          de: item?.id ?? r.id,
        }),
      );
    }
    ancoras.push({ ...r, em: [x, y + RACK.altura + 0.15, z] });
    if (escolhido) foco = { x, y, z, largura: 3.4, profundidade: 1.2, altura: RACK.altura + 0.5 };
  });
  // Up close only the chosen rack keeps its name.
  return foco
    ? { pecas, ancoras: ancoras.filter((a) => a.id === e.rack || a.id === e.item), caixa: foco, inclinacao: 0.18 }
    : { pecas, ancoras, caixa: planta.caixa, inclinacao: 0.3 };
}
