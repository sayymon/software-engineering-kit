// SPDX-License-Identifier: MIT
import type { Check } from '../types';
import { atributos } from './atributos';
import { coerencia } from './coerencia';
import { deps } from './deps';
import { destaques } from './destaques';
import { duplicates } from './duplicates';
import { elos } from './elos';
import { estilo } from './estilo';
import { caminho } from './caminho';
import { flows } from './flows';
import { glossario } from './glossario';
import { fontes } from './fontes';
import { iaNoPapel } from './ia-no-papel';
import { ids } from './ids';
import { idsLock } from './ids-lock';
import { licenses } from './licenses';
import { links } from './links';
import { medicoes } from './medicoes';
import { nivel } from './nivel';
import { plantao } from './plantao';
import { plugin } from './plugin';
import { precos } from './precos';
import { publicacao } from './publicacao';
import { salas } from './salas';
import { schema } from './schema';
import { skills } from './skills';
import { specs } from './specs';
import { temas } from './temas';
import { terms } from './terms';
import { tipos } from './tipos';

/** Registered checks, in execution order. Add a module here to register a new check. */
export const CHECKS: Check[] = [
  schema,
  links,
  ids,
  idsLock,
  flows,
  caminho,
  plantao,
  elos,
  iaNoPapel,
  skills,
  atributos,
  duplicates,
  coerencia,
  terms,
  licenses,
  estilo,
  publicacao,
  glossario,
  fontes,
  nivel,
  precos,
  medicoes,
  destaques,
  salas,
  temas,
  specs,
  plugin,
  tipos,
  deps,
];
