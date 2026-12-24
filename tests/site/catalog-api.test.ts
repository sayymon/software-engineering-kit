// SPDX-License-Identifier: MIT
// Task 8.3: api/catalog.json and api/facets.json (Requirements 11.1, 11.12, 11.14, 15.1). Example test: the engine over the
// published data returns what a direct filter over api/index.json returns (tipo, categoria, busca).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent } from '@lib/kit';
import { SiteIndex, planosPorProduto } from '@lib/kit';
import { normalizarValor, type DefinicaoDeFaceta, type IndiceDeFacetas } from '@lib/catalog/facets';
import { filtrar, montarTextos, normalizarTexto, type ContextoDeFiltro } from '@lib/catalog/facets/filtrar';
import { indexJson } from '../../site/src/common/render/api';
import { FACETAS_DECLARADAS } from '@lib/catalog/facets/declaradas';
import pt from '../../site/src/common/i18n/pt-BR.json';
import en from '../../site/src/common/i18n/en.json';
import { catalogJson, facetsJson } from '../../site/src/catalog/render/catalog-api';
import { loadGuideDoc } from '@lib/flows/guide/load';
import { selosVisiveis } from '@lib/catalog';
import { AREA_DE_CAMADA } from '../../site/src/common/render/routes';
import type { Ctx } from '../../site/src/common/render/util';

const root = fileURLToPath(new URL('../../', import.meta.url));
process.env.KIT_ROOT = root.replace(/\/$/, '');
const { entities } = loadContent(join(root, 'content'), 'pt-BR');
const index = new SiteIndex('pt-BR', entities);
const guia = loadGuideDoc(join(root, 'content/guide'));
const ctx = { locale: 'pt-BR', index, doc: () => guia, planos: planosPorProduto(join(root, 'content')), href: (r: string) => `/pt-BR/${r}/` } as unknown as Ctx;
const catalogo = catalogJson(ctx);
const facetas = facetsJson(ctx);
const indexo = indexJson(ctx);

// Engine context rebuilt from the published files only.
const defs: DefinicaoDeFaceta[] = facetas.facetas.map((f) => ({
  campo: f.campo,
  tipoValor: f.tipoValor,
  aplicavelA: f.aplicavelA,
  rotuloChaveI18n: f.rotuloChaveI18n,
  valoresDeclarados: [],
}));
const indice: IndiceDeFacetas = { valores: new Map(), universo: new Map(), descartadas: new Map() };
for (const f of facetas.facetas) indice.valores.set(f.campo, new Map(f.valores.map((v) => [v.valor, new Set<string>()])));
for (const item of catalogo.items) for (const [campo, vs] of Object.entries(item.facetas)) for (const v of vs) indice.valores.get(campo)!.get(v)!.add(item.id);
const ctxFiltro: ContextoDeFiltro = {
  facetas: defs,
  indice,
  ids: catalogo.items.map((i) => i.id),
  textos: montarTextos(
    catalogo.items.map((i) => ({ id: i.id, tipo: i.tipo, data: { nome: i.nome, descricao: i.descricao } })),
    ['nome', 'descricao'],
  ),
};

const noCatalogo = new Set(catalogo.items.map((i) => i.id));
const direto = (pred: (i: (typeof indexo.items)[number]) => boolean) => indexo.items.filter((i) => noCatalogo.has(i.id) && pred(i)).map((i) => i.id);
const categoriasDe = (id: string): string[] =>
  ((index.byId.get(id)!.entity.data.categorias as unknown[] | undefined) ?? []).map(normalizarValor).filter((x): x is string => !!x);

describe('api/catalog.json and api/facets.json', () => {
  it('lists the Entities of the Catalogo Area with the fields the list needs', () => {
    const esperado = index.pages.filter((p) => AREA_DE_CAMADA[p.layer] === 'catalog').map((p) => p.id);
    expect(catalogo.items.map((i) => i.id)).toEqual(esperado);
    expect(catalogo.count).toBe(esperado.length);
    for (const i of catalogo.items)
      expect(i).toMatchObject({
        tipo: expect.any(String),
        nome: expect.any(String),
        url: expect.stringMatching(/^\/pt-BR\/.+\/$/),
        facetas: expect.any(Object),
      });
    expect(facetas.total).toBe(catalogo.count);
    const preco = facetas.facetas.find((f) => f.campo === 'faixaPreco');
    expect(preco?.rotuloChaveI18n).toBe('facet.faixaPreco');
    expect(preco?.aplicavelA).toEqual(['ferramenta']);
    expect(preco?.valores.map((x) => x.valor)).toEqual(expect.arrayContaining(['gratuito', 'ate_10', 'de_10_a_50', 'acima_50', 'nao_verificado']));
    for (const tool of catalogo.items.filter((i) => i.tipo === 'ferramenta')) expect(tool.facetas.faixaPreco).toHaveLength(1);
  });

  it('publica as três faixas editoriais da categoria e os atalhos canônicos das ferramentas (o dado e a API seguem, só a tela esconde: D18 e D41)', () => {
    const categoria = catalogo.items.find((i) => i.id === 'build_lint_formatacao')!;
    expect(categoria.grupo).toBe('Desenvolvimento e entrega');
    // Tiers come from the highlights the tools declare; the cheapest is computed from the price, up to three.
    expect(categoria.faixas?.maisBarata.length).toBeGreaterThan(0);
    expect(categoria.faixas?.maisBarata.length).toBeLessThanOrEqual(3);
    expect(categoria.faixas?.custoBeneficio.map((o) => o.id)).toContain('biome');
    expect(categoria.faixas?.custoBeneficio.find((o) => o.id === 'biome')).toMatchObject({ nome: 'Biome', url: '/pt-BR/tools/catalog/biome/' });
    expect(categoria.faixas?.qualidadeMaxima.length).toBeGreaterThan(0); // referências de tabela sem payload de tabela no fixture são omitidas
    expect(categoria.faixas?.essenciais).toContain('eslint');
    const ruff = catalogo.items.find((i) => i.id === 'ruff')!;
    expect(ruff.atalhos).toContainEqual(expect.objectContaining({ tipo: 'empresa', id: 'astral', url: '/pt-BR/tools/companies/astral/' }));
    expect(ruff.termosBusca).toContain('Build, lint e formatação');
  });

  it('mantém o interruptor dos selos desligado na fase 1 (spec recomendacao-e-selos)', () => {
    for (const selo of [undefined, 'essencial', 'custo-beneficio', 'qualidade-maxima', 'mais-barata'] as const)
      expect(selosVisiveis(selo, 'build_lint_formatacao')).toBe(false);
  });

  it('publishes definitions with base counts equal to the engine counts without Filters', () => {
    expect(facetas.facetas.map((f) => f.campo)).toEqual(expect.arrayContaining(['tipo', 'categorias']));
    const r = filtrar(ctxFiltro, { facetas: {} });
    expect(r.ids).toEqual(ctxFiltro.ids);
    for (const f of facetas.facetas) for (const v of f.valores) expect(r.contagens.get(f.campo)!.get(v.valor)).toBe(v.contagem);
  });

  it('filters like a direct filter over api/index.json: tipo', () => {
    const tipo = 'ferramenta';
    expect(filtrar(ctxFiltro, { facetas: { tipo: [tipo] } }).ids).toEqual(direto((i) => i.tipo === tipo));
    const dois = ['ferramenta', 'padrao'];
    expect(filtrar(ctxFiltro, { facetas: { tipo: [...dois].reverse() } }).ids).toEqual(direto((i) => dois.includes(i.tipo)));
  });

  it('filters like a direct filter: categoria (read from the Entities) and tipo together', () => {
    const categoria = facetas.facetas.find((f) => f.campo === 'categorias')!.valores[0].valor;
    expect(filtrar(ctxFiltro, { facetas: { categorias: [categoria] } }).ids).toEqual(direto((i) => categoriasDe(i.id).includes(categoria)));
    expect(filtrar(ctxFiltro, { facetas: { categorias: [categoria], tipo: ['ferramenta'] } }).ids).toEqual(
      direto((i) => i.tipo === 'ferramenta' && categoriasDe(i.id).includes(categoria)),
    );
  });

  it('filters like a direct filter: busca, alone and with tipo', () => {
    const q = (s: string) => normalizarTexto(s);
    const contem = (termo: string) => (i: (typeof indexo.items)[number]) => q(`${i.id}\n${i.nome}\n${i.descricao}`).includes(q(termo));
    for (const termo of ['git', 'Pipeline', 'ÃO']) expect(filtrar(ctxFiltro, { facetas: {}, busca: termo }).ids).toEqual(direto(contem(termo)));
    expect(filtrar(ctxFiltro, { facetas: { tipo: ['ferramenta'] }, busca: 'git' }).ids).toEqual(direto((i) => i.tipo === 'ferramenta' && contem('git')(i)));
  });
});

describe('skills in the catalog', () => {
  it('lists every skill, filterable by role, technique and collection', () => {
    const skills = catalogo.items.filter((i) => i.tipo === 'skill');
    expect(skills.length).toBe(entities.filter((e) => e.tipo === 'skill').length);
    for (const campo of ['papeis', 'tecnicas', 'colecao']) expect(facetas.facetas.find((f) => f.campo === campo)?.aplicavelA, campo).toContain('skill');
    expect(skills.find((s) => s.id === 'tdd')?.facetas).toMatchObject({ colecao: ['mattpocock_skills'], papeis: ['dev', 'qa'] });
  });
});

describe('roles derived from the flows', () => {
  const papeisFaceta = facetas.facetas.find((f) => f.campo === 'papeis')!;
  it('fills the papeis facet of tools, categories and use cases, with entity ids and matching counts', () => {
    expect(papeisFaceta.aplicavelA).toEqual(expect.arrayContaining(['caso-de-uso', 'categoria', 'ferramenta', 'skill']));
    for (const tipo of ['ferramenta', 'categoria', 'caso-de-uso'])
      expect(
        catalogo.items.some((i) => i.tipo === tipo && i.facetas.papeis?.length),
        tipo,
      ).toBe(true);
    for (const { valor, contagem } of papeisFaceta.valores) {
      expect(index.byId.get(valor)?.tipo, valor).toBe('papel');
      expect(catalogo.items.filter((i) => i.facetas.papeis?.includes(valor)).length, valor).toBe(contagem);
    }
    expect(papeisFaceta.valores.map((v) => v.valor)).toContain('seguranca_papel');
  });

  it('publishes the reason once, on the category, and every role of a tool has one there', () => {
    const porId = new Map(catalogo.items.map((i) => [i.id, i]));
    for (const i of catalogo.items) {
      if (i.tipo !== 'categoria') expect(i.motivosPapel, i.id).toBeUndefined();
      if (i.tipo !== 'ferramenta' && i.tipo !== 'caso-de-uso') continue;
      const motivos = (i.facetas.categorias ?? []).flatMap((c) => porId.get(c)?.motivosPapel ?? []);
      expect([...new Set(motivos.flatMap((m) => m.papeis))].sort(), i.id).toEqual([...(i.facetas.papeis ?? [])].sort());
    }
  });
});

describe('one tool, one source', () => {
  it('no table row repeats a tool note, by id or by name', () => {
    const norm = (s: string): string =>
      s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
    const notas = entities.filter((e) => e.tipo === 'ferramenta');
    const ids = new Set(notas.map((e) => e.id));
    const nomes = new Set(notas.map((e) => norm(String(e.data.nome))));
    const dir = join(root, 'content/data/tabela');
    const linhas = readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .flatMap((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Array<{ id: string; nome: string }>);
    expect(linhas.filter((r) => ids.has(r.id) || ids.has(r.id.replace(/-/g, '_')) || nomes.has(norm(r.nome))).map((r) => r.id)).toEqual([]);
  });
});

describe('declared filter dimensions', () => {
  it('publishes only the declared fields, in the declared order', () => {
    const campos = facetas.facetas.map((f) => f.campo);
    expect(campos).toEqual(FACETAS_DECLARADAS.filter((c) => campos.includes(c)));
    for (const interno of ['status', 'publico', 'fonte_ids', 'essenciais', 'maisBarata', 'precoUSD']) expect(campos).not.toContain(interno);
  });

  it('has a readable label in both languages for every enumerated value, and a name for id values', () => {
    for (const campo of ['formasDeEntrega', 'plataformas', 'linguagens', 'porte', 'segmentos', 'modeloContratacao'])
      for (const { valor } of facetas.facetas.find((f) => f.campo === campo)!.valores)
        for (const textos of [pt, en]) expect((textos as Record<string, string>)[`facet.valor.${valor}`], `${campo}:${valor}`).toBeTruthy();
    for (const campo of ['categorias', 'casosDeUso'])
      expect(
        facetas.facetas.find((f) => f.campo === campo)!.valores.every((v) => v.rotulo),
        campo,
      ).toBe(true);
  });
});
