// SPDX-License-Identifier: MIT
import { z } from 'zod';
import { isoDate } from '../../common/schema/common';

/** `provedor` of a measurement that mixes providers, such as the traffic of a gateway. */
export const PROVEDOR_VARIOS = 'varios';

/**
 * Measured latency of one model: content/data/medicoes/<modelo>.yaml (spec lacunas-por-papel, area of AI, IA2). Latency depends
 * on the provider and on the day, so it lives apart from the model note, with one entry per provider and date.
 */
export const MedicoesDoModelo = z.strictObject({
  modelo: z.string().min(1),
  medicoes: z
    .array(
      z
        .strictObject({
          /** Id of a company or tool of the catalog, or `varios`. */
          provedor: z.string().min(1),
          ttftMs: z.number().positive().optional(),
          tokensPorSegundo: z.number().positive().optional(),
          percentil: z.enum(['p50', 'p95']),
          metodo: z.string().min(1),
          quemMediu: z.string().min(1),
          licenca: z.string().min(1),
          fonte: z.url(),
          data: isoDate,
        })
        .refine((m) => m.ttftMs !== undefined || m.tokensPorSegundo !== undefined, 'a measurement needs ttftMs or tokensPorSegundo'),
    )
    .min(1),
});
export type MedicoesDoModelo = z.infer<typeof MedicoesDoModelo>;
export type Medicao = MedicoesDoModelo['medicoes'][number];
