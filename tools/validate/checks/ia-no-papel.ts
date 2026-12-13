// SPDX-License-Identifier: MIT
import { guideDir, hasGuide, loadGuideDoc } from '@lib/flows/guide';
import { type NotaIaNoPapel, problemasDeReferencia, vencidas } from '@lib/journeys/ia-no-papel';
import { fail, na, ok, type Check } from '../types';

/** Spec ia-e-carreira-por-papel: role and step references fail; claims older than 6 months are warnings (R9). */
export const iaNoPapel: Check = {
  name: 'ia-no-papel',
  description: 'notes "AI at work of a role": the role and the marked steps exist in the guide; verification older than 6 months is reported',
  run(ctx) {
    const notas = ctx.source().entities.filter((e) => e.tipo === 'ia_no_papel');
    if (notas.length === 0) return na('no ia_no_papel note yet');
    if (!hasGuide(guideDir(ctx.contentRoot))) return na('no guide yet');
    const doc = loadGuideDoc(guideDir(ctx.contentRoot));
    const papeis = new Set<string>((doc.papeis ?? []).map((p: { id: string }) => p.id));
    const subtarefas = new Map<string, Set<string>>();
    for (const no of doc.decisoes ?? [])
      for (const s of no.subtarefas ?? []) subtarefas.set(s.id, new Set<string>([s.papel, ...(s.apoio ?? [])].filter(Boolean)));
    const dados = notas.map((e) => ({ id: e.id, ...e.data }) as unknown as NotaIaNoPapel);
    const problemas = problemasDeReferencia(dados, papeis, subtarefas);
    if (problemas.length) return fail(problemas);
    const velhas = vencidas(dados, new Date());
    return ok(velhas.length ? `${notas.length} note(s); warning: ${velhas.length} claim(s) past 6 months (${velhas[0]})` : `${notas.length} note(s)`);
  },
};
