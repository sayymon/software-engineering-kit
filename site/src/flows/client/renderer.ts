// SPDX-License-Identifier: MIT
// Renderizador / Perspectiva contract of the flow page (Requirement 19.2, 19.3). The page talks only to these interfaces:
// a new Perspectiva implements `Renderizador` and joins the open registry `PERSPECTIVAS`
// without touching `lib/flow-graph` or the Astro page.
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

/** Perspective used when `persp` is absent or unknown. */
export const PERSPECTIVA_PADRAO = 'mermaid';

/** Registered Perspectiva for `id`, or the default one. */
export function perspectivaDe(id: string | undefined): Renderizador {
  return (id !== undefined ? PERSPECTIVAS[id] : undefined) ?? (PERSPECTIVAS[PERSPECTIVA_PADRAO] as Renderizador);
}

registrarPerspectiva(renderizadorMermaid);
registrarPerspectiva(renderizador3d);
registrarPerspectiva(renderizadorTexto);
