// SPDX-License-Identifier: MIT
// Entity types owned by the catalog context: tools, AI, fundamentals, stacks, practical guides, licenses and hubs.
import type { Registro } from '../../common/schema';
import { CONCEITUAL_ONLY_TRANSLATABLE } from '../../common/schema/conceitual';
import { Abordagem } from './abordagem';
import {
  ANTIPADRAO_TRANSLATABLE,
  Antipadrao,
  ALGORITMO_TRANSLATABLE,
  Algoritmo,
  ESTRUTURA_TRANSLATABLE,
  EstruturaDeDados,
  PADRAO_TRANSLATABLE,
  Padrao,
} from './fundamentals';
import { GUIA_PRATICO_TRANSLATABLE, GuiaPratico } from './guides';
import { HUB_TRANSLATABLE, Hub } from './hub';
import { LICENCA_TRANSLATABLE, Licenca } from './licenca';
import { SKILL_TRANSLATABLE, Skill } from './skills';
import { STACK_TRANSLATABLE, Stack } from './stacks';
import {
  BENCHMARK_TRANSLATABLE,
  Benchmark,
  CASO_DE_USO_TRANSLATABLE,
  CATEGORIA_TRANSLATABLE,
  CasoDeUso,
  Categoria,
  EMPRESA_TRANSLATABLE,
  Empresa,
  FERRAMENTA_TRANSLATABLE,
  FUNCIONALIDADE_TRANSLATABLE,
  Ferramenta,
  Funcionalidade,
  MODELO_TRANSLATABLE,
  Modelo,
} from './tools';

export * from './abordagem';
export * from './destaques';
export * from './fundamentals';
export * from './guides';
export * from './hub';
export * from './licenca';
export * from './planos';
export * from './skills';
export * from './stacks';
export * from './tabela';
export * from './tools';

export const TIPOS_CATALOG = {
  ferramenta: { schema: Ferramenta, translatable: FERRAMENTA_TRANSLATABLE },
  categoria: { schema: Categoria, translatable: CATEGORIA_TRANSLATABLE },
  'caso-de-uso': { schema: CasoDeUso, translatable: CASO_DE_USO_TRANSLATABLE },
  empresa: { schema: Empresa, translatable: EMPRESA_TRANSLATABLE },
  modelo: { schema: Modelo, translatable: MODELO_TRANSLATABLE },
  benchmark: { schema: Benchmark, translatable: BENCHMARK_TRANSLATABLE },
  funcionalidade: { schema: Funcionalidade, translatable: FUNCIONALIDADE_TRANSLATABLE },
  padrao: { schema: Padrao, translatable: PADRAO_TRANSLATABLE },
  antipadrao: { schema: Antipadrao, translatable: ANTIPADRAO_TRANSLATABLE },
  algoritmo: { schema: Algoritmo, translatable: ALGORITMO_TRANSLATABLE },
  'estrutura-de-dados': { schema: EstruturaDeDados, translatable: ESTRUTURA_TRANSLATABLE },
  stack: { schema: Stack, translatable: STACK_TRANSLATABLE },
  'guia-pratico': { schema: GuiaPratico, translatable: GUIA_PRATICO_TRANSLATABLE },
  licenca: { schema: Licenca, translatable: LICENCA_TRANSLATABLE },
  hub: { schema: Hub, translatable: HUB_TRANSLATABLE },
  abordagem: { schema: Abordagem, translatable: CONCEITUAL_ONLY_TRANSLATABLE },
  skill: { schema: Skill, translatable: SKILL_TRANSLATABLE },
} as const satisfies Registro;
