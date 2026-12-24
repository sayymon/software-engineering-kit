// SPDX-License-Identifier: MIT
// Static JSON for the Catalogo (Requirements 11.1, 11.14, 15.1): `api/catalog.json` (Entities of the Catalogo Area with the Facet
// values already extracted) and `api/facets.json` (Facet definitions, values and base counts). The client builds the controls and
// runs the filter engine (`lib/catalog/facets/filtrar.ts`) from these two files, without reprocessing schemas or the full `api/index.json`.
// Facets come from the shape of `schema/json/*.json` (`derivarFacetas`); no field name is fixed here.
import { NAO_VERIFICADO } from '@lib/common/verificacao';
import { join } from 'node:path';
import { construirIndice, derivarFacetas, type DefinicaoDeFaceta, type EntidadeFacetavel, type IndiceDeFacetas } from '@lib/catalog/facets';
import { FACETAS_DECLARADAS } from '@lib/catalog/facets/declaradas';
import { lerSchemasJson } from '@lib/catalog/facets/load';
import { parseWikilinks } from '@lib/common/wikilinks';
import { classificar } from '@lib/catalog/precos/classificacao-preco';
import type { Plano } from '@lib/catalog/schema/planos';
import type { Ctx } from '../../common/render/util';
import { AREA_DE_CAMADA } from '../../common/render/routes';
import { motivosDaCategoria, papeisDoItem, TIPOS_COM_PAPEL_DERIVADO } from './papeis';
import { faixasDaCategoria } from './preco';

// The types of both payloads come from the contract in lib/catalog/api.ts (Zod is the source; schema/api has the JSON Schema).
export type {
  AtalhoDoCatalogo,
  CatalogoApi,
  DetalheDoCatalogo,
  FacetaApi,
  FacetasApi,
  FaixasDoCatalogo,
  ItemDoCatalogo,
  OpcaoDeFaixa,
  RefDoCatalogo,
} from '@lib/catalog/api';
import type { AtalhoDoCatalogo, CatalogoApi, FacetaApi, FacetasApi, ItemDoCatalogo, OpcaoDeFaixa, RefDoCatalogo } from '@lib/catalog/api';

/** Price ranges are a display filter derived from declared tool price/contract data, never an inferred score. */
export const FAIXAS_DE_PRECO = ['gratuito', 'ate_10', 'de_10_a_50', 'acima_50', 'nao_verificado'] as const;
export type FaixaDePreco = (typeof FAIXAS_DE_PRECO)[number];

/** Representative price of a product, from its plans: 0 when only free, the lowest paid plan otherwise. */
export function precoDosPlanos(planos: Plano[] | undefined): number | undefined {
  const c = classificar(planos);
  if (c.classe === 'gratuito') return 0;
  return c.menor?.valorUSD;
}

export function faixaDePreco(data: Record<string, unknown>, planos?: Plano[]): FaixaDePreco {
  const valor = precoDosPlanos(planos);
  if (typeof valor === 'number') {
    if (valor <= 0) return 'gratuito';
    if (valor <= 10) return 'ate_10';
    if (valor <= 50) return 'de_10_a_50';
    return 'acima_50';
  }
  const contratacao = Array.isArray(data.modeloContratacao) ? data.modeloContratacao.map(String) : [];
  if (contratacao.some((x) => ['free', 'open-source', 'gratuito'].includes(x))) return 'gratuito';
  return 'nao_verificado';
}

const semMarcacao = (t: string): string =>
  t
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_m, id: string, r?: string) => r ?? id)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();

/** Lines of the first `##` section whose heading contains `titulo`. */
export function secaoDaNota(corpo: string, titulo: string): string[] {
  const linhas = corpo.split('\n');
  const i = linhas.findIndex((l) => l.startsWith('## ') && l.includes(titulo));
  if (i < 0) return [];
  const resto = linhas.slice(i + 1);
  const fim = resto.findIndex((l) => l.startsWith('## '));
  return fim < 0 ? resto : resto.slice(0, fim);
}

export function resumoDaNota(data: Record<string, unknown>, corpo: string): string {
  if (typeof data.descricao === 'string' && data.descricao) return semMarcacao(data.descricao);
  const texto = secaoDaNota(corpo, 'Descrição')
    .map((l) => l.trim())
    .find((l) => l && !/^[#|>\-`!]/.test(l) && !l.startsWith('**'));
  return texto ? semMarcacao(texto) : '';
}

type Base = { entidades: EntidadeFacetavel[]; definicoes: DefinicaoDeFaceta[]; indice: IndiceDeFacetas };
const cache = new Map<string, Base>();

/** Adds the roles derived from the flows to the `papeis` facet, next to the ones the skills declare. */
function derivarPapeis(ctx: Ctx, base: Base): void {
  const valores = base.indice.valores.get('papeis') ?? new Map<string, Set<string>>();
  const universo = base.indice.universo.get('papeis') ?? new Set<string>();
  for (const e of base.entidades) {
    if (!TIPOS_COM_PAPEL_DERIVADO.has(e.tipo)) continue;
    universo.add(e.id);
    for (const { papel } of papeisDoItem(ctx, ctx.index.byId.get(e.id)!)) valores.set(papel, (valores.get(papel) ?? new Set()).add(e.id));
  }
  base.indice.valores.set('papeis', valores);
  base.indice.universo.set('papeis', universo);
  base.definicoes = base.definicoes.map((d) =>
    d.campo === 'papeis' ? { ...d, aplicavelA: [...new Set([...d.aplicavelA, ...TIPOS_COM_PAPEL_DERIVADO])].sort() } : d,
  );
}

/** Entities of the Catalogo Area (same selection as the Area pages), with their Facet index. */
export function baseDoCatalogo(ctx: Ctx, schemaDir = join(process.env.KIT_ROOT ?? process.cwd(), 'schema', 'json')): Base {
  const chave = `${ctx.locale}|${schemaDir}`;
  let base = cache.get(chave);
  if (!base) {
    const entidades: EntidadeFacetavel[] = ctx.index.pages
      .filter((p) => AREA_DE_CAMADA[p.layer] === 'catalog')
      .map((p) => ({ id: p.id, tipo: p.tipo, data: p.entity.data as Record<string, unknown> }));
    const declaradas = new Set<string>(FACETAS_DECLARADAS);
    const definicoes = derivarFacetas(lerSchemasJson(schemaDir)).filter((d) => declaradas.has(d.campo));
    base = { entidades, definicoes, indice: construirIndice(definicoes, entidades) };
    derivarPapeis(ctx, base);
    cache.set(chave, base);
  }
  return base;
}

export function catalogJson(ctx: Ctx): CatalogoApi {
  const { entidades, indice } = baseDoCatalogo(ctx);
  const porId = new Map<string, Record<string, string[]>>();
  for (const [campo, valores] of indice.valores)
    for (const [valor, ids] of valores)
      for (const id of ids) {
        const f = porId.get(id) ?? porId.set(id, {}).get(id)!;
        f[campo] = [...(f[campo] ?? []), valor];
      }
  const facetasPorId = new Map<string, Record<string, string[]>>();
  const items = entidades.map((e): ItemDoCatalogo => {
    const page = ctx.index.byId.get(e.id)!;
    const f = porId.get(e.id) ?? {};
    for (const vs of Object.values(f)) vs.sort();
    facetasPorId.set(e.id, f);
    const facetasItem = e.tipo === 'ferramenta' ? { ...f, faixaPreco: [faixaDePreco(e.data, ctx.planos?.get(e.id))] } : f;
    return {
      id: e.id,
      tipo: e.tipo,
      nome: page.nome,
      descricao: String(e.data.descricao ?? ''),
      url: ctx.href(page.route),
      facetas: facetasItem,
      ...(typeof e.data.grupo === 'string' ? { grupo: e.data.grupo } : {}),
    };
  });
  const atalho = (id: string, tipo: AtalhoDoCatalogo['tipo']): AtalhoDoCatalogo | undefined => {
    const page = ctx.index.resolve(id);
    return page ? { tipo, id: page.id, nome: page.nome, url: ctx.href(page.route) } : undefined;
  };
  const idDeReferencia = (raw: string): string => {
    const link = parseWikilinks(raw)[0];
    return link?.id ?? raw.replace(/^tabela:/, '');
  };
  const refsDe = (value: unknown): string[] => (Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : []);
  const normalizarNome = (value: string): string =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase();
  const atalhosDeFerramenta = (id: string): AtalhoDoCatalogo[] => {
    const page = ctx.index.byId.get(id);
    if (!page) return [];
    const dados = page.entity.data as Record<string, unknown>;
    const links: AtalhoDoCatalogo[] = [];
    const empresaRaw = typeof dados.empresa === 'string' ? dados.empresa : '';
    const empresaId = empresaRaw ? idDeReferencia(empresaRaw) : '';
    const empresa = empresaId ? atalho(empresaId, 'empresa') : undefined;
    if (empresa) links.push(empresa);

    const categorias = refsDe(dados.categorias).map(idDeReferencia);
    for (const categoriaId of categorias) {
      const categoria = ctx.index.resolve(categoriaId);
      if (categoria?.tipo !== 'categoria') continue;
      for (const guiaId of refsDe(categoria.entity.data.guia)) {
        const id = idDeReferencia(guiaId);
        const pageDeGuia = ctx.index.resolve(id);
        if (pageDeGuia?.tipo === 'guia-pratico') links.push({ tipo: 'guia', id: pageDeGuia.id, nome: pageDeGuia.nome, url: ctx.href(pageDeGuia.route) });
      }
    }

    const stacks = ctx.index
      .inbound(id)
      .map((entrada) => entrada.page)
      .filter((p) => p.tipo === 'stack');
    for (const stackPage of stacks) {
      const stack = atalho(stackPage.id, 'stack');
      if (stack) links.push(stack);
      for (const padraoId of refsDe(stackPage.entity.data.padroes)) {
        const padrao = atalho(idDeReferencia(padraoId), 'padrao');
        if (padrao) links.push(padrao);
      }
    }
    return [...new Map(links.map((link) => [link.id, link])).values()];
  };
  const opcaoDe = (raw: string): OpcaoDeFaixa | undefined => {
    const id = idDeReferencia(raw);
    if (raw.startsWith('tabela:')) {
      const row = ctx.rowById?.get(id);
      if (!row) return undefined;
      const companyPage = row.empresa ? ctx.index.ofTipo('empresa').find((page) => normalizarNome(page.nome) === normalizarNome(row.empresa!)) : undefined;
      const facetas = Object.fromEntries(
        (['categorias', 'plataformas', 'linguagens', 'porte', 'segmentos'] as const)
          .map((campo) => [campo, row[campo]])
          .filter(([, valores]) => Array.isArray(valores) && valores.length),
      ) as Record<string, string[]>;
      facetas.faixaPreco = [faixaDePreco({}, ctx.planos?.get(row.id))];
      return {
        id: `tabela:${id}`,
        nome: row.nome,
        tipo: 'ferramenta',
        ...(row.url ? { urlExterna: row.url } : {}),
        ...(row.empresa ? { empresa: row.empresa } : {}),
        ...((row as { nota?: string }).nota ? { resumo: (row as { nota?: string }).nota } : {}),
        preco: precoDosPlanos(ctx.planos?.get(row.id)) ?? NAO_VERIFICADO,
        facetas,
        ...(companyPage ? { atalhos: [{ tipo: 'empresa' as const, id: companyPage.id, nome: companyPage.nome, url: ctx.href(companyPage.route) }] } : {}),
      };
    }
    const page = ctx.index.resolve(id);
    if (!page) return undefined;
    const dados = page.entity.data as Record<string, unknown>;
    const f = { ...(facetasPorId.get(page.id) ?? {}), ...(page.tipo === 'ferramenta' ? { faixaPreco: [faixaDePreco(dados, ctx.planos?.get(page.id))] } : {}) };
    const empresaRaw = typeof dados.empresa === 'string' ? dados.empresa : '';
    const empresaId = empresaRaw ? idDeReferencia(empresaRaw) : '';
    const empresaNome = empresaId ? ctx.index.resolve(empresaId)?.nome : undefined;
    return {
      id: page.id,
      nome: page.nome,
      tipo: page.tipo,
      url: ctx.href(page.route),
      ...(empresaNome ? { empresa: empresaNome } : {}),
      ...(page.tipo === 'ferramenta' ? { preco: precoDosPlanos(ctx.planos?.get(page.id)) ?? NAO_VERIFICADO } : {}),
      facetas: f,
      ...(page.tipo === 'ferramenta' ? { atalhos: atalhosDeFerramenta(page.id) } : {}),
    };
  };

  const referencia = (raw: string): RefDoCatalogo => {
    const alvo = ctx.index.resolve(idDeReferencia(raw));
    return alvo ? { nome: alvo.nome, url: ctx.href(alvo.route) } : { nome: semMarcacao(raw) };
  };
  for (const item of items) {
    const page = ctx.index.byId.get(item.id)!;
    const dados = page.entity.data as Record<string, unknown>;
    const corpo = String((page.entity as { body?: unknown }).body ?? '');
    const resumo = resumoDaNota(dados, corpo);
    if (resumo) item.resumo = resumo.length > 400 ? `${resumo.slice(0, 397)}...` : resumo;
    if (item.tipo === 'ferramenta') {
      const empresa = typeof dados.empresa === 'string' ? referencia(dados.empresa).nome : undefined;
      const alternativas = secaoDaNota(corpo, 'Alternativas')
        .filter((l) => /^- \[\[[^\]]+\]\]\s*$/.test(l))
        .map((l) => referencia(l.slice(2).trim()));
      const casosDeUso = refsDe(dados.casosDeUso).map(referencia);
      const funcionalidades = refsDe(dados.funcionalidades).map(referencia);
      item.detalhe = {
        ...(empresa ? { empresa } : {}),
        ...(casosDeUso.length ? { casosDeUso } : {}),
        ...(funcionalidades.length ? { funcionalidades } : {}),
        ...(alternativas.length ? { alternativas } : {}),
      };
    }
    if (item.tipo === 'categoria') {
      const motivos = motivosDaCategoria(ctx, item.id);
      if (motivos.length) item.motivosPapel = motivos;
      // Tiers come from what the tools declare and from their price plans, not from lists on the category.
      const f = faixasDaCategoria(ctx, page);
      const faixa = (lista: string[]): OpcaoDeFaixa[] => lista.map(opcaoDe).filter((x): x is OpcaoDeFaixa => !!x);
      const essenciais = f.essenciais.map((raw) => opcaoDe(raw)?.id ?? idDeReferencia(raw));
      item.faixas = { maisBarata: faixa(f.maisBarata), custoBeneficio: faixa(f.custoBeneficio), qualidadeMaxima: faixa(f.qualidadeMaxima), essenciais };
      item.atalhos = refsDe(dados.guia)
        .map((raw) => {
          const id = idDeReferencia(raw);
          const target = ctx.index.resolve(id);
          return target?.tipo === 'guia-pratico'
            ? { tipo: 'guia' as AtalhoDoCatalogo['tipo'], id: target.id, nome: target.nome, url: ctx.href(target.route) }
            : undefined;
        })
        .filter((x): x is AtalhoDoCatalogo => !!x);
      item.termosBusca = [item.grupo ?? '', ...item.faixas.maisBarata, ...item.faixas.custoBeneficio, ...item.faixas.qualidadeMaxima]
        .flatMap((x) => (typeof x === 'string' ? [x] : [x.nome, x.empresa ?? '']))
        .filter(Boolean);
    } else if (item.tipo === 'ferramenta') {
      item.atalhos = atalhosDeFerramenta(item.id);
      const company = item.atalhos.find((x) => x.tipo === 'empresa')?.nome ?? '';
      const categoryNames = refsDe(dados.categorias)
        .map((raw) => ctx.index.resolve(idDeReferencia(raw))?.nome ?? '')
        .filter(Boolean);
      item.termosBusca = [company, ...categoryNames];
    }
  }
  return { locale: ctx.locale, count: items.length, items };
}

export function facetsJson(ctx: Ctx): FacetasApi {
  const { entidades, definicoes, indice } = baseDoCatalogo(ctx);
  const facetas: FacetaApi[] = [];
  for (const d of definicoes) {
    const mapa = indice.valores.get(d.campo);
    if (!mapa) continue;
    const valores: FacetaApi['valores'] = [...mapa]
      .map(([valor, ids]) => {
        const nome = ctx.index.resolve(valor)?.nome;
        return { valor, contagem: ids.size, ...(nome && d.campo !== 'tipo' ? { rotulo: nome } : {}) };
      })
      .sort((a, b) => b.contagem - a.contagem || (a.valor < b.valor ? -1 : a.valor > b.valor ? 1 : 0));
    facetas.push({
      campo: d.campo,
      tipoValor: d.tipoValor,
      aplicavelA: d.aplicavelA,
      rotuloChaveI18n: d.rotuloChaveI18n,
      universo: indice.universo.get(d.campo)?.size ?? 0,
      valores,
    });
  }
  const ferramentas = entidades.filter((e) => e.tipo === 'ferramenta');
  const contagemPreco = new Map<FaixaDePreco, number>(FAIXAS_DE_PRECO.map((faixa) => [faixa, 0]));
  for (const ferramenta of ferramentas) {
    const faixa = faixaDePreco(ferramenta.data, ctx.planos?.get(ferramenta.id));
    contagemPreco.set(faixa, (contagemPreco.get(faixa) ?? 0) + 1);
  }
  facetas.push({
    campo: 'faixaPreco',
    tipoValor: 'enum',
    aplicavelA: ['ferramenta'],
    rotuloChaveI18n: 'facet.faixaPreco',
    universo: ferramentas.length,
    valores: FAIXAS_DE_PRECO.filter((faixa) => (contagemPreco.get(faixa) ?? 0) > 0).map((valor) => ({ valor, contagem: contagemPreco.get(valor) ?? 0 })),
  });
  const ordem = (campo: string): number => (FACETAS_DECLARADAS as readonly string[]).indexOf(campo);
  facetas.sort((a, b) => ordem(a.campo) - ordem(b.campo));
  return {
    locale: ctx.locale,
    total: entidades.length,
    campoDeTipo: 'tipo',
    facetas,
    descartadas: Object.fromEntries([...indice.descartadas].sort(([a], [b]) => (a < b ? -1 : 1))),
  };
}
