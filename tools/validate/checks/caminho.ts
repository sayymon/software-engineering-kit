// SPDX-License-Identifier: MIT
// `caminho`: the outcome each demand declares exists, is an end of the orchestrating lane and can be reached from the start
// (spec experiencia-por-papel, Requirement 4).
import { caminhoMinimo, declaradoNaDemanda } from '@lib/flows/caminho';
import { gerarGrafo } from '@lib/flows/graph';
import { guideDir, hasGuide, loadGuideDoc, type GuideDoc } from '@lib/flows/guide';
import { fail, na, ok, type Check } from '../types';

export function problemasDoCaminho(doc: GuideDoc): { problemas: string[]; declaradas: number } {
  const problemas: string[] = [];
  let declaradas = 0;
  for (const d of (doc as unknown as { demandas?: Array<{ id: string; desfecho_principal?: string; caminho_passa_por?: string[]; caminho_evita?: string[] }> })
    .demandas ?? []) {
    const declarado = declaradoNaDemanda(d);
    if (!declarado) {
      if (d.caminho_passa_por || d.caminho_evita) problemas.push(`demand ${d.id}: caminho_passa_por or caminho_evita without desfecho_principal`);
      continue;
    }
    declaradas++;
    const grafo = gerarGrafo(doc as Parameters<typeof gerarGrafo>[0], d.id);
    const fim = grafo.nos.find((n) => n.id === declarado.desfecho);
    const orquestradora = grafo.raias.find((r) => r.orquestradora)?.id;
    const faltam = [...declarado.passaPor, ...declarado.evita].filter((id) => !grafo.nos.some((n) => n.id === id));
    if (!fim) problemas.push(`demand ${d.id}: desfecho_principal ${declarado.desfecho} does not exist`);
    else if (fim.tipo !== 'fim' || fim.raia !== orquestradora)
      problemas.push(`demand ${d.id}: desfecho_principal ${fim.id} is not an end of the orchestrating lane`);
    else if (faltam.length) problemas.push(`demand ${d.id}: caminho_passa_por or caminho_evita points to missing nodes: ${faltam.join(', ')}`);
    else if (!caminhoMinimo(grafo, declarado.desfecho, declarado.passaPor, declarado.evita))
      problemas.push(
        `demand ${d.id}: no path without repeated steps from the start to ${fim.id}${declarado.passaPor.length ? ` through ${declarado.passaPor.join(', ')}` : ''}`,
      );
  }
  return { problemas, declaradas };
}

export const caminho: Check = {
  name: 'caminho',
  description: 'the main outcome each demand declares is an end of the orchestrating lane and the minimum path reaches it',
  run(ctx) {
    if (!hasGuide(guideDir(ctx.contentRoot))) return na('no guide yet');
    const { problemas, declaradas } = problemasDoCaminho(loadGuideDoc(guideDir(ctx.contentRoot)));
    return problemas.length ? fail(problemas) : ok(`${declaradas} demands with a minimum path`);
  },
};
