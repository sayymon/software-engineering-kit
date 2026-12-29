// SPDX-License-Identifier: MIT
// Menu "What fits your context" of a demand (specs passos-por-contexto and variantes-e-fluxos-3d): every step a context can skip, with the reason, the
// risk, what to do instead and the source. The client marks the ones that apply to the answers.
import { gerarGrafo } from '@lib/flows/graph';
import { type Condicao, PERGUNTAS_DE_CONTEXTO, type Termo } from '@lib/flows/contexto';
import { type Html, html, juntar } from '../../common/render/html';
import { type Ctx, anchor } from '../../common/render/util';
import { camposDosEixos, dadosDasVariantes, eixosDaDemanda, regrasDasVariantes } from './variantes';

type Regra = { quando: Condicao; motivo: string; risco: string; recomendacao: string; fontes: string[] };
type No = { id: string; rotulo?: string; dispensavel_quando?: Regra[] };
type Variavel = { id: string; nome: string; valores?: string[] };

const termos = (r: Regra): Termo[] => r.quando.todos ?? r.quando.algum ?? [];

export function secaoDeContexto(ctx: Ctx, demandaId: string): Html {
  const doc = ctx.doc() as unknown as { decisoes: No[]; variaveis: Variavel[] };
  const porId = new Map(doc.decisoes.map((d) => [d.id, d]));
  const regras = gerarGrafo(ctx.doc() as Parameters<typeof gerarGrafo>[0], demandaId).nos.flatMap((n) =>
    (porId.get(n.id)?.dispensavel_quando ?? []).map((regra) => ({ id: n.id, rotulo: n.rotulo, regra })),
  );
  const eixos = eixosDaDemanda(ctx, demandaId);
  if (!regras.length && !eixos.length) return html``;
  const usadas = new Set(regras.flatMap(({ regra }) => termos(regra).map((t) => t.var)));
  const variaveis = PERGUNTAS_DE_CONTEXTO.filter((id) => usadas.has(id)).flatMap((id) => doc.variaveis.filter((v) => v.id === id));
  const guia = ctx.locale === 'pt-BR' ? html`` : html` lang="pt-BR"`;
  const valor = (v: unknown): string => ctx.t(`flow.contexto.v.${String(v)}`);
  const nome = (id: string): string => ctx.t(`flow.contexto.var.${id}`);
  const condicao = (r: Regra): string =>
    termos(r)
      .map((t) => {
        const valores = (t.em ?? [t.igual ?? t.diferente]).map(valor).join(` ${ctx.t('flow.contexto.ou')} `);
        return `${nome(t.var)}: ${t.diferente !== undefined ? `${ctx.t('flow.contexto.exceto')} ` : ''}${valores}`;
      })
      .join('; ');
  const campos = variaveis.map(
    (v) =>
      html`<label>${nome(v.id)} <select name="${v.id}" autocomplete="off"><option value="">${ctx.t('flow.contexto.escolha')}</option>${(v.valores ?? []).map(
        (x) => html`<option value="${x}">${valor(x)}</option>`,
      )}</select></label>`,
  );
  const selo = (estado: string): Html => html`<span class="contexto__selo" data-selo-contexto="${estado}" hidden>${ctx.t(`flow.contexto.${estado}`)}</span>`;
  const itens = regras.map(({ id, rotulo, regra }) => {
    const fontes = regra.fontes.flatMap((f) => {
      const p = ctx.index.byId.get(f);
      return p ? [anchor(ctx, p, p.nome)] : [];
    });
    return html`<li data-contexto-no="${id}" data-quando="${JSON.stringify(regra.quando)}"><details><summary><h4><span${guia}>${rotulo}</span> ${['dispensado', 'faca', 'depende'].map(selo)}</h4></summary><p class="muted">${ctx.t(
      'flow.contexto.quando',
    )} ${condicao(regra)}</p><dl><dt>${ctx.t('flow.modal.dispensa.motivo')}</dt><dd${guia}>${regra.motivo}</dd><dt>${ctx.t('flow.modal.dispensa.risco')}</dt><dd${guia}>${regra.risco}</dd><dt>${ctx.t(
      'flow.modal.dispensa.recomendacao',
    )}</dt><dd${guia}>${regra.recomendacao}</dd><dt>${ctx.t('flow.modal.dispensa.fontes')}</dt><dd>${juntar(fontes, ', ')}</dd></dl><button type="button" data-contexto-ver="${id}" hidden>${ctx.t(
      'flow.contexto.ver',
    )}</button></details></li>`;
  });
  // The variants come first: they change the flow, and the context then says what is left to skip.
  const variantes = eixos.length
    ? html`${dadosDasVariantes(ctx, demandaId, eixos)}${camposDosEixos(ctx, eixos)}<div data-variantes-etapa hidden></div><p role="status" class="contexto__aviso" data-variantes-contradicao hidden></p><section data-mudancas hidden></section>`
    : html``;
  const resumo = html`<p role="status" data-contexto-resumo></p>`;
  const doContexto = html`${eixos.length > 0 && html`<h3 data-contexto-titulo hidden>${ctx.t('flow.variantes.contexto')}</h3>${resumo}`}<form data-contexto-form hidden>${campos}</form><div data-contexto-aplicaveis hidden><h3>${ctx.t(
    'flow.contexto.aplicaveis',
  )}</h3><ul></ul></div><details data-contexto-todas open><summary>${ctx.t('flow.contexto.todas')}</summary><p class="muted">${ctx.t(
    'flow.contexto.intro',
  )}</p><ul>${itens}</ul></details>`;
  return html`<aside class="block contexto" id="flow-menu" data-contexto data-texto-dispensado="${ctx.t('flow.contexto.dispensado')}"><div class="contexto__topo"><h2>${ctx.t(
    eixos.length ? 'flow.variantes.titulo' : 's.contexto',
  )}</h2><button type="button" data-menu-fechar hidden>${ctx.t('flow.menu.fechar')}</button></div><p role="status" class="contexto__aviso" data-contexto-aviso hidden></p><ul class="contexto__escolhas" data-contexto-escolhas aria-label="${ctx.t(
    'flow.contexto.escolhas',
  )}" hidden></ul><div class="contexto__resumo">${eixos.length ? html`<p role="status" data-variantes-resumo></p>` : resumo}<button type="button" data-contexto-limpar hidden>${ctx.t(
    'flow.contexto.limpar',
  )}</button></div>${variantes}${regras.length > 0 && doContexto}${eixos.length > 0 && regrasDasVariantes(ctx, demandaId, eixos)}</aside>`;
}
