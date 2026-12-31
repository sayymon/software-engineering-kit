// SPDX-License-Identifier: MIT
// Contract of `api/saude.json`, the catalog side of the health board. Apart from `saude.ts`, so that Zod stays out of the browser.
import { z } from 'zod';
import { CATEGORIAS_DE_MONITORAMENTO } from './saude';

const Categoria = z.enum(CATEGORIAS_DE_MONITORAMENTO);
const FerramentaSchema = z.object({
  id: z.string().min(1),
  nome: z.string().min(1),
  /** Note of the kit (site path), or the official site of a product without a note. */
  url: z.string().optional(),
  semNota: z.literal(true).optional(),
  resumo: z.string().optional(),
  idioma: z.literal('pt-BR').optional(),
  categorias: z.array(Categoria).min(1),
});
export type FerramentaDeMonitoramento = z.infer<typeof FerramentaSchema>;

export const SaudeSchema = z.object({
  /** Page of the kit, or official site, of the item of each provider. */
  links: z.record(z.string(), z.string().min(1)),
  categorias: z.array(z.object({ id: Categoria, nome: z.string().min(1) })),
  ferramentas: z.array(FerramentaSchema).min(1),
});
export type SaudeApi = z.infer<typeof SaudeSchema>;
