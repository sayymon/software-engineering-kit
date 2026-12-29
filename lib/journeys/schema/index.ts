// SPDX-License-Identifier: MIT
// Entity types owned by the journeys context.
import type { Registro } from '../../common/schema';
import {
  CARGO_TRANSLATABLE,
  CERTIFICACAO_TRANSLATABLE,
  COMPETENCIA_TRANSLATABLE,
  Cargo,
  Certificacao,
  Competencia,
  ETAPA_DE_SELECAO_TRANSLATABLE,
  EtapaDeSelecao,
  FORMACAO_TRANSLATABLE,
  Formacao,
  IA_NO_PAPEL_TRANSLATABLE,
  IaNoPapel,
  JORNADA_TRANSLATABLE,
  Jornada,
} from './jornadas';

export * from './jornadas';

export const TIPOS_JOURNEYS = {
  certificacao: { schema: Certificacao, translatable: CERTIFICACAO_TRANSLATABLE },
  formacao: { schema: Formacao, translatable: FORMACAO_TRANSLATABLE },
  jornada: { schema: Jornada, translatable: JORNADA_TRANSLATABLE },
  competencia: { schema: Competencia, translatable: COMPETENCIA_TRANSLATABLE },
  cargo: { schema: Cargo, translatable: CARGO_TRANSLATABLE },
  ia_no_papel: { schema: IaNoPapel, translatable: IA_NO_PAPEL_TRANSLATABLE },
  etapa_de_selecao: { schema: EtapaDeSelecao, translatable: ETAPA_DE_SELECAO_TRANSLATABLE },
} as const satisfies Registro;
