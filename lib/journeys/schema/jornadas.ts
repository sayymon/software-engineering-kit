// SPDX-License-Identifier: MIT
// Types of the journeys context: journey, competency and certification.
import { z } from 'zod';
import { BASE_TRANSLATABLE, baseShape, httpsUrl, id, isoDate, numberOrUnverified, text, wikilink, wikilinks } from '../../common/schema/common';

export const Certificacao = z.strictObject({
  ...baseShape,
  tipo: z.literal('certificacao'),
  /** Roles the note is for (spec formacao-e-certificacoes); absent means it is for everyone. */
  papeis: wikilinks.optional(),
  emissor: z.string(),
  emissorEmpresa: z.string().optional(),
  area: z.enum(['tecnica', 'soft-skill', 'ia']),
  nivel: z.enum(['fundamental', 'associado', 'profissional', 'especialista']),
  formato: z.string().optional(),
  custoUSD: numberOrUnverified.optional(),
  validade: z.string().optional(),
  renovacao: z.string().optional(),
  preRequisitos: z.string().optional(),
  oQueComprova: z.string().optional(),
  paraQuem: z.string().optional(),
  website: httpsUrl,
  status: z.enum(['ativa', 'descontinuada', 'em transição']),
  observacoes: z.string().optional(),
  ferramentas: wikilinks.optional(),
  categorias: wikilinks.optional(),
  habilidadesRelacionadas: wikilinks.optional(),
});
export const CERTIFICACAO_TRANSLATABLE = [
  ...BASE_TRANSLATABLE,
  'formato',
  'validade',
  'renovacao',
  'preRequisitos',
  'oQueComprova',
  'paraQuem',
  'observacoes',
] as const;

export const NIVEIS_DE_FORMACAO = ['graduacao', 'especializacao', 'mestrado', 'curso', 'trilha'] as const;
export const MODALIDADES_DE_FORMACAO = ['presencial', 'hibrido', 'online_ao_vivo', 'online'] as const;

/**
 * A degree, a specialization or a course of one institution (spec formacao-e-certificacoes, R2 and R3). Everything comes from the
 * official page, read on `dataVerificacao`; what the page does not say is "não verificado". Prices and enrolment dates stay out.
 */
export const Formacao = z.strictObject({
  ...baseShape,
  tipo: z.literal('formacao'),
  /** Roles the note is for; absent means it is for everyone. */
  papeis: wikilinks.optional(),
  nivel: z.enum(NIVEIS_DE_FORMACAO),
  /** Note of who offers it (an `empresa` with setor "Educação"). */
  instituicao: wikilink,
  /** ISO 3166-1 alpha-2 code; the page shows the name of the country in the language of the reader. */
  pais: z.string().regex(/^[A-Z]{2}$/, 'country code like BR'),
  modalidade: z.array(z.enum(MODALIDADES_DE_FORMACAO)).min(1),
  /** Languages of the classes, as ISO 639-1 codes. */
  idioma: z.array(z.string().regex(/^[a-z]{2}$/, 'language code like pt')).min(1),
  duracao: text,
  cargaHoraria: text,
  preRequisitos: text,
  oQueEstuda: text,
  paraQuem: text,
  website: httpsUrl,
  status: z.enum(['ativa', 'encerrada']),
  dataVerificacao: isoDate,
  observacoes: z.string().optional(),
});
export const FORMACAO_TRANSLATABLE = [...BASE_TRANSLATABLE, 'duracao', 'cargaHoraria', 'preRequisitos', 'oQueEstuda', 'paraQuem', 'observacoes'] as const;

/** Level of a cargo: a rung on the kit's own scale, with the scope of impact it expects (spec cargos-e-carreira, R2). */
export const NIVEIS_DE_CARGO = [
  'estagio',
  'junior',
  'pleno',
  'senior',
  'staff',
  'senior_staff',
  'principal',
  'distinguished',
  'fellow',
  'coordenacao',
  'gerencia',
  'gerencia_senior',
  'head',
  'diretoria',
  'vp',
  'c_level',
] as const;
export const ESCOPOS_DE_CARGO = ['tarefa', 'time', 'varios_times', 'area', 'organizacao', 'empresa', 'setor'] as const;
export const TRILHAS_DE_CARGO = [
  'engenharia',
  'gestao_de_engenharia',
  'qualidade',
  'dados',
  'infraestrutura',
  'seguranca',
  'produto',
  'design',
  'ia',
  'suporte',
  'agilidade',
] as const;

/** A step of a career: a cargo, optionally at one of its levels (spec cargos-e-carreira, R5). */
export const passoDeCarreira = z.strictObject({ cargo: wikilink, nivel: z.enum(NIVEIS_DE_CARGO).optional() });

const etapa = z.strictObject({
  id,
  titulo: text,
  descricao: z.string().optional(),
  itens: wikilinks.optional(),
  /** What the person can check to know the step is done (spec lacunas-por-papel, IN-3). */
  pronto_quando: z.array(text).min(1).max(4).optional(),
});

export const Jornada = z.strictObject({
  ...baseShape,
  tipo: z.literal('jornada'),
  papeis: wikilinks.optional(),
  etapas: z.array(etapa).min(1),
  certificacoes: wikilinks.optional(),
  competencias: wikilinks.optional(),
  /** The cargo (and level) this journey prepares for; the cargo page lists the journeys that lead to it (R5.2). */
  cargoDestino: passoDeCarreira.optional(),
});
export const JORNADA_TRANSLATABLE = [...BASE_TRANSLATABLE, 'etapas'] as const;

export const Competencia = z.strictObject({
  ...baseShape,
  tipo: z.literal('competencia'),
  area: z.string(),
  niveis: z
    .array(z.strictObject({ nivel: z.enum(['fundamental', 'intermediario', 'avancado']), descricao: text, evidencias: z.array(text).optional() }))
    .min(1)
    .optional(),
  /** Half-life layer of the competency map (fundamentos, distribuida, ia, soft skills). */
  meiaVida: z.string().optional(),
  estudo: z.string().optional(),
  itens: z
    .array(z.strictObject({ nome: text, detalhe: z.string().optional(), /** Note of the kit that covers the item. */ nota: wikilink.optional() }))
    .optional(),
  habilidades: wikilinks.optional(),
  certificacoes: wikilinks.optional(),
});
export const COMPETENCIA_TRANSLATABLE = [...BASE_TRANSLATABLE, 'area', 'niveis', 'meiaVida', 'estudo', 'itens'] as const;

const referencia = z.strictObject({ titulo: text, url: httpsUrl, acesso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) });

const nivelDoCargo = z.strictObject({
  nivel: z.enum(NIVEIS_DE_CARGO),
  escopo: z.enum(ESCOPOS_DE_CARGO),
  descricao: text,
  /** Roles this level adds to the roles of the cargo (for example, a senior engineer also acts as tech lead). */
  papeis: wikilinks.optional(),
  /** Competency level of the kit this rung asks for; above `avancado` the scope makes the difference (D-C4). */
  competenciaEsperada: z.enum(['fundamental', 'intermediario', 'avancado']).optional(),
  /** Career steps out of this level into another cargo (the next level of the same cargo is implicit), R5.1. */
  proximos: z.array(passoDeCarreira).min(1).optional(),
  /** Hiring steps this level adds to the usual steps of the cargo (for example, system design from senior on), R6.2. */
  selecao: wikilinks.min(1).optional(),
});

/** A market job title with its levels and the roles it plays; never part of a RACI (spec cargos-e-carreira). */
export const Cargo = z.strictObject({
  ...baseShape,
  tipo: z.literal('cargo'),
  trilha: z.enum(TRILHAS_DE_CARGO),
  /** Names used in job ads: the English term and the synonyms of the official occupation code. */
  nomesDeMercado: z.array(text).min(1),
  /** Codes of the Brazilian occupation classification (CBO), when there is one. */
  cbo: z.array(z.string().regex(/^\d{4}-\d{2}$/, 'CBO code like 2124-05')).optional(),
  papeis: wikilinks.min(1),
  niveis: z.array(nivelDoCargo).min(1),
  /** Usual hiring steps of the cargo (R6.2). */
  selecao: wikilinks.min(1).optional(),
  verificacao: z.enum(['verificado', 'nao_verificado']),
  /** Primary sources of the title and its levels (a public career ladder, a framework, the CBO files). */
  referencias: z.array(referencia).optional(),
});
export const CARGO_TRANSLATABLE = [...BASE_TRANSLATABLE, 'niveis'] as const;

export const MODALIDADES_DE_SELECAO = ['conversa', 'exercicio_ao_vivo', 'exercicio_assincrono', 'apresentacao'] as const;

/**
 * A hiring step format (spec cargos-e-carreira, R6): what it assesses, how to prepare and original, tool-agnostic examples.
 * Abstract: companies that use it point here from their own note (`processoSeletivo`), with the source and the date.
 */
export const EtapaDeSelecao = z.strictObject({
  ...baseShape,
  tipo: z.literal('etapa_de_selecao'),
  modalidade: z.enum(MODALIDADES_DE_SELECAO),
  formato: text,
  /** Usual length as the sources describe it; "não verificado" when no primary source gives it. */
  duracaoUsual: text,
  oQueAvalia: z.array(text).min(1),
  comoSePreparar: z.array(text).min(1),
  exemplos: z.array(z.strictObject({ tipo: z.enum(['pergunta', 'exercicio']), enunciado: text, oQueObservar: text.optional() })).min(1),
  armadilhas: z.array(text).optional(),
  verificacao: z.enum(['verificado', 'nao_verificado']),
  referencias: z.array(referencia).optional(),
});
export const ETAPA_DE_SELECAO_TRANSLATABLE = [
  ...BASE_TRANSLATABLE,
  'formato',
  'duracaoUsual',
  'oQueAvalia',
  'comoSePreparar',
  'exemplos',
  'armadilhas',
] as const;

/** Evidence level of a claim about AI and work (spec ia-e-carreira-por-papel, R2): published data, someone's projection, or the kit's own reading. */
export const NIVEIS_DE_EVIDENCIA = ['medido', 'projecao', 'leitura_do_kit'] as const;
export const EFEITOS_DA_IA = ['substitui', 'complementa', 'segue_humana'] as const;
export const MOMENTOS_DE_CARREIRA = ['comecando', 'experiente'] as const;
const dataIso = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date like 2026-12-08');

/**
 * One reading of a claim, with its level, source and cut. `medido` and `projecao` need a source and a cut (country, period,
 * population); `projecao` also says who projects and by which method. A source read only through the press is never published.
 */
const leituraDeEvidencia = z
  .strictObject({
    nivel_de_evidencia: z.enum(NIVEIS_DE_EVIDENCIA),
    fonte: z.string().optional(),
    url: httpsUrl.optional(),
    recorte: z.string().optional(),
    metodo: z.string().optional(),
    /** The data is from outside Brazil; the text says so (R2). */
    fora_do_brasil: z.boolean().optional(),
    fonte_secundaria: z.boolean().optional(),
  })
  .superRefine((l, ctx) => {
    if (l.nivel_de_evidencia === 'leitura_do_kit') return;
    for (const campo of ['fonte', 'url', 'recorte'] as const)
      if (!l[campo]) ctx.addIssue({ code: 'custom', path: [campo], message: `${l.nivel_de_evidencia} needs ${campo}` });
    if (l.nivel_de_evidencia === 'projecao' && !l.metodo) ctx.addIssue({ code: 'custom', path: ['metodo'], message: 'projecao needs metodo' });
    if (l.fonte_secundaria)
      ctx.addIssue({ code: 'custom', path: ['fonte_secundaria'], message: 'a number read only from a secondary source is not published' });
  });

/** A claim of one of the four perspectives. Two or more `leituras` mean the sources diverge and the page shows them side by side. */
const afirmacaoSobreIA = z.strictObject({
  texto: text,
  momento: z.array(z.enum(MOMENTOS_DE_CARREIRA)).min(1).optional(),
  /** What to do about it (R8): points to journeys, competencies and certifications of the kit. */
  oQueFazer: text.optional(),
  relacionados: wikilinks.optional(),
  leituras: z.array(leituraDeEvidencia).min(1),
  verificado_em: dataIso,
});

/** Mark of one task of the role, by the id of the step in the flows (R5): no second list of tasks. */
const marcaPorTarefa = z.strictObject({
  subtarefa: id,
  efeito_da_ia: z.enum(EFEITOS_DA_IA),
  momento: z.array(z.enum(MOMENTOS_DE_CARREIRA)).min(1).optional(),
  leituras: z.array(leituraDeEvidencia).min(1),
  verificado_em: dataIso,
});

/** How AI changes the work of one role, in four perspectives (spec ia-e-carreira-por-papel). Abstract: no tool, company or version. */
export const IaNoPapel = z.strictObject({
  ...baseShape,
  tipo: z.literal('ia_no_papel'),
  /** Id of the role in the guide (`papeis.yaml`). */
  papel: id,
  verificado_em: dataIso,
  tarefas: z.array(marcaPorTarefa).optional(),
  muda_o_trabalho: z.array(afirmacaoSobreIA).min(1),
  ganha_relevancia: z.array(afirmacaoSobreIA).min(1),
  riscos: z.array(afirmacaoSobreIA).min(1),
  caminhos: z.array(afirmacaoSobreIA).min(1),
});
export const IA_NO_PAPEL_TRANSLATABLE = [...BASE_TRANSLATABLE, 'tarefas', 'muda_o_trabalho', 'ganha_relevancia', 'riscos', 'caminhos'] as const;
