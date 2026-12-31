// SPDX-License-Identifier: MIT
// AI models side by side (spec lacunas-por-papel, area of AI, IA1). The whole table is in the HTML; the script only filters
// rows, pins up to four models and computes the cost of a task.
import type { ModeloComparado } from '@lib/catalog/api';
import { modelosComparados } from '@lib/catalog/modelos';
import { PROVEDOR_VARIOS } from '@lib/catalog/schema/medicoes';
import { type Html, html } from '../../common/render/html';
import type { Ctx } from '../../common/render/util';

export const COMPARAR_SLUG = 'ai/models/compare';

export const comparados = (ctx: Ctx): ModeloComparado[] => modelosComparados(ctx.index, ctx.medicoes ?? new Map(), ctx.href, new Date());

type Resultado = ModeloComparado['resultados'][number];

export function renderComparacao(ctx: Ctx): Html {
  const { t } = ctx;
  const modelos = comparados(ctx);
  const n = (v: number, casas = 6): string => v.toLocaleString(ctx.locale === 'en' ? 'en-US' : 'pt-BR', { maximumFractionDigits: casas });
  const vazio = html`<span class="muted">${t('unverified')}</span>`;
  const ou = (v: number | string | null, f: (x: never) => Html | string): Html => (v === null || v === '' ? vazio : html`${f(v as never)}`);
  const rotulo = (grupo: string, v: string): string => (t.has(`cmp.${grupo}.${v}`) ? t(`cmp.${grupo}.${v}`) : v);
  const fonte = (url: string | null, data: string | null, quem?: string | null): Html =>
    html`<small class="muted">${url ? html`<a href="${url}" rel="noopener">${quem ?? t('cmp.fonte')}</a>` : (quem ?? t('cmp.fonte'))}${data ? `, ${data}` : null}</small>`;

  const resultado = (r: Resultado): Html =>
    html`<li data-casos="${r.casosDeUso.join(' ')}"><a href="${r.benchmark.url}">${r.benchmark.nome}</a>: <strong>${n(r.valor, 1)}</strong> ${r.unidade}${
      r.erroPadrao === null ? null : ` (± ${n(r.erroPadrao, 1)})`
    } ${fonte(r.fonte, r.medidoEm ?? r.data, r.quemMediu)}</li>`;
  const resultados = (m: ModeloComparado, origem: Resultado['origem']): Html => {
    const lista = m.resultados.filter((r) => r.origem === origem);
    return lista.length ? html`<ul class="cmp-resultados">${lista.map(resultado)}</ul>` : vazio;
  };
  const latencia = (m: ModeloComparado, campo: 'ttftMs' | 'tokensPorSegundo'): Html => {
    const lista = m.latencia.filter((l) => l[campo] !== null);
    if (!lista.length) return vazio;
    return html`${lista.map(
      (l) =>
        html`<div>${campo === 'ttftMs' ? `${n((l.ttftMs as number) / 1000, 2)} s` : n(l.tokensPorSegundo as number, 0)}${l.vencida && html` <span class="badge">${t('cmp.vencida')}</span>`} ${fonte(l.fonte, l.data, l.quemMediu)}${
          l.provedor === PROVEDOR_VARIOS ? null : html` <small class="muted">${ctx.index.byId.get(l.provedor)?.nome ?? l.provedor}</small>`
        }</div>`,
    )}`;
  };
  const dinheiro = (v: number | null): Html => ou(v, (x: number) => `US$ ${n(x)}`);

  const colunas: Array<[string, (m: ModeloComparado) => Html]> = [
    ['entrada', (m) => html`${dinheiro(m.preco.entradaUSD)}`],
    ['saida', (m) => html`${dinheiro(m.preco.saidaUSD)}`],
    ['cache', (m) => html`${dinheiro(m.preco.cacheUSD)}`],
    ['fontePreco', (m) => (m.preco.fonte ? fonte(m.preco.fonte, m.preco.data) : vazio)],
    ['contexto', (m) => ou(m.contextoTokens, (x: number) => n(x))],
    ['saidaMax', (m) => ou(m.saidaMaxTokens, (x: number) => n(x))],
    [
      'modalidades',
      (m) =>
        m.modalidades.entrada.length
          ? html`${m.modalidades.entrada.map((x) => rotulo('modalidade', x)).join(', ')} → ${m.modalidades.saida.map((x) => rotulo('modalidade', x)).join(', ')}`
          : vazio,
    ],
    [
      'acesso',
      (m) =>
        html`${m.disponibilidade.length ? m.disponibilidade.map((x) => rotulo('acesso', x)).join(', ') : vazio}<br><small class="muted">${m.licenca ?? t('unverified')}</small>`,
    ],
    ['ttft', (m) => latencia(m, 'ttftMs')],
    ['velocidade', (m) => latencia(m, 'tokensPorSegundo')],
    ['independente', (m) => resultados(m, 'independente')],
    ['fornecedor', (m) => resultados(m, 'fornecedor')],
  ];

  const usos = [...new Set(modelos.flatMap((m) => m.casosDeUso))]
    .map((id) => ({ id, nome: ctx.index.byId.get(id)?.nome ?? id }))
    .sort((a, b) => a.nome.localeCompare(b.nome, ctx.locale));
  const modalidades = [...new Set(modelos.flatMap((m) => m.modalidades.entrada))].sort();
  const acessos = [...new Set(modelos.flatMap((m) => m.disponibilidade))].sort();
  const seletor = (nome: string, opcoes: Array<{ id: string; nome: string }>): Html =>
    html`<label>${t(`cmp.filtro.${nome}`)}<select data-filtro="${nome}"><option value="">${t('cmp.filtro.todos')}</option>${opcoes.map(
      (o) => html`<option value="${o.id}">${o.nome}</option>`,
    )}</select></label>`;

  const linha = (m: ModeloComparado): Html =>
    html`<tr data-modelo="${m.id}" data-uso="${m.casosDeUso.join(' ')}" data-modalidade="${m.modalidades.entrada.join(' ')}" data-acesso="${m.disponibilidade.join(' ')}" data-entrada="${m.preco.entradaUSD}" data-saida="${m.preco.saidaUSD}"><th scope="row"><a href="${m.url}">${m.nome}</a><small class="muted">${m.empresa?.nome ?? t('unverified')}${
      m.estado && m.estado !== 'ativo' ? html` <span class="badge">${rotulo('estado', m.estado)}</span>` : null
    }</small><label class="cmp-escolher" hidden><input type="checkbox" data-escolher="${m.id}"> ${t('cmp.escolher')}<span class="sr-only"> ${m.nome}</span></label></th>${colunas.map(
      ([id, f]) => html`<td data-coluna="${id}">${f(m)}</td>`,
    )}</tr>`;

  return html`<header class="entity-head"><p class="eyebrow"><a href="${ctx.href('ai/models')}">${t('cmp.volta')}</a></p><h1>${t('cmp.titulo')}</h1><p class="lede">${t('cmp.lede', { n: modelos.length })}</p></header>
<section class="block cmp-como-ler"><h2>${t('cmp.ler.titulo')}</h2><ul>${['independente', 'fornecedor', 'latencia', 'vazio', 'teste'].map((k) => html`<li>${t(`cmp.ler.${k}`)}</li>`)}</ul><p class="muted">${t('cmp.credito')} <a href="https://epoch.ai/benchmarks/use-this-data" rel="noopener">Epoch AI</a> (CC BY 4.0), <a href="https://www.requesty.ai/rankings" rel="noopener">Requesty</a> (CC BY 4.0). <a href="${`${ctx.base}/${ctx.locale}/api/ai/modelos.json`}">${t('cmp.json')}</a></p></section>
<div data-comparar data-limite="4"><form class="cmp-filtros" data-pagefind-ignore hidden>${seletor('uso', usos)}${seletor(
    'modalidade',
    modalidades.map((id) => ({ id, nome: rotulo('modalidade', id) })),
  )}${seletor(
    'acesso',
    acessos.map((id) => ({ id, nome: rotulo('acesso', id) })),
  )}<fieldset><legend>${t('cmp.custo.titulo')}</legend><label>${t('cmp.custo.entrada')}<input type="number" min="0" step="1" inputmode="numeric" data-tokens="entrada"></label><label>${t('cmp.custo.saida')}<input type="number" min="0" step="1" inputmode="numeric" data-tokens="saida"></label></fieldset><button type="reset">${t('cmp.limpar')}</button></form>
<p class="muted" role="status" data-estado data-texto="${t('cmp.estado')}" data-cheio="${t('cmp.cheio')}"></p>
<section data-lado-a-lado hidden aria-labelledby="cmp-lado"><h2 id="cmp-lado">${t('cmp.lado')}</h2><div class="table-wrap"><table></table></div></section>
<div class="table-wrap cmp-tabela" tabindex="0" role="region" aria-label="${t('cmp.titulo')}"><table><thead><tr><th scope="col">${t('cmp.col.modelo')}</th>${colunas.map(
    ([id]) => html`<th scope="col" data-coluna="${id}">${t(`cmp.col.${id}`)}</th>`,
  )}<th scope="col" data-coluna="custo" data-vazio="${t('unverified')}" hidden>${t('cmp.col.custo')}</th></tr></thead><tbody>${modelos.map(linha)}</tbody></table></div></div>`;
}

/** Link to the comparison, before the cards of the models listing. */
export const aberturaDosModelos = (ctx: Ctx): Html => html`<p><a class="glass-btn" href="${ctx.href(COMPARAR_SLUG)}">${ctx.t('cmp.abrir')}</a></p>`;
