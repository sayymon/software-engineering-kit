// SPDX-License-Identifier: MIT
// Address of the data center: #sala=<sala>&rack=<rack>&item=<id>. Each level depends on the one before it. An address that no longer
// exists falls back to the closest level that does, and says so (Requirement 4).
import { SALAS, type SalaId } from './salas';

export interface Lugar {
  sala?: SalaId;
  rack?: string;
  item?: string;
}
export type RackDoEndereco = { id: string; chave: string; itens?: readonly string[] };

export function ler(hash: string): { sala?: string; rack?: string; item?: string } {
  const q = new URLSearchParams(hash.replace(/^#/, ''));
  const campo = (c: string) => q.get(c) || undefined;
  return { sala: campo('sala'), rack: campo('rack'), item: campo('item') };
}

export function serializar(l: Lugar): string {
  const partes = [l.sala && ['sala', l.sala], l.sala && l.rack && ['rack', l.rack], l.sala && l.rack && l.item && ['item', l.item]];
  return partes.flatMap((p) => (p ? [`${p[0]}=${encodeURIComponent(p[1] as string)}`] : [])).join('&');
}

/**
 * The place that exists for an address. `racksDa` gives the racks of a room; without `itens` (data not downloaded) the item is
 * kept as asked. A category that grew splits into numbered racks, so an old link to it finds the rack that has the item.
 */
export function resolver(pedido: ReturnType<typeof ler>, racksDa: (sala: SalaId) => readonly RackDoEndereco[]): { lugar: Lugar; perdido: boolean } {
  if (!pedido.sala) return { lugar: {}, perdido: !!(pedido.rack || pedido.item) };
  const sala = SALAS.find((s) => s === pedido.sala);
  if (!sala) return { lugar: {}, perdido: true };
  if (!pedido.rack) return { lugar: { sala }, perdido: !!pedido.item };
  const racks = racksDa(sala);
  const chave =
    racks.find((r) => r.id === pedido.rack)?.chave ?? racks.find((r) => r.chave === pedido.rack || r.chave === pedido.rack!.replace(/-\d+$/, ''))?.chave;
  const irmaos = racks.filter((r) => r.chave === chave);
  const comItem = pedido.item ? irmaos.filter((r) => r.itens?.includes(pedido.item!)) : [];
  const rack = comItem.find((r) => r.id === pedido.rack) ?? comItem[0] ?? irmaos.find((r) => r.id === pedido.rack) ?? irmaos[0];
  if (!rack) return { lugar: { sala }, perdido: true };
  if (!pedido.item) return { lugar: { sala, rack: rack.id }, perdido: false };
  if (rack.itens && !rack.itens.includes(pedido.item)) return { lugar: { sala, rack: rack.id }, perdido: true };
  return { lugar: { sala, rack: rack.id, item: pedido.item }, perdido: false };
}

/** One level up. */
export function acima(l: Lugar): Lugar {
  if (l.item) return { sala: l.sala, rack: l.rack };
  return l.rack ? { sala: l.sala } : {};
}
