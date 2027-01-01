// SPDX-License-Identifier: MIT
// What makes a room itself: colors, how its racks look and the scenery of its bays. In a bay and at the end of the room the origin is
// the middle of the floor at the wall line and +z points at the person; a bay goes 1.6 m into the wall and is 4.6 m wide.
import type { Celula } from '@lib/experience/datacenter/planta';
import type { Oficina } from '../oficina';

export type Cenario = (o: Oficina) => void;
export interface Tema {
  /** Color of the lights of the room, of its door and of its signs. */
  cor: number;
  parede: number;
  piso: number;
  teto: number;
  /** Color the end of the hall fades into. */
  longe: number;
  /** How lit the room is, 1 being an office. */
  claridade: number;
  rack: number;
  /** Width over height of a slot, and what is in it. The origin is the front of the rack, +z to the person. */
  aspecto: number;
  gaveta(o: Oficina, c: Celula, i: number): void;
  baias: readonly Cenario[];
  fim: Cenario;
  /** Hangs from the ceiling along the hall. The origin is the ceiling. */
  pendurado?: Cenario;
}
