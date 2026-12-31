// SPDX-License-Identifier: MIT
import type { SalaId } from '@lib/experience/datacenter/salas';
import { aprendizagem } from './aprendizagem';
import { armazenamento } from './armazenamento';
import { bancada } from './bancada';
import { biblioteca } from './biblioteca';
import { cofre } from './cofre';
import { coworking } from './coworking';
import { estudio } from './estudio';
import { ia } from './ia';
import { nuvem } from './nuvem';
import { redes } from './redes';
import { servidores } from './servidores';
import type { Tema } from './tema';

export const TEMAS: Readonly<Record<SalaId, Tema>> = {
  aprendizagem,
  armazenamento,
  bancada,
  biblioteca,
  cofre,
  coworking,
  estudio,
  ia,
  nuvem,
  redes,
  servidores,
};
export type { Tema } from './tema';
