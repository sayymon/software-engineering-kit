// SPDX-License-Identifier: MIT
// Public API of the flows context (ADR 0008): its entity types, the guide derivador and the guide validation.
export {
  checkDoc,
  validateAgainstSchema,
  validateGuide,
} from './guide/validate';
export type {
  Doc,
  FlowIssue,
  Nivel,
  OpcoesValidacao,
  Problema,
} from './guide/validate';

export * from './schema';
export { citacoesDoGuia, type CitacaoDoGuia } from './citacoes';
export { derivadorDoGuia } from './derivador';
export { visoesDoGuia } from './mermaid';
export { NIVEIS_DE_DEMANDA, hierarquiaDoGuia, nivelDaDemanda, type Hierarquia, type NivelDeDemanda } from './hierarquia';
