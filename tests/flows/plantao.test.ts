// SPDX-License-Identifier: MIT
// On-call list of the incident (spec lacunas-por-papel, area of SRE, R1).
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { gerarGrafo } from '@lib/flows/graph';
import { type GuideDoc, loadGuideDoc } from '@lib/flows/guide';
import { type FaseDeclarada, MAXIMO_DE_ITENS, fasesDoPlantao, plantaoDeclarado, problemasDoPlantao } from '@lib/flows/plantao';

const doc = loadGuideDoc(fileURLToPath(new URL('../../content/guide', import.meta.url))) as GuideDoc & { demandas: Array<{ id: string }> };
const grafo = gerarGrafo(doc as Parameters<typeof gerarGrafo>[0], 'incidente');
const demanda = doc.demandas.find((d) => d.id === 'incidente')!;
const declarado = plantaoDeclarado(demanda);
const com = (modo_plantao: FaseDeclarada[]) => problemasDoPlantao(grafo, { ...demanda, modo_plantao });

describe('modo plantão do incidente', () => {
  it('cobre todas as fases sem passar do limite e com o caminho mínimo dentro', () => {
    expect(problemasDoPlantao(grafo, demanda)).toEqual([]);
    expect(declarado.flatMap((f) => [...(f.itens ?? []), ...(f.um_de ?? [])]).length).toBeLessThanOrEqual(MAXIMO_DE_ITENS);
  });

  it('acusa passo do caminho mínimo que ficou de fora', () => {
    expect(com(declarado.map((f) => (f.fase === 'inc_orq_c1' ? { ...f, itens: ['inc_tri_g1'] } : f))).join()).toContain('inc_tri_t1');
  });

  it('acusa id que não existe, item de outra raia e fase ausente', () => {
    expect(com([{ fase: 'inc_orq_c1', itens: ['nao_existe', 'inc_cls_t1'] }]).join('\n')).toMatch(
      /nao_existe does not exist[\s\S]*inc_cls_t1 is not in the lane[\s\S]*phases missing: .*inc_orq_c2/,
    );
  });

  it('acusa lista com mais de 35 itens', () => {
    const longa = grafo.nos.filter((n) => n.raia === 'inc_tri' || n.raia === 'inc_mit' || n.raia === 'inc_pos' || n.raia === 'inc_cmd').map((n) => n.id);
    expect(com([{ fase: 'inc_orq_c1', itens: longa }]).join()).toContain(`the limit is ${MAXIMO_DE_ITENS}`);
  });

  it('a decisão mostra para onde cada resposta leva', () => {
    const triagem = fasesDoPlantao(grafo, declarado)[0]!;
    const saidas = (id: string) =>
      fasesDoPlantao(grafo, declarado)
        .flatMap((f) => f.itens)
        .find((i) => i.no.id === id)!.saidas;
    expect(triagem.itens.find((i) => i.no.id === 'inc_tri_g1')!.saidas.some((s) => s.leva === 'Registrar o alarme falso e ajustar o alerta')).toBe(true);
    // The answer already says the step.
    expect(saidas('inc_enc_g1').find((s) => s.resposta.startsWith('sim'))!.leva).toBeUndefined();
  });

  it('demanda sem a lista não tem problema nem fase', () => {
    expect(problemasDoPlantao(grafo, { id: 'x' })).toEqual([]);
  });
});
