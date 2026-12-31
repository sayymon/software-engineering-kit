// SPDX-License-Identifier: MIT
// Rooms built from the real content, in both languages, as the site builds them.
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { apiDaSala, montarSalas, SalaSchema, type ItemDeEntrada } from '@lib/experience/datacenter/payload';
import { POR_RACK, SALAS } from '@lib/experience/datacenter/salas';
import { loadContent, SiteIndex, tabelaRows } from '@lib/kit';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { join } from 'node:path';
import { makeT } from '../../site/src/common/i18n';
import type { Ctx } from '../../site/src/common/render/util';
import { renderDatacenter, salasDoDatacenter } from '../../site/src/experience/render/datacenter';

const conteudo = join(__dirname, '../../content');
const locales = ['pt-BR', 'en'] as const;
const guia = loadGuideDoc(guideDir(conteudo));
const linhas = new Map(tabelaRows(conteudo).map((r) => [r.id, r]));
const contextos = Object.fromEntries(
  locales.map((locale) => [
    locale,
    {
      locale,
      index: new SiteIndex(locale, loadContent(conteudo, locale).entities),
      t: makeT(locale),
      rowById: linhas,
      doc: () => guia,
      href: (r: string) => `/${locale}/${r}/`,
    } as unknown as Ctx,
  ]),
);
const ctxFor = (l: (typeof locales)[number]) => contextos[l]!;
const pt = ctxFor('pt-BR').index;
const salas = Object.fromEntries(locales.map((l) => [l, salasDoDatacenter(ctxFor(l), pt)]));

describe.each(locales)('salas em %s', (locale) => {
  const lista = salas[locale]!;

  it('as 11 salas têm racks, sem id repetido e até 40 itens em cada', () => {
    expect(lista.map((s) => s.id)).toEqual([...SALAS]);
    const ids = lista.flatMap((s) => s.racks.map((r) => r.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of lista) for (const r of s.racks) expect(r.itens.length > 0 && r.itens.length <= POR_RACK, r.id).toBe(true);
  });

  it('cada arquivo segue o contrato e cabe em 60 kB com gzip', () => {
    const pesos = lista.map((s) => {
      const texto = JSON.stringify(apiDaSala(s, locale));
      expect(() => SalaSchema.parse(JSON.parse(texto))).not.toThrow();
      return [s.id, gzipSync(texto).length] as const;
    });
    console.log(pesos.map(([id, b]) => `${id} ${(b / 1000).toFixed(1)}`).join(', '));
    for (const [id, bytes] of pesos) expect(bytes, id).toBeLessThan(60_000);
  });

  it('todo produto das tabelas e toda nota com lugar aparecem', () => {
    const ids = new Set(lista.flatMap((s) => s.racks.flatMap((r) => r.itens.map((i) => i.id))));
    const ctx = ctxFor(locale);
    expect([...ctx.rowById.keys()].filter((id) => !ids.has(`tabela:${id}`))).toEqual([]);
    const tipos = new Set([
      'ferramenta',
      'modelo',
      'benchmark',
      'skill',
      'padrao',
      'antipadrao',
      'tecnica',
      'abordagem',
      'algoritmo',
      'estrutura-de-dados',
      'licenca',
      'guia-pratico',
      'stack',
    ]);
    expect(ctx.index.pages.filter((p) => tipos.has(p.tipo) && !ids.has(p.id)).map((p) => p.id)).toEqual([]);
  });

  it('o HTML traz todas as salas e racks com link, sem JavaScript', () => {
    const html = String(renderDatacenter(ctxFor(locale), pt));
    expect(html.match(/data-porta=/g)).toHaveLength(SALAS.length);
    expect(html.match(/data-rack=/g)).toHaveLength(lista.reduce((n, s) => n + s.racks.length, 0));
    expect(html).not.toMatch(/href="(undefined|false|)"/);
  });
});

it('a categoria fica na mesma sala nos dois idiomas', () => {
  const mapa = (l: string) => Object.fromEntries(salas[l]!.flatMap((s) => s.racks.map((r) => [r.id, s.id])));
  expect(mapa('en')).toEqual(mapa('pt-BR'));
});

it('em inglês, o texto sem tradução sai marcado como português', () => {
  const html = String(renderDatacenter(ctxFor('en'), pt));
  const semTraducao = ctxFor('en')
    .index.pages.filter((p) => p.tipo === 'categoria' && p.entity.fallback)
    .map((p) => p.id);
  for (const id of semTraducao) expect(html, id).toMatch(new RegExp(`lang="pt-BR" data-rack="${id}(-1)?"`));
  expect(String(renderDatacenter(ctxFor('pt-BR'), pt))).not.toContain('lang=');
});

it('o rack de bancos relacionais só tem produto, com e sem nota', () => {
  const rack = salas['pt-BR']!.flatMap((s) => s.racks).find((r) => r.id === 'banco_relacional')!;
  expect(new Set(rack.itens.map((i) => i.tipo))).toEqual(new Set(['ferramenta']));
  expect(rack.itens.map((i) => i.nome)).toEqual(expect.arrayContaining(['PostgreSQL', 'MySQL']));
});

describe('montagem', () => {
  const item = (n: number, categorias = ['c']): ItemDeEntrada => ({ id: `i${n}`, tipo: 'ferramenta', nome: `Item ${String(n).padStart(3, '0')}`, categorias });
  const montar = (itens: ItemDeEntrada[], grupoPt = 'Dados e bancos') =>
    montarSalas({
      locale: 'pt-BR',
      categorias: [
        { id: 'c', nome: 'C', descricao: '', grupo: 'G', grupoPt },
        { id: 'vazia', nome: 'Vazia', descricao: '', grupo: 'G', grupoPt },
      ],
      itens,
      nomeDoTipo: (t) => t,
      alaDosTipos: 'Por tipo',
    });

  it('mais de 40 itens viram mais de um rack, em ordem, e categoria vazia não vira rack', () => {
    const { racks, total } = montar(Array.from({ length: 81 }, (_, i) => item(80 - i))).find((s) => s.id === 'armazenamento')!;
    expect(racks.map((r) => [r.id, r.itens.length])).toEqual([
      ['c-1', 27],
      ['c-2', 27],
      ['c-3', 27],
    ]);
    expect(racks[0]!.itens[0]!.id).toBe('i0');
    expect(total).toBe(81);
  });
  it('ferramenta sem categoria conhecida não some', () => {
    const sala = montar([item(1, ['sumiu'])]).find((s) => s.id === 'coworking')!;
    expect(sala.racks.map((r) => r.id)).toEqual(['tipo-ferramenta']);
  });
  it('grupo sem sala para o build com o nome do grupo', () => {
    expect(() => montar([item(1)], 'Grupo novo')).toThrow(/Grupo novo/);
  });
});
