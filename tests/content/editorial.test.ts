// SPDX-License-Identifier: MIT
// Publishing rules, review batches and the seal of the page (spec sessao-editorial).
import { describe, expect, it } from 'vitest';
import type { Page } from '@lib/kit';
import { revisoesPorItem, type RevisaoEditorial } from '@lib/common/content/editorial';
import { falhasDePublicacao, type ContextoEditorial, type ItemEditorial } from '@lib/common/editorial';
import { LoteEditorial } from '@lib/common/schema/editorial';
import { makeT } from '../../site/src/common/i18n';
import { revisaoDaPagina, seloEditorial } from '../../site/src/common/render/editorial';
import type { Ctx } from '../../site/src/common/render/util';

const ctx: ContextoEditorial = {
  hoje: '2026-12-29',
  nomesConcretos: (t) => ['Acme', 'Linguix'].filter((n) => t.includes(n)),
  ehLinguagem: (n) => n === 'Linguix',
  temRotulo: (_c, v) => v === 'gof',
  variacaoExiste: (id) => id === 'existe',
  artefatoTemDono: (id) => id === 'entregue',
  abstrato: (tipo) => tipo === 'padrao' || tipo === 'algoritmo',
  fonteDoCatalogo: (id) => (id === 'cat_pendente' ? { id, status_revisao: 'pendente' } : undefined),
};
const fonte = { id: 'src_a', status_revisao: 'revisada', proxima_revisao: '2027-06-01' };
const padrao = (extra: Record<string, unknown> = {}, body = ''): ItemEditorial => ({
  id: 'p',
  tipo: 'padrao',
  body,
  data: {
    descricao: 'O que é.',
    exemplo: 'Um caso.',
    quando_usar: ['a', 'b'],
    quando_evitar: ['c'],
    problema: 'x',
    tradeoffs: ['Ganha: a; paga: b', 'Ganha: c; paga: d'],
    familia: 'gof',
    fontes: [fonte],
    ...extra,
  },
});
const regras = (i: ItemEditorial): number[] => falhasDePublicacao(i, ctx).map((f) => f.regra);

describe('publishing rules', () => {
  it('a complete pattern has no failure, and the description may be in the body', () => {
    expect(regras(padrao())).toEqual([]);
    expect(regras(padrao({ descricao: undefined }, '# P\n\n## Descrição\n\nO que é.\n'))).toEqual([]);
  });
  it.each<[string, Record<string, unknown>, string, number]>([
    ['one case in quando_usar', { quando_usar: ['a'] }, '', 1],
    ['no source', { fontes: [] }, '', 2],
    ['pending source of the catalog', { fontes: [], fonte_ids: ['cat_pendente'] }, '', 2],
    ['pending source', { fontes: [{ ...fonte, status_revisao: 'pendente' }] }, '', 2],
    ['expired source', { fontes: [{ ...fonte, proxima_revisao: '2026-12-28' }] }, '', 2],
    ['Dataview', {}, '`= this.nome`', 3],
    ['family without a label', { familia: 'nova' }, '', 4],
    ['broken variation id', { variacoes: ['sumiu'] }, '', 4],
    ['product name', { exemplo: 'Com o Acme.' }, '', 5],
    ['dash', { exemplo: 'Um \u2014 dois.' }, '', 6],
  ])('%s breaks only its rule', (_nome, extra, body, regra) => {
    expect(regras(padrao(extra, body))).toEqual([regra]);
  });
  it('only a note tagged `linguagens` may name a language, and still no product', () => {
    expect(regras(padrao({ exemplo: 'Em Linguix.' }))).toEqual([5]);
    expect(regras(padrao({ exemplo: 'Em Linguix.', tags: ['linguagens'] }))).toEqual([]);
    expect(regras(padrao({ exemplo: 'Em Linguix, com o Acme.', tags: ['linguagens'] }))).toEqual([5]);
  });
  it('the reference implementation may name its language, and an artifact needs a step that delivers it', () => {
    expect(regras(padrao({ implementacao: { linguagemReferencia: 'Acme' } }, '```\nAcme\n```\n'))).toEqual([]);
    const artefato = (id: string): ItemEditorial => ({ id, tipo: 'artefato', data: { descricao: 'x', exemplo: 'y', fonte_ids: ['f'] } });
    expect(regras(artefato('entregue'))).toEqual([]);
    expect(regras(artefato('solto'))).toEqual([1]);
  });
});

const lote = (itens: unknown[], n = 1, data = '2026-12-10') => ({ lote: n, nome: 'x', data, papel: 'arquiteto', itens });

describe('batches', () => {
  it.each([
    [{ id: 'a', estado: 'rascunho' }, false],
    [{ id: 'a', estado: 'rascunho', rebaixado: 'motivo' }, true],
    [{ id: 'a', estado: 'revisado' }, false],
    [{ id: 'a', estado: 'publicado', pendencia: 'x' }, false],
    [{ id: 'a', estado: 'publicado' }, true],
  ])('%o is valid: %s', (item, valido) => {
    expect(LoteEditorial.safeParse(lote([item])).success).toBe(valido);
  });
  it('the last batch that lists the item holds', () => {
    const lotes = [lote([{ id: 'a', estado: 'publicado' }], 2, '2026-12-20'), lote([{ id: 'a', estado: 'rascunho', rebaixado: 'm' }])].map((l) => LoteEditorial.parse(l));
    expect(revisoesPorItem(lotes).get('a')).toMatchObject({ estado: 'publicado', data: '2026-12-20', lote: 2 });
  });
});

describe('seal of the page', () => {
  const pagina = (tipo: string, status?: string): Page => ({ id: 'a', tipo, entity: { data: { status } } }) as unknown as Page;
  const site = (locale: 'pt-BR' | 'en', r?: Partial<RevisaoEditorial>): Ctx =>
    ({ locale, t: makeT(locale), revisoes: new Map(r ? [['a', r as RevisaoEditorial]] : []) }) as unknown as Ctx;
  it('says draft in both languages, also when the note does not declare a state', () => {
    expect(seloEditorial(site('pt-BR'), pagina('padrao'))?.__html).toContain('Rascunho');
    expect(seloEditorial(site('en'), pagina('demanda'))?.__html).toContain('Draft');
  });
  it('says when it was reviewed and shows what is still open', () => {
    expect(seloEditorial(site('pt-BR', { data: '2026-12-10' }), pagina('padrao', 'publicado'))?.__html).toContain('Curado em 10/12/2026');
    const comPendencia = seloEditorial(site('pt-BR', { data: '2026-12-10', pendencia: 'Falta o inglês.' }), pagina('padrao', 'revisado'))?.__html;
    expect(comPendencia).toContain('com pendência');
    expect(comPendencia).toContain('Falta o inglês.');
  });
  it('a tool has no editorial state, on the page and in the API', () => {
    expect(seloEditorial(site('pt-BR'), pagina('ferramenta'))).toBeNull();
    expect(revisaoDaPagina(site('pt-BR'), pagina('modelo', 'ativo'))).toEqual({});
  });
});
