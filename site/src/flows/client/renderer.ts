// SPDX-License-Identifier: MIT
// Renderizador / Perspectiva contract of the flow page (Requirement 19.2, 19.3). The page talks only to these interfaces:
// a new Perspectiva implements `Renderizador` and joins the open registry `PERSPECTIVAS`
// without touching `lib/flow-graph` or the Astro page.
import { menosMovimento } from '../../common/scripts/movimento';
import type { Renderizador } from './contrato';
import { renderizador3d } from './perspectives/3d';
import { renderizadorMermaid } from './perspectives/mermaid';
import { renderizadorTexto } from './perspectives/texto';

export type { EstadoDiagrama, InstanciaRenderizador, OpcoesDeMontagem, Renderizador } from './contrato';

/** Open registry of Perspectivas by id. Keep `PERSPECTIVAS_CONHECIDAS` (state.ts) in step with its keys. */
export const PERSPECTIVAS: Record<string, Renderizador> = {};

export function registrarPerspectiva(r: Renderizador): void {
  PERSPECTIVAS[r.perspectiva] = r;
}

/** Drawing used when an id has no engine, and the first view of who asks for less motion. */
const PERSPECTIVA_PLANA = 'mermaid';

/** Perspective used when `persp` is absent or unknown: the 3D (owner decision, 2026-12-30), or the 2D for who asks for less motion. */
export const perspectivaPadrao = (doc: Document): string => (menosMovimento(doc) || !('3d' in PERSPECTIVAS) ? PERSPECTIVA_PLANA : '3d');

/** Registered Perspectiva for `id`, or the 2D one. */
export function perspectivaDe(id: string | undefined): Renderizador {
  return (id !== undefined ? PERSPECTIVAS[id] : undefined) ?? (PERSPECTIVAS[PERSPECTIVA_PLANA] as Renderizador);
}

registrarPerspectiva(renderizadorMermaid);
registrarPerspectiva(renderizador3d);
registrarPerspectiva(renderizadorTexto);
