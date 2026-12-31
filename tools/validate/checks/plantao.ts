// SPDX-License-Identifier: MIT
import { gerarGrafo } from '@lib/flows/graph';
import { type GuideDoc, guideDir, hasGuide, loadGuideDoc } from '@lib/flows/guide';
import { plantaoDeclarado, problemasDoPlantao } from '@lib/flows/plantao';
import { fail, na, ok, type Check } from '../types';

export function plantaoDoGuia(doc: GuideDoc): { problemas: string[]; declaradas: number } {
  const demandas = ((doc as unknown as { demandas?: Array<Parameters<typeof problemasDoPlantao>[1]> }).demandas ?? []).filter(
    (d) => plantaoDeclarado(d).length,
  );
  return {
    problemas: demandas.flatMap((d) => problemasDoPlantao(gerarGrafo(doc as Parameters<typeof gerarGrafo>[0], d.id), d).map((p) => `demand ${d.id}: ${p}`)),
    declaradas: demandas.length,
  };
}

/** Spec lacunas-por-papel, area of SRE, R1. */
export const plantao: Check = {
  name: 'plantao',
  description: 'the on-call list points to existing steps, one phase per call, at most 35 items, with the whole minimum path in it',
  run(ctx) {
    if (!hasGuide(guideDir(ctx.contentRoot))) return na('no guide yet');
    const { problemas, declaradas } = plantaoDoGuia(loadGuideDoc(guideDir(ctx.contentRoot)));
    if (problemas.length) return fail(problemas);
    return declaradas ? ok(`${declaradas} demand(s) with an on-call list`) : na('no on-call list');
  },
};
