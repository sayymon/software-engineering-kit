// SPDX-License-Identifier: MIT
// Floor plan of the building (spec catalogo-data-center-3d): lobby, corridor of doors and, for each room, a hall with racks on both
// sides and themed bays between them. Meters, seen in first person: x to the right, y up, and the person walks towards -z. Fixed and
// calculated, no randomness. Pure.

export interface Ponto {
  x: number;
  z: number;
}
/** Where the person stands and what they look at. */
export interface Parada extends Ponto {
  y: number;
  olha: { x: number; y: number; z: number };
}
/** -1 is the left of who enters, 1 is the right. */
export type Lado = -1 | 1;

export const OLHOS = 1.62;
export const ATRIO = { largura: 12.4, frente: 10, fundo: -4, altura: 5 } as const;
export const BALCAO = { largura: 4.6, frente: 0.65, fundo: -0.55 } as const;
export const CORREDOR = { meia: 2.8, altura: 3.6, passo: 5 } as const;
export const PORTA = { largura: 1.9, altura: 2.6 } as const;

export const CHEGADA: Parada = { x: 0, y: OLHOS + 0.1, z: 9, olha: { x: 0, y: 1.9, z: -4 } };
export const RECEPCAO: Parada = { x: 0, y: OLHOS, z: 3.7, olha: { x: 0, y: 1.5, z: -1 } };

/** Doors alternate sides, so each one has a free wall in front. */
export function portaDoCorredor(i: number): Ponto & { lado: Lado } {
  const lado: Lado = i % 2 ? 1 : -1;
  return { lado, x: lado * CORREDOR.meia, z: ATRIO.fundo - 3 - (i * CORREDOR.passo) / 2 };
}
export const fimDoCorredor = (portas: number): number => portaDoCorredor(portas - 1).z - 3.2;

/** In front of a door, looking at it. */
export function paradaDaPorta(i: number): Parada {
  const p = portaDoCorredor(i);
  return { x: -p.lado * 0.9, y: OLHOS, z: p.z, olha: { x: p.x, y: 1.5, z: p.z } };
}
/** From the counter to a door: around the counter by the side of the door, then along the corridor. */
export function caminhoAtePorta(i: number): Ponto[] {
  const { lado, z } = portaDoCorredor(i);
  const parada = paradaDaPorta(i);
  const meio = z + 2 < ATRIO.fundo - 1.2 ? [{ x: 0, z: z + 2 }] : [];
  return [{ x: RECEPCAO.x, z: RECEPCAO.z }, { x: lado * 3.3, z: 0.6 }, { x: lado * 2.7, z: -2.4 }, { x: lado * 0.4, z: ATRIO.fundo - 1 }, ...meio, parada].map(
    ({ x, z: pz }) => ({ x, z: pz }),
  );
}

export const SALA = { meia: 4.4, altura: 4.2, entrada: 3.4, fim: 6.5 } as const;
export const RACK = { largura: 1.3, altura: 2.35, profundidade: 0.55, passo: 1.5 } as const;
/** Themed bay between groups of racks: width along the wall. */
export const BAIA = 4.6;
const GRUPO = 4;

export interface RackNaPlanta extends Ponto {
  lado: Lado;
}
export interface Baia extends Ponto {
  lado: Lado;
  /** Order of the bay in the room, to vary the scenery. */
  n: number;
}
export interface PlantaDaSala {
  racks: RackNaPlanta[];
  baias: Baia[];
  /** The hall goes from z = 0 to z = -comprimento. */
  comprimento: number;
}

/** Racks of a side in groups of four; a group of one or two joins the one before it. */
function grupos(total: number): number[] {
  const partes: number[] = [];
  for (let resta = total; resta > 0; resta -= GRUPO) partes.push(Math.min(GRUPO, resta));
  if (partes.length > 1 && partes.at(-1)! < 3) partes.push(partes.pop()! + partes.pop()!);
  return partes;
}

/** The left side starts with a bay and the right one with racks: from the door the person sees both. */
export function plantaDaSala(total: number): PlantaDaSala {
  const racks: RackNaPlanta[] = [];
  const baias: Baia[] = [];
  let maior = 0;
  let n = 0;
  const sobra: Array<{ lado: Lado; z: number }> = [];
  for (const lado of [-1, 1] as const) {
    let z = -SALA.entrada;
    const baia = () => {
      baias.push({ lado, x: lado * SALA.meia, z: z - BAIA / 2, n: n++ });
      z -= BAIA;
    };
    let i = lado === -1 ? 0 : 1;
    if (lado === -1) baia();
    grupos(lado === -1 ? Math.ceil(total / 2) : Math.floor(total / 2)).forEach((g, k, todos) => {
      for (let r = 0; r < g; r++, i += 2) {
        racks[i] = { lado, x: lado * (SALA.meia - RACK.profundidade / 2), z: z - RACK.passo / 2 };
        z -= RACK.passo;
      }
      if (lado === 1 || k < todos.length - 1) baia();
    });
    sobra.push({ lado, z });
    maior = Math.max(maior, -z);
  }
  // The shorter side gets bays up to the end, so no wall is left bare.
  for (const { lado, z } of sobra)
    for (let livre = z; livre - BAIA >= -maior - 0.6; livre -= BAIA) baias.push({ lado, x: lado * SALA.meia, z: livre - BAIA / 2, n: n++ });
  return { racks, baias, comprimento: maior + 0.6 + SALA.fim };
}

export const ENTRADA_DA_SALA: Parada = { x: 0, y: OLHOS, z: -0.6, olha: { x: 0, y: 1.55, z: -9 } };
/** In front of a rack, at a distance that shows it from top to bottom. */
export function paradaDoRack(r: RackNaPlanta): Parada {
  return { x: r.x - r.lado * 3, y: 1.5, z: r.z, olha: { x: r.x, y: 1.24, z: r.z } };
}
/** Stop in the middle of the hall, looking ahead. */
export function paradaDoCorredorDaSala(z: number, comprimento: number): Parada {
  const zz = Math.max(-comprimento + SALA.fim - 0.5, Math.min(-0.6, z));
  return { x: 0, y: OLHOS, z: zz, olha: { x: 0, y: 1.55, z: zz - 8 } };
}

export interface Celula {
  x: number;
  y: number;
  largura: number;
  altura: number;
}
export const FRENTE = { largura: 1.14, altura: 2.02, base: 0.17 } as const;
/**
 * Slots of a rack front, one per item, from top to bottom. The number of columns is the one that brings the slot closest to the
 * shape asked by the room (`aspecto`: width over height), so a rack of three items looks as full as one of forty.
 */
export function celulas(itens: number, aspecto: number): Celula[] {
  if (itens < 1) return [];
  let colunas = 1;
  let melhor = Infinity;
  for (let c = 1; c <= Math.min(8, itens); c++) {
    const forma = FRENTE.largura / c / (FRENTE.altura / Math.ceil(itens / c));
    const vazias = Math.ceil(itens / c) * c - itens;
    const nota = Math.abs(Math.log(forma / aspecto)) + vazias * 0.04;
    if (nota < melhor) {
      melhor = nota;
      colunas = c;
    }
  }
  const linhas = Math.ceil(itens / colunas);
  const largura = FRENTE.largura / colunas;
  const altura = FRENTE.altura / linhas;
  return Array.from({ length: itens }, (_v, i) => ({
    x: -FRENTE.largura / 2 + largura * ((i % colunas) + 0.5),
    y: FRENTE.base + FRENTE.altura - altura * (Math.floor(i / colunas) + 0.5),
    largura,
    altura,
  }));
}
