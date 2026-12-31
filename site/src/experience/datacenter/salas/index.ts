// SPDX-License-Identifier: MIT
// Scenery of each room. A room without its own yet (phase 4 of the spec) shows the common skeleton: floor, walls and racks.
import type { SalaId } from '@lib/experience/datacenter/salas';
import { armazenamento } from './armazenamento';
import { biblioteca } from './biblioteca';
import { coworking } from './coworking';
import type { Espaco, Peca } from './peca';

export const CENARIOS: Readonly<Partial<Record<SalaId, (e: Espaco) => Peca[]>>> = { armazenamento, biblioteca, coworking };
export type { Espaco, Forma, Peca } from './peca';
