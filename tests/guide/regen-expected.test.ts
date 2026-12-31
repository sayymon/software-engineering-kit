// SPDX-License-Identifier: MIT
// Regenerates tests/guide/expected/*.json from the current guide. Runs only through `npm run guide:expected` (GUIDE_EXPECTED=1);
// the files are written with sorted keys and 1-space indent so the diff shows only what changed in the guide.
import { it } from 'vitest';
import { writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { guideDir, loadGuideDoc, lacunasDeDados, rastrearDados, usosEmCondicoes } from '@lib/flows/guide';
import { gerarTodos } from '@lib/flows/mermaid';
import { collectionHashes } from './cases/parity';
import { entries as eAv } from './cases/avisos';
import { entries as eDa } from './cases/dados';
import { entries as ePe } from './cases/perguntas';
import { entries as eRa } from './cases/raci';
import { entries as eRe } from './cases/refs';
import { entries as eSt } from './cases/structure';
import { entries as eTa } from './cases/taxonomia';
import { plantedCases } from './cases/rules';
import { rastreioDocs } from './cases/rastreio';
import { expectedDir, realDoc, root, tsRows } from './support/expected';
const sortKeys = (v: any): any =>
  Array.isArray(v)
    ? v.map(sortKeys)
    : v && typeof v === 'object'
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((k) => [k, sortKeys(v[k])]),
        )
      : v;
const w = (n: string, v: unknown) => writeFileSync(join(expectedDir, n), JSON.stringify(sortKeys(v), null, 1) + '\n');
const r = (n: string) => JSON.parse(readFileSync(join(expectedDir, n), 'utf8'));
it.runIf(process.env.GUIDE_EXPECTED === '1')('regenerates the expected outputs of the guide', () => {
  const dir = guideDir(`${root}content`);
  const parity = r('parity.json');
  parity.doc_hashes = collectionHashes(JSON.parse(JSON.stringify(loadGuideDoc(dir))));
  for (const [k, sub] of [
    ['padrao', false],
    ['subtarefas', true],
  ] as const) {
    const m = gerarTodos(loadGuideDoc(dir), true, sub);
    parity.mermaid[k] = Object.fromEntries([...m.entries()].map(([n, v]) => [n, v.texto]));
  }
  w('parity.json', parity);
  for (const [f, es] of [
    ['defects-avisos.json', eAv],
    ['defects-dados.json', eDa],
    ['defects-perguntas.json', ePe],
    ['defects-raci.json', eRa],
    ['defects-refs.json', eRe],
    ['defects-structure.json', eSt],
    ['defects-taxonomia.json', eTa],
  ] as const) {
    const o = r(f);
    for (const e of es as any[]) {
      const d = realDoc();
      e.plant(d);
      o[e.name] = tsRows(d, e.flags);
    }
    w(f, o);
  }
  const pl = r('rules-planted.json');
  for (const [n, plant] of plantedCases) {
    const d = realDoc();
    plant(d);
    pl[n] = tsRows(d);
  }
  w('rules-planted.json', pl);
  const ra = r('rastreio.json');
  for (const [n, doc] of rastreioDocs()) {
    const rastro = rastrearDados(doc),
      usos = usosEmCondicoes(doc),
      lac = lacunasDeDados(doc);
    ra[n] = {
      ...ra[n],
      rastrear: rastro,
      rastrear_ordem: Object.keys(rastro),
      usos,
      usos_ordem: Object.keys(usos),
      lacunas: lac,
      lacunas_ordem: Object.keys(lac),
    };
  }
  w('rastreio.json', ra);
});
