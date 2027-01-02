// SPDX-License-Identifier: MIT
// What the data center asks of a scene (spec catalogo-data-center-3d). The page talks to this; renderer-3d.ts draws it.
import type { SalaId } from '@lib/experience/datacenter/salas';
import type { Inicio } from './avesso';
import type { Humor } from './robo';

/** Something the person can go to: a door, a rack or an item. */
export interface Destino {
  id: string;
  nome: string;
}
export interface RackNaCena extends Destino {
  /** Items in the rack: one drawer each. */
  itens: number;
}
export type Estado = { portas: Destino[] } & (
  | { nivel: 'recepcao' }
  | {
      nivel: 'sala';
      sala: SalaId;
      racks: RackNaCena[];
      /** Rack the person stands in front of, its items once downloaded, and the chosen one. */
      rack?: string;
      unidades?: Destino[];
      item?: string;
    }
);

export interface Cena {
  mostrar(estado: Estado, animar: boolean): void;
  /** Walks ahead or back in the hall; false when there is nowhere to go. */
  andar(passos: number): void;
  virar(radianos: number): void;
  /** Slow walk to the end of the room, for the guided tour. */
  passear(): void;
  /** Goes straight to the end of the walk under way. */
  pular(): void;
  humor(h: Humor, falarPor?: number): void;
  acenar(): void;
  /** Walks up to the dashboard of the place, until it takes the view; without one, `chegou` comes at once. */
  olharPainel(chegou: () => void, animar: boolean): void;
  /** Flash of light over the bell. */
  tocar(): void;
  /** The bell rang too much: the security bot comes (`chegou`) and takes the person out through the home page (`saiu`). */
  expulsar(chegou: () => void, saiu: () => void): void;
  /** Part of the stage covered by the panel, in pixels: the scene moves to what is left. */
  cobrir(esquerda: number, embaixo: number, emCima?: number): void;
  pausar(parado: boolean): void;
  destruir(): void;
}

export interface Saida {
  /** Name shown with the pointer over the bot. */
  bot: string;
  /** Sign over the way out of a room, the bell, and its name with the pointer over it. */
  recepcao: string;
  campainha: string;
  painel: string;
  /** Poster on the walls, that leads to the repository. */
  cartaz: string;
  /** Name of the security bot: the first letters go on its badge. */
  guarda: string;
  voltar: string;
  /** Words of the home page, seen from behind in the lobby. */
  inicio: Inicio;
  /** A click on a door, a rack, a drawer, the bot, the home page behind the lobby, the way out of a room, or a secret passage (its antenna and the neural networks on the walls). */
  escolher(tipo: 'porta' | 'rack' | 'item' | 'bot' | 'segredo' | 'inicio' | 'saida' | 'campainha' | 'painel', id: string): void;
  /** What is under the pointer, with its position in the stage. */
  apontar(nome: string | undefined, x: number, y: number): void;
  /** Walking or stopped. */
  andando(sim: boolean): void;
  /** The browser took the WebGL context away. */
  perdeu(): void;
}
