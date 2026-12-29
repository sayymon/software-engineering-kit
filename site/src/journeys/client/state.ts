// SPDX-License-Identifier: MIT
// Fragmento_de_Estado of the Jornadas Area island (Requirements 12.5, 12.6, 15.10). Pure parse/serialize plus a thin
// history writer, the same mechanism of the flow island (flows/client/state.ts) and of the Catalogo island
// (catalog/client/state.ts): applying a Filtro rewrites `location.hash` with `history.pushState` (Back undoes it)
// without reloading the page, and a URL opened with a fragment reproduces the same result.
//
// Hash format (compact and readable, no base64 JSON):
//   #q=<busca>&emissor=<emissor>&area=<area>
//   - `q` is the busca (URL-encoded); `emissor` and `area` are single values of the page selects.
//   - `emissor` filters the certifications (Requirement 12.5: "emissor da certificação"); `area` filters the
//     competências (Requirement 12.5: "área da competência"). The text busca spans the three groups.
//   - `nivel`, `pais` and `modalidade` filter the degrees and courses (spec formacao-e-certificacoes).
//   - Values unknown to the page (not offered by the selects) are ignored on read, and the fragment is rewritten
//     in canonical form (`q`, `emissor`, `area`, in this order), so copying the URL always reproduces the result.
export type ModoDeEscrita = 'replace' | 'push';

export interface EstadoDasJornadas {
  /** Busca por substring. Empty or whitespace means no busca. */
  busca?: string;
  /** Emissor selected in the certifications filter. Absent = sem Filtro. */
  emissor?: string;
  /** Área selected in the competências filter. Absent = sem Filtro. */
  area?: string;
  /** Filters of the degrees and courses: level, country code and format of the classes. */
  nivel?: string;
  pais?: string;
  modalidade?: string;
  /** Role the page is seen as (guide id); `todos` turns off the stored preference. */
  papel?: string;
  /** Single group of the page to show (section id). Absent = every group. */
  grupo?: string;
}

/** Filters of the degrees and courses, in the order of the address. */
export const FILTROS_DE_FORMACAO = ['nivel', 'pais', 'modalidade'] as const;
export type FiltroDeFormacao = (typeof FILTROS_DE_FORMACAO)[number];

/** Values the page offers (the selects), so unknown fragments fall out on read. */
export type ModeloDoEstado = {
  emissores: readonly string[];
  areas: readonly string[];
  papeis?: readonly string[];
  grupos?: readonly string[];
  formacao?: Partial<Record<FiltroDeFormacao, readonly string[]>>;
};

export const estadoVazio = (): EstadoDasJornadas => ({});

const seguro = (v: string): string => encodeURIComponent(v);
const desfaz = (v: string): string => {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

/** Trims the busca and keeps only emissor/area the page knows. */
export function normalizarEstado(estado: EstadoDasJornadas, modelo: ModeloDoEstado): EstadoDasJornadas {
  const busca = estado.busca?.trim();
  const emissor = modelo.emissores.includes(estado.emissor ?? '') ? estado.emissor : undefined;
  const area = modelo.areas.includes(estado.area ?? '') ? estado.area : undefined;
  const papel = estado.papel === 'todos' || modelo.papeis?.includes(estado.papel ?? '') ? estado.papel : undefined;
  const grupo = modelo.grupos?.includes(estado.grupo ?? '') ? estado.grupo : undefined;
  const formacao = Object.fromEntries(FILTROS_DE_FORMACAO.flatMap((f) => (modelo.formacao?.[f]?.includes(estado[f] ?? '') ? [[f, estado[f]]] : [])));
  return {
    ...(busca ? { busca } : {}),
    ...(emissor ? { emissor } : {}),
    ...(area ? { area } : {}),
    ...formacao,
    ...(papel ? { papel } : {}),
    ...(grupo ? { grupo } : {}),
  };
}

/** Parses `location.hash` (with or without `#`). Unknown keys and values fall out; the rest is normalized. */
export function lerEstado(hash: string, modelo: ModeloDoEstado): EstadoDasJornadas {
  const texto = hash.startsWith('#') ? hash.slice(1) : hash;
  const bruto: EstadoDasJornadas = {};
  for (const parte of texto.split('&')) {
    const i = parte.indexOf('=');
    if (i <= 0) continue;
    const chave = parte.slice(0, i);
    const valor = desfaz(parte.slice(i + 1));
    if (chave === 'q') {
      if (valor.trim()) bruto.busca = valor.trim();
    } else if (chave === 'emissor') {
      bruto.emissor = valor;
    } else if (chave === 'area') {
      bruto.area = valor;
    } else if (chave === 'papel') {
      bruto.papel = valor;
    } else if (chave === 'grupo') {
      bruto.grupo = valor;
    } else if ((FILTROS_DE_FORMACAO as readonly string[]).includes(chave)) {
      bruto[chave as FiltroDeFormacao] = valor;
    }
  }
  return normalizarEstado(bruto, modelo);
}

/** Serializes to the canonical fragment (without `#`): `q`, `emissor`, `area`, in this order. Empty state gives ''. */
export function serializarEstado(estado: EstadoDasJornadas, modelo: ModeloDoEstado): string {
  const e = normalizarEstado(estado, modelo);
  const partes: string[] = [];
  if (e.busca) partes.push(`q=${seguro(e.busca)}`);
  if (e.emissor) partes.push(`emissor=${seguro(e.emissor)}`);
  if (e.area) partes.push(`area=${seguro(e.area)}`);
  for (const f of FILTROS_DE_FORMACAO) if (e[f]) partes.push(`${f}=${seguro(e[f])}`);
  if (e.papel) partes.push(`papel=${seguro(e.papel)}`);
  if (e.grupo) partes.push(`grupo=${seguro(e.grupo)}`);
  return partes.join('&');
}

interface Janela {
  location: Pick<Location, 'pathname' | 'search' | 'hash'>;
  history: Pick<History, 'replaceState' | 'pushState' | 'state'>;
}

/** Reads the current state from the URL. */
export function lerDaUrl(modelo: ModeloDoEstado, win: Janela = window): EstadoDasJornadas {
  return lerEstado(win.location.hash, modelo);
}

/**
 * Writes a state to the URL with `history.replaceState` or `history.pushState`: no navigation, no reload, no fetch.
 * Returns false (and writes nothing) when the fragment already matches.
 */
export function escreverEstado(modelo: ModeloDoEstado, estado: EstadoDasJornadas, modo: ModoDeEscrita = 'replace', win: Janela = window): boolean {
  const fragmento = serializarEstado(estado, modelo);
  const atual = win.location.hash.startsWith('#') ? win.location.hash.slice(1) : win.location.hash;
  if (fragmento === atual) return false;
  const url = `${win.location.pathname}${win.location.search}${fragmento ? `#${fragmento}` : ''}`;
  if (modo === 'push') win.history.pushState(win.history.state, '', url);
  else win.history.replaceState(win.history.state, '', url);
  return true;
}

/**
 * Applies a partial change on top of the current URL state, normalizes it and writes it. An explicit `undefined`
 * clears the field; an omitted field keeps it.
 */
export function atualizarEstado(
  modelo: ModeloDoEstado,
  mudanca: Partial<EstadoDasJornadas>,
  modo: ModoDeEscrita = 'replace',
  win: Janela = window,
): EstadoDasJornadas {
  const atual = lerDaUrl(modelo, win);
  const proximo = normalizarEstado({ ...atual, ...mudanca }, modelo);
  escreverEstado(modelo, proximo, modo, win);
  return proximo;
}
