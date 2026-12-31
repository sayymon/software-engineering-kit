// SPDX-License-Identifier: MIT
// Guide asset of a release for the MCP server (spec servidor-mcp, task 9): roles, positions, selection stages, rites,
// competencies, the base checklist, the context variables, prices and the decision weights. Read through the same content
// load as the site, with the locale overlay applied, and written with the English field names of the package format.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { planosPorProduto } from '@lib/catalog/precos/dados';
import { loadContent } from '@lib/kit';
import { parse } from 'yaml';
import { FORMAT, type Guide, GuideSchema, type Locale } from '../../mcp/src/format';

type Dados = Record<string, unknown>;

const lista = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const texto = (v: unknown): string => (typeof v === 'string' ? v : '');
/** `[[id|rótulo]]` → `id`. */
const idDe = (v: string): string => v.replace(/^\[\[([^|\]]+).*$/, '$1');

export function gerarGuia(raiz: string, locale: Locale, tag: string, data: string): Guide {
  const conteudo = join(raiz, 'content');
  const { entities } = loadContent(conteudo, locale);
  const doTipo = (tipo: string): Dados[] => entities.filter((e) => e.tipo === tipo).map((e) => e.data);
  const ritosYaml = parse(readFileSync(join(conteudo, 'guide', 'ritos.yaml'), 'utf8')) as { perguntas?: { id: string; texto: string }[] };
  const perguntas = new Map((ritosYaml.perguntas ?? []).map((p) => [p.id, p.texto]));
  const checklist = JSON.parse(readFileSync(join(conteudo, 'data', 'checklist-base.json'), 'utf8')) as { itens: Dados[] };
  const competencias = JSON.parse(readFileSync(join(conteudo, 'data', 'competencias.json'), 'utf8')) as { autoavaliacao: { nome: string; itens: string[] }[] };
  const decisor = (parse(readFileSync(join(conteudo, 'guide', 'catalogos', 'decisor.yaml'), 'utf8')) as Dados).decisor_construir_comprar_assinar as {
    criterios: string[];
    pesos: Record<string, Record<string, number>>;
  };

  const prices: Guide['prices'] = {};
  for (const [produto, planos] of planosPorProduto(conteudo)) {
    const validos = planos
      .filter((p) => p.fonte.startsWith('https://'))
      .map((p) => ({
        ...(p.nome ? { name: p.nome } : {}),
        ...(p.modelo ? { model: p.modelo } : {}),
        billing: p.cobranca,
        usd: p.valorUSD,
        ...(p.unidade ? { unit: p.unidade } : {}),
        ...(p.aPartirDe ? { from: true } : {}),
        ...(p.observacao ? { note: p.observacao } : {}),
        source: p.fonte,
        date: p.data,
      }));
    if (validos.length) prices[produto] = validos;
  }

  return GuideSchema.parse({
    format: FORMAT,
    version: tag,
    locale,
    generatedAt: data,
    roles: doTipo('papel').map((p) => ({
      id: p.id,
      name: p.nome,
      description: texto(p.descricao),
      responsibilities: lista(p.responsabilidades),
      agent: p.atuacao_de_agente ?? 'nao',
    })),
    positions: doTipo('cargo').map((c) => ({
      id: c.id,
      name: c.nome,
      description: texto(c.descricao),
      track: texto(c.trilha),
      marketNames: lista(c.nomesDeMercado),
      roles: lista(c.papeis).map(idDe),
      levels: (Array.isArray(c.niveis) ? (c.niveis as Dados[]) : []).map((n) => ({
        level: n.nivel,
        scope: texto(n.escopo),
        description: texto(n.descricao),
        expected: texto(n.competenciaEsperada),
        next: (Array.isArray(n.proximos) ? (n.proximos as Dados[]) : []).map((x) => ({ position: idDe(texto(x.cargo)), level: x.nivel })),
      })),
      selection: lista(c.selecao).map(idDe),
    })),
    selectionStages: doTipo('etapa_de_selecao').map((e) => ({
      id: e.id,
      name: e.nome,
      description: texto(e.descricao),
      mode: texto(e.modalidade),
      format: texto(e.formato),
      duration: texto(e.duracaoUsual),
      assesses: lista(e.oQueAvalia),
      prepare: lista(e.comoSePreparar),
      examples: lista(e.exemplos),
      pitfalls: lista(e.armadilhas),
    })),
    rites: doTipo('rito').map((r) => ({
      id: r.id,
      name: r.nome,
      level: texto(r.nivel),
      goal: texto(r.objetivo),
      cadence: texto(r.cadencia),
      duration: texto(r.duracao),
      ...(typeof r.papel === 'string' ? { facilitator: r.papel } : {}),
      support: lista(r.apoio),
      consulted: lista(r.consultado),
      informed: lista(r.informado),
      premises: lista(r.premissas),
      expected: lista(r.comportamentos_esperados),
      avoid: lista(r.evitar),
      outputs: lista(r.saidas),
      techniques: lista(r.tecnicas),
      questions: lista(r.perguntas)
        .map((id) => perguntas.get(id))
        .filter((t): t is string => Boolean(t)),
      example: texto(r.exemplo),
    })),
    techniques: doTipo('tecnica').map((t) => ({
      id: t.id,
      name: t.nome,
      description: texto(t.descricao),
      whenToUse: lista(t.quando_usar),
      whenToAvoid: lista(t.quando_evitar),
      example: texto(t.exemplo),
      howToApply: lista(t.como_aplicar),
      expectedResult: texto(t.resultado_esperado),
    })),
    competencies: doTipo('competencia').map((c) => ({
      id: c.id,
      name: c.nome,
      halfLife: texto(c.meiaVida),
      study: texto(c.estudo),
      items: (Array.isArray(c.itens) ? (c.itens as Dados[]) : []).map((i) => ({ name: texto(i.nome), detail: texto(i.detalhe) })),
    })),
    selfAssessment: competencias.autoavaliacao.map((a) => ({ area: a.nome, items: a.itens })),
    checklist: checklist.itens.map((i) => ({ id: i.id, domain: texto(i.dominio), title: texto(i.titulo), check: texto(i.verificacao), level: texto(i.nivel) })),
    context: doTipo('variavel')
      .filter((v) => v.contexto === true)
      .map((v) => ({ id: v.id, name: v.nome, description: texto(v.descricao), values: lista(v.valores) })),
    prices,
    // `pessoa-fisica` goes along with `freelance` for the sek-mcp versions up to 2.13, which only know the old name.
    toolSizes: Object.fromEntries(
      doTipo('ferramenta').flatMap((f) => {
        const portes = lista(f.porte);
        return portes.length ? [[f.id, portes.includes('freelance') ? [...portes, 'pessoa-fisica'] : portes]] : [];
      }),
    ),
    decision: { criteria: decisor.criterios, weights: decisor.pesos },
  });
}
