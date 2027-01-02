// SPDX-License-Identifier: MIT
// spec temas-de-fundamentos: where each note goes, the entry page, the theme pages and the links that lead to them.
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SiteIndex, loadContent, readData } from '@lib/kit';
import { type ItemDeTema, ARQUIVO_DE_TEMAS, distribuirPorTema, itemDeTema } from '@lib/catalog/temas';
import { TemasDeFundamentos } from '@lib/catalog/schema/temas';
import { makeT } from '../../site/src/common/i18n';
import { renderEntity } from '../../site/src/common/render/entity';
import { renderLayer, renderSection } from '../../site/src/common/render/layers';
import { areaDeRota, rotasDeRedirecionamento, siteRoutes } from '../../site/src/common/render/routes';
import { renderTema } from '../../site/src/common/render/temas';
import type { Ctx } from '../../site/src/common/render/util';
import { NOTAS_CATALOG } from '../../site/src/catalog/render/notas';

const content = fileURLToPath(new URL('../../content', import.meta.url));
const mapa = TemasDeFundamentos.parse(readData(content, ARQUIVO_DE_TEMAS));
const ctxOf = (locale: 'pt-BR' | 'en'): Ctx => {
  const index = new SiteIndex(locale, loadContent(content, locale).entities);
  const itens = index.ofLayer('fundamentals').flatMap((p) => itemDeTema(p.id, p.route, p.entity.data) ?? []);
  return {
    locale,
    base: '',
    index,
    t: makeT(locale),
    href: (r: string) => `/${locale}/${r}/`,
    rowById: new Map(),
    rowsByCategory: new Map(),
    rowsByRef: new Map(),
    planos: new Map(),
    temas: { lista: mapa.temas, lugarDe: distribuirPorTema(mapa, itens).lugarDe },
  } as unknown as Ctx;
};
const ctx = ctxOf('pt-BR');
const titulos = (html: string, h: string) => [...html.matchAll(new RegExp(`<${h}[^>]*>([^<]+)`, 'g'))].map((m) => m[1]!.trim());

const nome = { 'pt-BR': 'x', en: 'x' };
const pequeno = (grupos: unknown[], comece = ['a']) => TemasDeFundamentos.parse({ temas: [{ id: 'um', nome, descricao: nome, comece, grupos }] });
const item = (id: string, pasta: string, data: Record<string, unknown> = {}): ItemDeTema => ({ id, pasta, data });

describe('distribuição por tema', () => {
  it('o id ganha do seletor, e o seletor olha o campo e a tag', () => {
    const { lugarDe, problemas } = distribuirPorTema(
      pequeno([
        { id: 'pasta', nome, seletores: [{ pasta: 'p', familia: 'f' }] },
        { id: 'tag', nome, seletores: [{ pasta: 'p', tag: 't' }] },
        { id: 'ids', nome, ids: ['c'] },
      ]),
      [item('a', 'p', { familia: 'f' }), item('b', 'p', { tags: ['t'] }), item('c', 'p', { familia: 'f' })],
    );
    expect(problemas).toEqual([]);
    expect([...lugarDe].map(([id, l]) => [id, l.grupo.id])).toEqual([
      ['a', 'pasta'],
      ['b', 'tag'],
      ['c', 'ids'],
    ]);
  });

  it('aponta item sem tema, item em dois grupos, grupo vazio, id desconhecido e começo fora do tema', () => {
    const { problemas } = distribuirPorTema(
      pequeno(
        [
          { id: 'um', nome, seletores: [{ pasta: 'p' }] },
          { id: 'dois', nome, seletores: [{ pasta: 'p' }] },
          { id: 'tres', nome, ids: ['nada'] },
        ],
        ['z'],
      ),
      [item('a', 'p'), item('z', 'outra')],
    );
    const texto = problemas.join('\n');
    for (const parte of ['z (outra): no theme', 'a: in more than one group', 'um/dois: empty group', 'nada is not a page', 'starts with z'])
      expect(texto).toContain(parte);
  });

  it('todo item de Fundamentos tem um lugar, menos as referências', () => {
    const paginas = ctx.index.ofLayer('fundamentals').filter((p) => !p.route.startsWith('fundamentals/fontes/'));
    expect(paginas.length).toBeGreaterThan(400);
    expect(paginas.filter((p) => !ctx.temas?.lugarDe.has(p.id)).map((p) => p.id)).toEqual([]);
  });
});

describe('telas dos temas', () => {
  it('a entrada mostra os temas com frase, grupos e contagem, e as referências à parte', () => {
    const html = String(renderLayer(ctx, 'fundamentals'));
    expect([...html.matchAll(/class="card-link tema-card"/g)]).toHaveLength(mapa.temas.length);
    expect(titulos(html, 'h2').slice(0, 2)).toEqual(['Escolha um tema', 'Outras formas de procurar']);
    expect(html).toContain('Isolamento de clientes');
    expect(html).not.toMatch(/\b1 itens\b|>licenses</);
  });

  it('a página do tema abre com o começo e traz todos os itens, cada um uma vez, nos dois idiomas', () => {
    for (const c of [ctx, ctxOf('en')])
      for (const tema of mapa.temas) {
        const html = String(renderTema(c, tema));
        expect(titulos(html, 'h2')[0]).toBe(c.t('comece.titulo'));
        expect(titulos(html, 'h3')).toEqual(tema.grupos.map((g) => g.nome[c.locale]));
        const esperado = [...(c.temas?.lugarDe.values() ?? [])].filter((l) => l.tema.id === tema.id).length;
        expect([...html.matchAll(/<li class="card-link">/g)]).toHaveLength(esperado);
      }
  });

  it('o grupo em ordem de estudo segue a lista do mapa, e não o alfabeto', () => {
    const tema = mapa.temas.find((x) => x.id === 'codigo')!;
    const html = String(renderTema(ctx, tema));
    const posicoes = tema.grupos[0]!.ids!.map((id) => html.lastIndexOf(`${ctx.index.byId.get(id)!.route}/"`));
    expect(tema.grupos[0]!.em_ordem).toBe(true);
    expect(posicoes.every((p) => p > 0)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
  });

  it('a trilha da nota leva ao grupo do tema', () => {
    const { html } = renderEntity(ctx, ctx.index.byId.get('multi_tenancy')!, { tipos: NOTAS_CATALOG, secoesFinais: [] });
    expect(html).toContain('href="/pt-BR/fundamentals/temas/arquitetura/#g-clientes"');
  });

  it('a seção antiga continua e aponta para o tema, e Técnicas fica separada por tema', () => {
    expect(String(renderSection(ctx, 'fundamentals', 'fundamentals/tenancy'))).toContain('href="/pt-BR/fundamentals/temas/arquitetura/"');
    const tecnicas = titulos(String(renderSection(ctx, 'fundamentals', 'fundamentals/techniques')), 'h3');
    expect(tecnicas).toContain('Entregar e operar');
    expect(tecnicas.length).toBeGreaterThan(5);
    expect(titulos(String(renderSection(ctx, 'fundamentals', 'fundamentals/patterns')), 'h3')).toContain('Arquitetura distribuída');
  });

  it('o endereço antigo de uma técnica que virou nota fica na pasta das técnicas', () => {
    const [rota] = rotasDeRedirecionamento(ctx.index, { tec_roadmap: 'roadmap_por_resultado' });
    expect(rota).toEqual({ slug: 'fundamentals/techniques/tec_roadmap', kind: 'redirect', para: 'fundamentals/product/roadmap_por_resultado' });
  });

  it('cada tema tem uma rota na Área Catálogo', () => {
    const ids = mapa.temas.map((t) => t.id);
    const rotas = siteRoutes(ctx.index, ids).filter((r) => r.kind === 'tema');
    expect(rotas.map((r) => r.slug)).toEqual(ids.map((id) => `fundamentals/temas/${id}`));
    expect(areaDeRota(ctx.index, rotas[0]!.slug)).toBe('catalog');
  });
});
