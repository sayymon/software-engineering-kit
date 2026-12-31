// SPDX-License-Identifier: MIT
import { arquivosDeMedicoes, lerMedicao } from '@lib/catalog/medicoes';
import { medicaoVencida } from '@lib/catalog/modelos';
import { MedicoesDoModelo, PROVEDOR_VARIOS } from '@lib/catalog/schema/medicoes';
import { fail, na, ok, type Check } from '../types';

/** Spec lacunas-por-papel, area of AI, IA2: measured latency by model, with source, method and date. */
export const medicoes: Check = {
  name: 'medicoes',
  description: 'content/data/medicoes: schema, file named after its model, known provider, date not in the future; older than 180 days only warns',
  run(ctx) {
    const arquivos = arquivosDeMedicoes(ctx.contentRoot);
    if (arquivos.length === 0) return na('no measurements yet');
    const tipoDe = new Map(ctx.source().entities.map((e) => [e.id, e.tipo as string]));
    const hoje = new Date();
    const problems: string[] = [];
    let vencidas = 0;
    for (const arquivo of arquivos) {
      const onde = `content/data/medicoes/${arquivo}`;
      const lido = MedicoesDoModelo.safeParse(lerMedicao(ctx.contentRoot, arquivo));
      if (!lido.success) {
        problems.push(...lido.error.issues.map((i) => `${onde} ${i.path.join('.')}: ${i.message}`));
        continue;
      }
      const { modelo, medicoes: lista } = lido.data;
      if (arquivo !== `${modelo}.yaml`) problems.push(`${onde}: rename to ${modelo}.yaml`);
      if (tipoDe.get(modelo) !== 'modelo') problems.push(`${onde}: ${modelo} is not a model note`);
      for (const m of lista) {
        if (m.provedor !== PROVEDOR_VARIOS && !['empresa', 'ferramenta'].includes(tipoDe.get(m.provedor) ?? ''))
          problems.push(`${onde}: provider ${m.provedor} is not a company or tool of the catalog`);
        if (Date.parse(m.data) > hoje.getTime()) problems.push(`${onde}: date in the future (${m.data})`);
        if (medicaoVencida(m.data, hoje)) vencidas++;
      }
    }
    if (problems.length) return fail(problems);
    return ok(`${arquivos.length} models with measured latency${vencidas ? `; aviso: ${vencidas} com mais de 180 dias` : ''}`);
  },
};
