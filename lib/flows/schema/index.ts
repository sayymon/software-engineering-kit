// SPDX-License-Identifier: MIT
// Entity types owned by the flows context: the demand and everything derived from the guide YAML.
import type { Registro } from '../../common/schema';
import { CONCEITUAL_ONLY_TRANSLATABLE } from '../../common/schema/conceitual';
import { Estrategia, Requisito, Tecnica } from './conceituais';
import { DEMANDA_TRANSLATABLE, Demanda } from './flows';
import {
  Artefato,
  CategoriaFerramentaGuia,
  Celula,
  Decisao,
  FonteGuia,
  FONTE_GUIA_TRANSLATABLE,
  GUIDE_TRANSLATABLE,
  No,
  PadraoGuia,
  Papel,
  Pergunta,
  Playbook,
  Raia,
  Rito,
  Subtarefa,
  Tarefa,
  TipoDeArtefato,
  Variavel,
} from './guide';

export * from './conceituais';
export * from './flows';
export * from './grafo';
export * from './guide';

export const TIPOS_FLOWS = {
  demanda: { schema: Demanda, translatable: DEMANDA_TRANSLATABLE },
  tecnica: { schema: Tecnica, translatable: CONCEITUAL_ONLY_TRANSLATABLE },
  estrategia: { schema: Estrategia, translatable: CONCEITUAL_ONLY_TRANSLATABLE },
  requisito: { schema: Requisito, translatable: CONCEITUAL_ONLY_TRANSLATABLE },
  // Derived from the guide YAML (lib/guide), never authored as files.
  raia: { schema: Raia, translatable: GUIDE_TRANSLATABLE },
  tarefa: { schema: Tarefa, translatable: GUIDE_TRANSLATABLE },
  decisao: { schema: Decisao, translatable: GUIDE_TRANSLATABLE },
  no: { schema: No, translatable: GUIDE_TRANSLATABLE },
  subtarefa: { schema: Subtarefa, translatable: GUIDE_TRANSLATABLE },
  playbook: { schema: Playbook, translatable: GUIDE_TRANSLATABLE },
  pergunta: { schema: Pergunta, translatable: GUIDE_TRANSLATABLE },
  celula: { schema: Celula, translatable: GUIDE_TRANSLATABLE },
  artefato: { schema: Artefato, translatable: GUIDE_TRANSLATABLE },
  variavel: { schema: Variavel, translatable: GUIDE_TRANSLATABLE },
  papel: { schema: Papel, translatable: GUIDE_TRANSLATABLE },
  rito: { schema: Rito, translatable: GUIDE_TRANSLATABLE },
  'categoria-ferramenta': { schema: CategoriaFerramentaGuia, translatable: GUIDE_TRANSLATABLE },
  'fonte-guia': { schema: FonteGuia, translatable: FONTE_GUIA_TRANSLATABLE },
  'padrao-guia': { schema: PadraoGuia, translatable: GUIDE_TRANSLATABLE },
  'tipo-de-artefato': { schema: TipoDeArtefato, translatable: GUIDE_TRANSLATABLE },
} as const satisfies Registro;
