// SPDX-License-Identifier: MIT
// Contract of `api/flows/<id>.json` (ADR 0005), the flow of one Demanda as the flow island reads it. Two kinds of parts:
//   - raw guide data (`raias`, `decisoes`, `playbooks`): already contracted by the guide schema (schema/flows.schema.json), so the
//     API points at its `$defs` instead of repeating the fields. A field added to the guide is added there, as today, and the API
//     follows. `paraOGuia` marks them; the generator turns the mark into a `$ref`.
//   - data the site computes (`nos`, `perguntas`, `papeis`, `dados`, `ritos`, `externos`, `skills`, `diagrams`): closed here.
// The site builds it in site/src/flows/render/api.ts with these types.
import { z } from 'zod';
import { LOCALES } from '../common/content';

/** Key that marks a schema as "an item of the guide schema `$defs/<valor>`" (see the header). */
export const MARCA_DO_GUIA = 'x-guia';
const paraOGuia = (def: 'Raia' | 'Decisao' | 'Playbook' | 'EixoDeVariante' | 'ConflitoDeVariantes') =>
  z.record(z.string(), z.unknown()).meta({ [MARCA_DO_GUIA]: def });

export const LetrasRaciSchema = z.object({ R: z.array(z.string()), A: z.array(z.string()), C: z.array(z.string()), I: z.array(z.string()) });
export type LetrasRaci = z.infer<typeof LetrasRaciSchema>;

export const RefDadoSchema = z.object({ id: z.string(), tipo: z.enum(['artefato', 'variavel']), url: z.string().nullable() });
export type RefDado = z.infer<typeof RefDadoSchema>;

/** Technique cited by a node or Subtarefa: reference plus the name shown in the Modal_de_Playbook (text stays on the entity page). */
/** Link to the page of a technique, an artifact or a skill. */
export const DestinoApiSchema = z.object({ id: z.string(), nome: z.string(), url: z.string().nullable() });
export type DestinoApi = z.infer<typeof DestinoApiSchema>;

/** A technique of a step. `ferramentas`: catalog tools whose note points to the technique (D22), computed at build. */
export const RefTecnicaSchema = z.object({
  id: z.string(),
  nome: z.string(),
  url: z.string().nullable(),
  uso: z.string().optional(),
  ferramentas: z.array(DestinoApiSchema).optional(),
});
export type RefTecnica = z.infer<typeof RefTecnicaSchema>;

export const CategoriaApiSchema = DestinoApiSchema.extend({ catalogo: DestinoApiSchema.optional(), ferramentas: z.array(DestinoApiSchema).optional() });
export type CategoriaApi = z.infer<typeof CategoriaApiSchema>;

/** Subtarefa as the task map shows it (spec fluxo-de-demanda, 3): label, when it applies and why, besides the links. */
export const SubtarefaApiSchema = z.object({
  id: z.string(),
  rotulo: z.string().optional(),
  porque: z.string().optional(),
  /** Readable condition (`quando` of the guide), empty when the Subtarefa always applies. */
  quando: z.string().optional(),
  /** The guide states that no tool helps this step. */
  semFerramenta: z.boolean().optional(),
  raci: LetrasRaciSchema,
  entradas: z.array(RefDadoSchema),
  saidas: z.array(RefDadoSchema),
  tecnicas: z.array(RefTecnicaSchema),
  categorias: z.array(CategoriaApiSchema).optional(),
  guias: z.array(DestinoApiSchema).optional(),
});
export type SubtarefaApi = z.infer<typeof SubtarefaApiSchema>;

export const NoApiSchema = z.object({
  id: z.string(),
  tipo: z.string(),
  raia: z.string(),
  raci: LetrasRaciSchema,
  entradas: z.array(RefDadoSchema),
  saidas: z.array(RefDadoSchema),
  /** Techniques of the node and of its Subtarefas, deduplicated, in guide order. */
  tecnicas: z.array(RefTecnicaSchema),
  /** Tool categories and practical guides of the Nó (subtasks carry their own). */
  categorias: z.array(CategoriaApiSchema).optional(),
  guias: z.array(DestinoApiSchema).optional(),
  subtarefas: z.array(SubtarefaApiSchema),
  /** The guide states that no tool helps this Nó (a task without Subtarefas). */
  semFerramenta: z.boolean().optional(),
  /** Own diagram of the task (spec fluxo-de-demanda, 4): its kind, the Mermaid text and why it is there. */
  diagrama: z.object({ tipo: z.string(), texto: z.string(), porque: z.string().optional() }).optional(),
  /**
   * A gateway that varies by the flow's context variables (spec novas-demandas, R2.3; owner decision D14): for each condition,
   * the readable condition, the variables it reads (for filters by context), who decides and approves there (the gateway's
   * RACI with the item's overrides) and how the decision happens.
   */
  porContexto: z
    .array(
      z.object({
        quando: z.string(),
        variaveis: z.array(z.string()),
        raci: LetrasRaciSchema,
        decide: z.string().optional(),
        exemplo: z.string().optional(),
      }),
    )
    .optional(),
  /** Contexts where the kit recommends skipping the step (spec passos-por-contexto): why, the risk and what to do instead. */
  dispensavel: z
    .array(
      z.object({
        quando: z.string(),
        variaveis: z.array(z.string()),
        motivo: z.string(),
        risco: z.string(),
        recomendacao: z.string(),
        fontes: z.array(DestinoApiSchema),
        seguePor: z.string().optional(),
      }),
    )
    .optional(),
  /** Why no context may skip this step. */
  indispensavel: z.string().optional(),
});
export type NoApi = z.infer<typeof NoApiSchema>;

export const DadoApiSchema = z.object({
  tipo: z.enum(['artefato', 'variavel']),
  nome: z.string(),
  url: z.string().nullable(),
  tipoArtefato: z.string().optional(),
  /** Label of `tipoArtefato` in the page language (spec correcoes-da-avaliacao, D23). */
  rotuloTipoArtefato: z.string().optional(),
  /** Label of `subtipo` in the page language. */
  rotuloSubtipo: z.string().optional(),
  subtipo: z.string().optional(),
  produzidoPor: z.array(z.string()),
  consumidoPor: z.array(z.string()),
  semProdutor: z.boolean(),
});
export type DadoApi = z.infer<typeof DadoApiSchema>;

export const PapelApiSchema = z.object({ id: z.string(), nome: z.string(), url: z.string().nullable() });
export type PapelApi = z.infer<typeof PapelApiSchema>;

/** Rito cited by the demand: name, page and the Nós (and Subtarefas) of this demand where it happens. Text stays on the rito page. */
export const RitoApiSchema = z.object({ nome: z.string(), url: z.string().nullable(), nos: z.array(z.string()) });
export type RitoApi = z.infer<typeof RitoApiSchema>;

/** Producer or consumer outside this demand (a Nó of another Demanda): never drawn here, so only name, page and kind. */
export const ExternoApiSchema = z.object({ nome: z.string(), url: z.string().nullable(), tipo: z.string() });
export type ExternoApi = z.infer<typeof ExternoApiSchema>;

/**
 * Key question of a playbook: the API carries the text once, keyed by id, plus the techniques that answer it and the artifacts
 * where the answer is recorded (present only when the guide declares them).
 */
export const PerguntaApiSchema = z.object({
  texto: z.string(),
  respondeCom: z.array(DestinoApiSchema).optional(),
  registraEm: z.array(DestinoApiSchema).optional(),
});
export type PerguntaApi = z.infer<typeof PerguntaApiSchema>;

export const FluxoApiSchema = z.object({
  id: z.string().min(1),
  tipo: z.string(),
  locale: z.enum(LOCALES),
  nome: z.string(),
  sigla: z.string().nullable(),
  /** The common library (`comum`): lanes other demands call, without a diagram of its own. */
  biblioteca: z.boolean(),
  /** Level in the hierarchy (spec hierarquia-de-demandas): execucao, projeto or programa. */
  nivel: z.enum(['execucao', 'projeto', 'programa']),
  /** Demands this one orchestrates (targets of its `orquestra` links), in guide order. */
  filhas: z.array(z.string()),
  /** Projetos and programas that can orchestrate this demand. */
  pais: z.array(z.string()),
  /** Steps without which the demand does not reach its main outcome. Absent while the demand declares no `desfecho_principal`. */
  caminhoMinimo: z
    .object({ desfecho: z.string(), nos: z.array(z.string()), alternativas: z.array(z.string()), tarefas: z.number().int(), observacao: z.string().optional() })
    .optional(),
  raias: z.array(paraOGuia('Raia')),
  decisoes: z.array(paraOGuia('Decisao')),
  playbooks: z.array(paraOGuia('Playbook')),
  /** Axes of variants the demand accepts and what holds when two options meet. Absent in a demand without axes. */
  variantes: z.object({ eixos: z.array(paraOGuia('EixoDeVariante')), conflitos: z.array(paraOGuia('ConflitoDeVariantes')) }).optional(),
  /** True when this locale has no translation of the guide content and the pt-BR text is served (Requirements 6.12, 15.5). */
  fallback: z.boolean(),
  perguntas: z.record(z.string(), PerguntaApiSchema),
  /** Decisions and playbooks of the common lanes this demand calls (kept apart from the demand's own). */
  comuns: z.object({ decisoes: z.array(z.object({ id: z.string(), playbook: z.string() })), playbooks: z.array(paraOGuia('Playbook')) }),
  /** Mermaid text of the views `visao` and `completo`; empty for the library. */
  diagrams: z.record(z.string(), z.string()),
  papeis: z.array(PapelApiSchema),
  nos: z.array(NoApiSchema),
  dados: z.record(z.string(), DadoApiSchema),
  ritos: z.record(z.string(), RitoApiSchema),
  externos: z.record(z.string(), ExternoApiSchema),
  /** Skills that point to each Nó and Subtarefa; items without skills are left out. */
  skills: z.record(z.string(), z.array(DestinoApiSchema)),
});
export type FluxoApi = z.infer<typeof FluxoApiSchema>;
