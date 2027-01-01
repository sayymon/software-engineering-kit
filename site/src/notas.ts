// SPDX-License-Identifier: MIT
// Composition root of the notes in the site, like lib/kit for the entity types (ADR 0008, task 4.5): each context
// registers how its tipos are shown, and only this file joins them. Pages call `renderEntity(ctx, page)` from here.
import type { Page } from '@lib/kit';
import { type Notas, type Rendered, renderEntity as renderNota } from './common/render/entity';
import type { Ctx } from './common/render/util';
import { NOTAS_CATALOG, linhasQueDeclaram } from './catalog';
import { NOTAS_FLOWS } from './flows';
import { NOTAS_JOURNEYS, caminhoDaNota } from './journeys';

export const NOTAS: Notas = {
  tipos: { ...NOTAS_CATALOG, ...NOTAS_JOURNEYS, ...NOTAS_FLOWS },
  depoisDoTexto: [caminhoDaNota],
  secoesFinais: [linhasQueDeclaram],
};

export function renderEntity(ctx: Ctx, page: Page): Rendered {
  return renderNota(ctx, page, NOTAS);
}
