// SPDX-License-Identifier: MIT
// An item only leaves `rascunho` when it passes every automatic rule and a review batch records it (spec sessao-editorial).
import { arquivosDeLotes, revisoesPorItem } from '@lib/common/content/editorial';
import { LoteEditorial } from '@lib/common/schema/editorial';
import { medirEditorial } from '../../relatorio-editorial/medir';
import { fail, ok, type Check, type Context } from '../types';

export const publicacao: Check = {
  name: 'publicacao',
  description: 'an item outside `rascunho` passes the publishing rules (docs/operacao/criterio-de-publicacao.md) and is in a review batch',
  run(ctx: Context) {
    const problemas: string[] = [];
    const lotes: LoteEditorial[] = [];
    for (const { arquivo, conteudo } of arquivosDeLotes(ctx.contentRoot)) {
      const lido = LoteEditorial.safeParse(conteudo);
      if (!lido.success) problemas.push(...lido.error.issues.map((i) => `${arquivo} ${i.path.join('.')}: ${i.message}`));
      else if (lotes.some((l) => l.lote === lido.data.lote)) problemas.push(`${arquivo}: o lote ${lido.data.lote} já existe`);
      else lotes.push(lido.data);
    }
    const papeis = new Set(ctx.source().entities.flatMap((e) => (e.tipo === 'papel' ? [e.id.replace(/_papel$/, '')] : [])));
    for (const l of lotes) if (!papeis.has(l.papel)) problemas.push(`lote ${l.lote}: o papel "${l.papel}" não existe`);

    const revisoes = revisoesPorItem(lotes);
    const declarados = ctx.source().entities.some((e) => e.data.status === 'revisado' || e.data.status === 'publicado');
    if (!revisoes.size && !declarados) return problemas.length ? fail(problemas) : ok('nenhum item fora de rascunho');

    const itens = medirEditorial(ctx);
    const conhecidos = new Set(itens.map((i) => i.id));
    for (const id of revisoes.keys()) if (!conhecidos.has(id)) problemas.push(`lote: "${id}" não existe ou não tem estado editorial`);
    for (const i of itens) {
      const revisao = revisoes.get(i.id);
      if (revisao && revisao.estado !== i.status) problemas.push(`${i.id}: a nota diz "${i.status}", e o lote ${revisao.lote} diz "${revisao.estado}"`);
      if (i.status === 'rascunho') continue;
      if (!revisao) problemas.push(`${i.id}: está "${i.status}" sem aparecer em nenhum lote`);
      const aceitos = new Set((revisao?.excecoes_regra_5 ?? []).map((x) => `cita ${x.nome}`));
      for (const f of i.falhas) if (!(f.regra === 5 && aceitos.has(f.detalhe))) problemas.push(`${i.id}: regra ${f.regra}, ${f.detalhe}`);
    }
    const fora = itens.filter((i) => i.status !== 'rascunho').length;
    return problemas.length ? fail(problemas, 'npm run relatorio:editorial') : ok(`${fora} de ${itens.length} itens fora de rascunho`);
  },
};
