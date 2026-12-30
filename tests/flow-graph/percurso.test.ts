// SPDX-License-Identifier: MIT
// Places of the 3D view (spec variantes-e-fluxos-3d, design-3d.md): every demand of the real guide, in the three kinds of view.
import { describe, expect, it } from 'vitest';
import { CARTAO, gerarGrafo, percurso, projetar, raiasQueChamam } from '@lib/flows/graph';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import type { Item } from '@lib/flows/mermaid';

const doc = loadGuideDoc(guideDir(`${process.cwd()}/content`)) as Item;
const DEMANDAS: string[] = doc.demandas.filter((d: Item) => d.biblioteca !== true).map((d: Item) => String(d.id));
const conjunto = (raias: string[], todasSubtarefas = false) => ({ raias: new Set(raias), subtarefas: new Set<string>(), todasSubtarefas });

describe.each(DEMANDAS)('%s', (id) => {
  const g = gerarGrafo(doc, id);
  const todas = g.raias.map((r) => r.id);
  it.each([
    ['geral', conjunto([])],
    ['com uma raia aberta', conjunto([todas[1] ?? todas[0]!])],
    ['completo', conjunto(todas)],
    ['completo com subtarefas', conjunto(todas, true)],
  ])('%s: draws the same ids as the 2D and no card covers another', (_nome, conj) => {
    const p = percurso(g, conj);
    const v = projetar(g, conj);
    expect(p.lugares.map((l) => l.id).sort()).toEqual(
      [...v.nos.map((n) => n.id), ...v.clusters.filter((c) => c.totais.nos).map((c) => `cluster:${c.raia}`)].sort(),
    );
    const colados = p.lugares.flatMap((a, i) =>
      p.lugares
        .slice(i + 1)
        .filter((b) => Math.abs(a.x - b.x) < CARTAO.largura && Math.abs(a.z - b.z) < CARTAO.altura)
        .map((b) => `${a.id} e ${b.id}`),
    );
    expect(colados).toEqual([]);
    for (const l of p.lugares) {
      const chao = p.plataformas.find((f) => f.raia === l.raia)!;
      expect(Math.abs(l.x - chao.x) + CARTAO.largura / 2).toBeLessThanOrEqual(chao.largura / 2 + 1e-9);
      expect(Math.abs(l.z - chao.z) + CARTAO.altura / 2).toBeLessThanOrEqual(chao.profundidade / 2 + 1e-9);
    }
  });
  it('one lane: its steps and who calls it, outside and on the left, always in the same place', () => {
    const raia = todas[1] ?? todas[0]!;
    const p = percurso(g, conjunto([]), raia);
    expect(p.lugares.map((l) => l.id).sort()).toEqual(
      g.nos
        .filter((n) => n.raia === raia)
        .map((n) => n.id)
        .concat(raiasQueChamam(g, raia).map((r) => `cluster:${r}`))
        .sort(),
    );
    const chao = p.plataformas.find((f) => f.raia === raia)!;
    for (const f of p.plataformas) if (f !== chao) expect(f.x + f.largura / 2).toBeLessThan(chao.x - chao.largura / 2);
    expect(percurso(g, conjunto([]), raia)).toEqual(p);
  });
  it('one lane: the same links as the 2D, with their text, also in the lane that only calls the others', () => {
    for (const raia of g.raias) {
      const ids = new Set(g.nos.filter((n) => n.raia === raia.id).map((n) => n.id));
      const plano = g.transicoes!.filter((a) => a.origem !== a.destino && ids.has(a.origem) && ids.has(a.destino));
      const par = (a: { origem: string; destino: string; rotulo: string }) => `${a.origem} ${a.destino} ${a.rotulo}`;
      expect(
        percurso(g, conjunto([]), raia.id)
          .ligacoes.filter((a) => a.rotulo !== 'chama')
          .map(par),
      ).toEqual(plano.map(par));
    }
  });
});
