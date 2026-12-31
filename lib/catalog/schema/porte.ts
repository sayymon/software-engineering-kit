// SPDX-License-Identifier: MIT
// Company sizes a tool or use case declares (decision P6: one vocabulary of `porte`). They are values of the context variable
// `porte` of the guide, without `startup`: the sources read for a tool do not tell a startup from a small company, so a
// startup reads what serves `pequena`. A test fails when a value here is not in the guide.
import { z } from 'zod';

export const PORTES_DO_CATALOGO = ['freelance', 'pequena', 'media', 'grande'] as const;
export const portes = z.array(z.enum(PORTES_DO_CATALOGO));
