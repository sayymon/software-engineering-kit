// SPDX-License-Identifier: MIT
import { z } from 'zod';
import { BASE_TRANSLATABLE, baseShape, id, statusEditorial, wikilinks } from '../../common/schema/common';

/** Demand sigla: 3 or 4 letters (feat, bug, inc ...). Practical guides keep the 3 letter list. */
const DEMAND_SIGLA_RE = /^[a-z]{3,4}$/;
const rawList = z.array(z.record(z.string(), z.unknown()));

/**
 * Guide demand flow envelope (derived from content/guide/<id>.yaml). The lists keep the guide shapes
 * and are validated in depth by Ajv against schema/flows.schema.json.
 */
export const Demanda = z.strictObject({
  ...baseShape,
  tipo: z.literal('demanda'),
  sigla: z.string().regex(DEMAND_SIGLA_RE).optional(),
  biblioteca: z.boolean().optional(),
  status: statusEditorial.default('rascunho'),
  versao: z.number().int().optional(),
  ordem_das_demandas: z.array(id).optional(),
  artefatos: rawList.optional(),
  variaveis: rawList.optional(),
  papeis: rawList.optional(),
  decisor_construir_comprar_assinar: z.record(z.string(), z.unknown()).optional(),
  raias: rawList,
  decisoes: rawList,
  playbooks: rawList.optional(),
  celulas: rawList.optional(),
  perguntas: rawList.optional(),
  /** [[id]] links derived from the guide reference fields. */
  relacoes: wikilinks.optional(),
  requisitos: z.array(id).optional(),
  abordagens: z.array(id).optional(),
  tecnicas: z.array(id).optional(),
  categorias_ferramenta: z.array(id).optional(),
  /** How the code moves in version control for this demand (validated by flows.schema.json, EstrategiaDeBranch). */
  estrategia_de_branch: z.record(z.string(), z.unknown()).optional(),
  /** End node the minimum path leads to, and the nodes it has to go through (lib/flows/caminho.ts, spec experiencia-por-papel). */
  desfecho_principal: z.string().optional(),
  caminho_passa_por: z.array(z.string()).optional(),
  caminho_evita: z.array(z.string()).optional(),
  caminho_observacao: z.string().optional(),
  /** Short on-call list by phase, ids only (lib/flows/plantao.ts, spec lacunas-por-papel, area of SRE, R1). */
  modo_plantao: z
    .array(z.strictObject({ fase: z.string(), itens: z.array(z.string()).optional(), um_de: z.array(z.string()).optional() }))
    .min(1)
    .optional(),
  /** Axes of variants this demand takes, in the order the page asks them (spec variantes-e-fluxos-3d). */
  eixos_aceitos: z.array(z.string()).optional(),
  /** Level in the hierarchy (spec hierarquia-de-demandas, P2): execucao when absent. */
  nivel: z.enum(['execucao', 'projeto', 'programa']).optional(),
});
export const DEMANDA_TRANSLATABLE = [...BASE_TRANSLATABLE] as const;
