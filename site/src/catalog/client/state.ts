// SPDX-License-Identifier: MIT
// Fragmento_de_Estado of the Catalogo Area island (Requirements 11.8, 11.9, 15.10). Pure parse/serialize plus a thin
// history writer, the same mechanism of the flow island (flows/client/state.ts): applying a Filtro rewrites `location.hash`
// with `history.pushState` (Back undoes it) without reloading the page and without a new fetch, and a URL opened with a
// fragment reproduces the same result.
//
// Hash format (compact and readable, no base64 JSON):
//   #q=<busca>&<campo>=<v1>,<v2>&<campo2>=<v3>
//   - `q` is the busca (URL-encoded); every other key is a Faceta campo with the selected values.
//   - comma = OU inside the Faceta; distinct keys = E between Facetas (the engine semantics of lib/facets/filtrar).
//   - Campos and valores unknown to the published facets.json are ignored on read (like unknown Raias in the flow
//     island) and the fragment is rewritten in canonical form: `q` first, Campos in published order, values in
//     published order. Copying the URL always reproduces the same result.
// The `campoDeTipo` (Requirement 11.10) is just one of the Campos: it is a Faceta like any other and the engine decides
// which of the others stay applicable.
import type { FacetaDoCatalogo, ModeloDoCatalogo } from './contexto';

/** Filter names of saved links that were renamed (spec atributos-e-filtros, Requirement 3.5). */
const NOMES_ANTIGOS: Record<string, string> = { tipos: 'formasDeEntrega' };
/** Values that changed name, and the size of the guide that the catalogue reads as another one (lib/catalog/schema/porte.ts). */
const VALORES_ANTIGOS: Record<string, Record<string, string>> = { porte: { 'pessoa-fisica': 'freelance', startup: 'pequena' } };

export type ModeloDoEstado = Pick<ModeloDoCatalogo, 'campoDeTipo'> & { facetas: readonly Pick<FacetaDoCatalogo, 'campo' | 'valores'>[] };
export type FacetaParaEstado = Pick<FacetaDoCatalogo, 'campo' | 'valores'>;

/** The normalized state: `normalizarEstado`/`lerEstado`/`atualizarEstado` always return it, with `facetas` present. */
export interface EstadoDoCatalogo {
  /** Busca por substring. Empty or whitespace means no busca. */
  busca?: string;
  /** campo -> selected valores (OU inside the campo). Absent campo or empty list = sem Filtro. */
  facetas: Readonly<Record<string, readonly string[]>>;
}

/** What the writers accept: a state with missing parts (missing `facetas` = no Filtro). */
export type EstadoParcial = Partial<EstadoDoCatalogo>;

export const estadoVazio = (): EstadoDoCatalogo => ({ facetas: {} });

// Unlike flows/client/state.ts, `%2C` stays escaped: this fragment lists valores separated by commas, so a valor that
// contains a comma must not split. Everything else is plain encodeURIComponent/decodeURIComponent.
const seguro = (v: string): string => encodeURIComponent(v);
const desfaz = (v: string): string => {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

/**
 * Normalizes a state against the published facets: trims the busca, keeps only Campos and valores that facets.json
 * declares, deduplicates and orders each list by the published order, and drops empty lists.
 */
export function normalizarEstado(estado: EstadoParcial, modelo: ModeloDoEstado): EstadoDoCatalogo {
  const busca = estado.busca?.trim();
  const facetas: Record<string, string[]> = {};
  for (const f of modelo.facetas) {
    const pedidos = new Set((estado.facetas?.[f.campo] ?? []).filter((v) => f.valores.includes(v)));
    if (!pedidos.size) continue;
    facetas[f.campo] = f.valores.filter((v) => pedidos.has(v)); // published order
  }
  return busca ? { busca, facetas } : { facetas };
}

/** Parses `location.hash` (with or without `#`). Unknown Campos and valores fall out; the rest is normalized. */
export function lerEstado(hash: string, modelo: ModeloDoEstado): EstadoDoCatalogo {
  const texto = hash.startsWith('#') ? hash.slice(1) : hash;
  const conhecidas = new Map(modelo.facetas.map((f) => [f.campo, f] as const));
  const facetas: Record<string, string[]> = {};
  let busca: string | undefined;
  for (const parte of texto.split('&')) {
    const i = parte.indexOf('=');
    if (i <= 0) continue;
    let chave = parte.slice(0, i);
    const valores = parte.slice(i + 1);
    chave = NOMES_ANTIGOS[chave] ?? chave;
    if (chave === 'q') {
      const q = desfaz(valores).trim();
      if (q) busca = q;
      continue;
    }
    const f = conhecidas.get(chave);
    if (!f) continue;
    const conhecidos = new Set(f.valores);
    const pedidos = [
      ...new Set(
        valores
          .split(',')
          .map(desfaz)
          .map((v) => VALORES_ANTIGOS[chave]?.[v] ?? v)
          .filter((v) => v && conhecidos.has(v)),
      ),
    ];
    if (pedidos.length) facetas[chave] = pedidos;
  }
  return normalizarEstado(busca ? { busca, facetas } : { facetas }, modelo);
}

/** Serializes to the canonical fragment (without `#`), in the published order. Empty state gives ''. */
export function serializarEstado(estado: EstadoParcial, modelo: ModeloDoEstado): string {
  const partes: string[] = [];
  if (estado.busca) partes.push(`q=${seguro(estado.busca)}`);
  for (const f of modelo.facetas) {
    const vs = estado.facetas?.[f.campo] ?? [];
    if (vs.length) partes.push(`${f.campo}=${vs.map(seguro).join(',')}`);
  }
  return partes.join('&');
}

export type ModoDeEscrita = 'replace' | 'push';

interface Janela {
  location: Pick<Location, 'pathname' | 'search' | 'hash'>;
  history: Pick<History, 'replaceState' | 'pushState' | 'state'>;
}

/** Reads the current state from the URL. */
export function lerDaUrl(modelo: ModeloDoEstado, win: Janela = window): EstadoDoCatalogo {
  return lerEstado(win.location.hash, modelo);
}

/**
 * Writes a state to the URL with `history.replaceState` or `history.pushState`: no navigation, no reload, no fetch.
 * Returns false (and writes nothing) when the fragment already matches.
 */
export function escreverEstado(modelo: ModeloDoEstado, estado: EstadoParcial, modo: ModoDeEscrita = 'replace', win: Janela = window): boolean {
  const fragmento = serializarEstado(estado, modelo);
  const atual = win.location.hash.startsWith('#') ? win.location.hash.slice(1) : win.location.hash;
  if (fragmento === atual) return false;
  const url = `${win.location.pathname}${win.location.search}${fragmento ? `#${fragmento}` : ''}`;
  if (modo === 'push') win.history.pushState(win.history.state, '', url);
  else win.history.replaceState(win.history.state, '', url);
  return true;
}

/**
 * Applies a partial change on top of the current URL state, normalizes it and writes it. `busca: undefined` clears the
 * busca; an omitted `busca` keeps it. `facetas`, when given, replaces the whole map (empty = clear every Filtro).
 */
export function atualizarEstado(modelo: ModeloDoEstado, mudanca: EstadoParcial, modo: ModoDeEscrita = 'replace', win: Janela = window): EstadoDoCatalogo {
  const atual = lerDaUrl(modelo, win);
  const busca = 'busca' in mudanca ? mudanca.busca : atual.busca;
  const bruto: EstadoParcial = { facetas: mudanca.facetas ?? atual.facetas, ...(busca !== undefined ? { busca } : {}) };
  const proximo = normalizarEstado(bruto, modelo);
  escreverEstado(modelo, proximo, modo, win);
  return proximo;
}
