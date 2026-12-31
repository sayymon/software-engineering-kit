// SPDX-License-Identifier: MIT
// Renderizador / Perspectiva contract of the flow page (Requirement 19.2, 19.3): the types the page and every Perspectiva
// share. Kept apart from the registry (renderer.ts), which imports the Perspectivas, so the Perspectivas can name the
// contract without importing the registry back.
import type { ConjuntoExpandido } from '@lib/flows/graph/expansao';
import type { ModeloDeGrafo } from '@lib/flows/schema/grafo';
import type { CacheDeSvg } from './cache-svg';
import type { Detalhes } from './perspectives/detalhes-3d';

/** What the Diagrama shows. `view` is `geral` | `raia:<id>` | `completo`; `expandidas` is empty in `geral` and every lane in `completo`. */
export type EstadoDiagrama = {
  view: string;
  expandidas: ConjuntoExpandido;
  /** Global subtasks toggle (Requirement 5). */
  subtarefas: boolean;
  /** `completo` drawn without the lane groupings (Requirement 4.6). Ignored outside `completo`. */
  semRaias?: boolean;
  noSelecionado?: string;
  noDestacado?: string;
};

export interface InstanciaRenderizador {
  /** Redraws for a new state (view change, subtasks, highlight). Resolves when the new drawing is on screen. */
  atualizar(estado: EstadoDiagrama): Promise<void>;
  /** Moves keyboard focus to the element of the node (or `cluster:<raia>`). No-op when it is not drawn. */
  focarNo(idNo: string): void;
  destruir(): void;
}

/** What the page gives the Perspectiva besides the graph: UI strings, the textual alternative and the redraw cache (task 6.4). */
export interface OpcoesDeMontagem {
  t?: (chave: string, vars?: Record<string, string | number>) => string;
  mostrarAlternativaTextual?: () => void;
  cache?: CacheDeSvg;
  /** Who works on each step and its artifacts, already with the chosen variants. Undefined when they could not be loaded. */
  detalhes?: () => Promise<Detalhes | undefined>;
}

export interface Renderizador {
  /** Perspective id (`persp` in the Fragmento_de_Estado): 'mermaid' | '3d' | ... */
  readonly perspectiva: string;
  montar(container: HTMLElement, grafo: ModeloDeGrafo, estado: EstadoDiagrama, opcoes?: OpcoesDeMontagem): Promise<InstanciaRenderizador>;
}
