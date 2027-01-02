// SPDX-License-Identifier: MIT
// Every item with an editorial state, with what keeps it in `rascunho`, how much the flows, stacks and guides use it, and the role that
// should review it (spec sessao-editorial, Requirements 1 and 5.3).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { estadoEditorial, falhasDePublicacao, temEstadoEditorial, type ContextoEditorial, type EstadoEditorial, type Falha } from '@lib/common/editorial';
import { SiteIndex, type LoadedEntity } from '@lib/kit';
import { buscadorDeNomes } from '../relatorio-nivel/nomes';
import { TIPOS_ABSTRATOS } from '../validate/checks/nivel';
import type { Context } from '../validate/types';

export interface ItemMedido {
  id: string;
  tipo: string;
  pasta: string;
  status: EstadoEditorial;
  referencias: number;
  papelSugerido: string;
  falhas: Falha[];
}

type Parte = { papel?: string; tecnicas?: unknown[]; saidas?: unknown[] };
/** Bare id, wikilink or `{ tecnica: id }`. */
const idDe = (v: unknown): string => {
  const alvo = v && typeof v === 'object' ? (v as { tecnica?: unknown }).tecnica : v;
  return String(alvo).replace(/^\[\[|(?:\|.*)?\]\]$/g, '');
};

/** Owner of the notes no flow uses, by folder prefix. The first match holds. */
const DONO_DA_PASTA: ReadonlyArray<readonly [string, string]> = [
  ['fundamentals/security', 'seguranca'],
  ['fundamentals/seguranca', 'seguranca'],
  ['fundamentals/licenses', 'seguranca'],
  ['fundamentals/data-structures', 'dev'],
  ['fundamentals/data', 'engenheiro_de_dados'],
  ['fundamentals/storage', 'engenheiro_de_dados'],
  ['fundamentals/ai', 'engenheiro_de_ia'],
  ['fundamentals/mlops', 'engenheiro_de_ia'],
  ['ai/', 'engenheiro_de_ia'],
  ['fundamentals/reliability', 'sre'],
  ['fundamentals/finops', 'devops'],
  ['fundamentals/platform-engineering', 'devops'],
  ['fundamentals/version-control', 'dev'],
  ['fundamentals/algorithms', 'dev'],
  ['fundamentals/complexity', 'dev'],
  ['fundamentals/concurrency', 'dev'],
  ['fundamentals/operating-systems', 'dev'],
  ['fundamentals/code-quality', 'dev'],
  ['fundamentals/programming', 'dev'],
  ['fundamentals/testing', 'qa'],
  ['fundamentals/accessibility', 'designer'],
  ['fundamentals/product', 'pm'],
  ['guides', 'tech_lead'],
];

const USAM = new Set(['demanda', 'raia', 'tarefa', 'decisao', 'no', 'rito', 'stack', 'guia-pratico', 'jornada']);

/** Names that are also ordinary words in Portuguese or in the trade: "Tempo médio", "Meta", "tracing". */
const PALAVRAS_COMUNS = new Set(['Tempo', 'Meta', 'tracing']);

/** The labels belong to the site, not to the content being checked. */
const ROTULOS = fileURLToPath(new URL('../../site/src/common/i18n/pt-BR.json', import.meta.url));

export function contextoEditorial(entidades: LoadedEntity[], partes: readonly Parte[], hoje: string): ContextoEditorial {
  const rotulos = JSON.parse(readFileSync(ROTULOS, 'utf8')) as Record<string, string>;
  const nomes = buscadorDeNomes(entidades, new Set(['ferramenta', 'modelo', 'empresa']));
  const linguagens = new Set(
    entidades
      .filter((e) => e.tipo === 'ferramenta' && ((e.data.categorias ?? []) as unknown[]).some((c) => idDe(c) === 'linguagens_programacao'))
      .flatMap((e) => [e.data.nome, ...((e.data.aliases ?? []) as unknown[])].map(String)),
  );
  const variacoes = new Set(
    entidades.filter((e) => e.tipo === 'caso-de-uso').flatMap((e) => ((e.data.variacoes ?? []) as Array<{ id?: string }>).map((v) => String(v.id))),
  );
  const catalogo = new Map(entidades.filter((e) => e.tipo === 'fonte-guia').map((e) => [e.id, e.data as { id: string }]));
  const entregues = new Set(partes.filter((p) => p.papel).flatMap((p) => (p.saidas ?? []).map(idDe)));
  return {
    hoje,
    nomesConcretos: (texto) => [...new Set(nomes(texto).map((n) => n.nome))].filter((n) => !PALAVRAS_COMUNS.has(n)),
    ehLinguagem: (nome) => linguagens.has(nome),
    temRotulo: (campo, valor) => `v.${campo}.${valor}` in rotulos,
    variacaoExiste: (id) => variacoes.has(id),
    artefatoTemDono: (id) => entregues.has(id),
    abstrato: (tipo) => TIPOS_ABSTRATOS.has(tipo),
    fonteDoCatalogo: (id) => catalogo.get(id),
  };
}

export function medirEditorial(ctx: Context, hoje = new Date().toISOString().slice(0, 10)): ItemMedido[] {
  const { entities } = ctx.source();
  const partes: Parte[] = entities.filter((e) => ['tarefa', 'decisao', 'no', 'subtarefa'].includes(e.tipo)).map((e) => e.data as Parte);
  const contexto = contextoEditorial(entities, partes, hoje);
  const indice = new SiteIndex('pt-BR', entities);
  // Roles by the id of the guide: a page whose id was taken by another note carries a suffix.
  const papeis = new Set(entities.filter((e) => e.tipo === 'papel').map((e) => e.id.replace(/_papel$/, '')));

  const votos = new Map<string, Map<string, number>>();
  for (const p of partes)
    if (p.papel)
      for (const id of new Set([...(p.tecnicas ?? []), ...(p.saidas ?? [])].map(idDe))) {
        const doItem = votos.get(id) ?? votos.set(id, new Map()).get(id)!;
        const papel = idDe(p.papel);
        doItem.set(papel, (doItem.get(papel) ?? 0) + 1);
      }
  const revisor = (e: LoadedEntity): string => {
    // The model of the kit: no step produces it, and some roles have no agent to review themselves.
    if (e.tipo === 'papel' || e.tipo === 'demanda') return 'tech_lead';
    const maisFrequente = [...(votos.get(e.id) ?? [])].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
    const papel = maisFrequente ?? DONO_DA_PASTA.find(([pasta]) => e.relPath.startsWith(pasta))?.[1] ?? 'arquiteto';
    if (papeis.size && !papeis.has(papel)) throw new Error(`papel revisor desconhecido: ${papel} (${e.id})`);
    return papel;
  };

  return entities
    .filter((e) => temEstadoEditorial(e.tipo))
    .map((e) => ({
      id: e.id,
      tipo: e.tipo,
      pasta: e.relPath.split('/').slice(0, 2).join('/'),
      status: estadoEditorial(e),
      referencias: indice.inbound(e.id).filter((i) => USAM.has(i.page.tipo)).length,
      papelSugerido: revisor(e),
      falhas: falhasDePublicacao(e, contexto),
    }))
    .sort((a, b) => b.referencias - a.referencias || a.id.localeCompare(b.id));
}
