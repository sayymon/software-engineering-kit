// SPDX-License-Identifier: MIT
// On-call page of a demand (spec lacunas-por-papel, area of SRE, R1): one column, plain HTML, works without JavaScript and on paper.
import { gerarGrafo } from '@lib/flows/graph';
import { type FaseDoPlantao, fasesDoPlantao, plantaoDeclarado } from '@lib/flows/plantao';
import type { NoDoGrafo } from '@lib/flows/schema/grafo';
import type { Page } from '@lib/kit';
import { type Html, html } from '../../common/render/html';
import { matrizDaNota } from '../../common/render/entity';
import type { Ctx } from '../../common/render/util';

const MATRIZ = 'tec_matriz_severidade';

export const temPlantao = (p: Page): boolean => plantaoDeclarado(p.entity.data as Parameters<typeof plantaoDeclarado>[0]).length > 0;
export const rotaDoPlantao = (p: Page): string => `${p.route}/plantao`;

export function fasesDaDemanda(ctx: Ctx, p: Page): FaseDoPlantao[] {
  const grafo = gerarGrafo(ctx.doc() as Parameters<typeof gerarGrafo>[0], p.id);
  return fasesDoPlantao(grafo, plantaoDeclarado(p.entity.data as Parameters<typeof plantaoDeclarado>[0]));
}

/** The same list as Markdown, to paste in the channel of the incident. */
export function textoDoPlantao(ctx: Ctx, fases: FaseDoPlantao[]): string {
  return fases
    .map((f) =>
      [
        `## ${f.no.rotulo}`,
        ...f.umDe.map((n) => `- [ ] (${ctx.t('plantao.umDe')}) ${n.rotulo}`),
        ...f.itens.flatMap(({ no, saidas }) => [`- [ ] ${no.rotulo}`, ...saidas.map((s) => `  - ${s.resposta}${s.leva ? `: ${s.leva}` : ''}`)]),
      ].join('\n'),
    )
    .join('\n\n');
}

export function renderPlantao(ctx: Ctx, p: Page): Html {
  const { t } = ctx;
  const fases = fasesDaDemanda(ctx, p);
  const doGuia = ctx.locale === 'pt-BR' ? null : html` lang="pt-BR"`;
  const playbooks = new Map(((p.entity.data.playbooks as Array<{ id: string; evitar?: string[] }> | undefined) ?? []).map((x) => [x.id, x]));
  const evite = (no: NoDoGrafo): string | undefined => playbooks.get(`pb_${no.id}`)?.evitar?.[0];
  const passo = (no: NoDoGrafo): Html =>
    html`<a href="${ctx.href(p.route)}?no=${no.id}" aria-label="${t('plantao.detalhe')}: ${no.rotulo}">${t('plantao.detalhe')}</a>`;
  const caixa = (no: NoDoGrafo, dentro: Html | null = null): Html =>
    html`<li><label><input type="checkbox"> <span${doGuia}>${no.rotulo}</span></label> ${passo(no)}${dentro}</li>`;
  const matriz = ctx.index.byId.get(MATRIZ);
  const tabela = matriz && matrizDaNota(matriz.entity.data);
  return html`<article class="plantao"><header class="entity-head"><p class="eyebrow"><a href="${ctx.href(p.route)}">${p.nome}</a></p><h1>${t('plantao.titulo')}</h1><p class="lede">${t('plantao.lede')}</p></header>
${tabela && html`<section><h2><a href="${ctx.href(matriz.route)}">${matriz.nome}</a></h2><div${doGuia}>${tabela}</div></section>`}
${fases.map((f) => {
  // The calls of the orchestrating lane rarely say what to avoid: the first step of the phase that does speaks for it.
  const nao = [f.no, ...f.itens.map((i) => i.no), ...f.umDe].map(evite).find(Boolean);
  return html`<section data-fase="${f.no.id}"><h2${doGuia}>${f.no.rotulo}</h2>${
    f.umDe.length > 0 && html`<p class="muted">${t('plantao.umDe.dica')}</p><ul class="plantao-lista">${f.umDe.map((n) => caixa(n))}</ul>`
  }${
    f.itens.length > 0 &&
    html`<ol class="plantao-lista">${f.itens.map(({ no, saidas }) =>
      caixa(no, saidas.length ? html`<ul${doGuia}>${saidas.map((s) => html`<li>${s.resposta}${s.leva ? html`: ${s.leva}` : null}</li>`)}</ul>` : null),
    )}</ol>`
  }${nao && html`<p><strong>${t('plantao.nao')}:</strong> <span${doGuia}>${nao}</span></p>`}</section>`;
})}
<details class="plantao-texto"><summary>${t('plantao.texto')}</summary><pre tabindex="0"${doGuia}><code>${textoDoPlantao(ctx, fases)}</code></pre></details></article>`;
}
