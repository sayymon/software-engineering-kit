// SPDX-License-Identifier: MIT
// What the data center asks of a scene (spec catalogo-data-center-3d). The page talks to this; renderer-3d.ts draws it.
import type { SalaId } from '@lib/experience/datacenter/salas';

/** Something the person can go to: a door, a rack or an item. `href` is the same address the list uses. */
export interface Destino {
  id: string;
  nome: string;
  href: string;
  idioma?: string;
}
export interface RackNaCena extends Destino {
  /** Items in the rack: one unit each. */
  itens: number;
}
export type Estado =
  | { nivel: 'recepcao'; portas: Destino[] }
  | {
      nivel: 'sala';
      sala: SalaId;
      racks: RackNaCena[];
      /** Rack the camera goes to, its items once downloaded, and the chosen one. */
      rack?: string;
      unidades?: Destino[];
      item?: string;
    };

export interface Cena {
  canvas: HTMLCanvasElement;
  mostrar(estado: Estado, animar: boolean): void;
  /** Lights the rack or door under the pointer or with the focus in the list. */
  realcar(id: string | undefined): void;
  girar(radianos: number): void;
  recentrar(): void;
  pausar(parado: boolean): void;
  destruir(): void;
}
