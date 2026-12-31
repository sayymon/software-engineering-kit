// SPDX-License-Identifier: MIT
// Items of the kit: search by words and listing by type and subject. Pure: the index is given.
import { experiente, type Perfil } from './perfil';
import { normalizar, palavras } from './texto';

export interface ItemDoGuia {
  id: string;
  tipo: string;
  nome: string;
  url: string;
  resumo: string;
  /** Category ids of the note. */
  categorias: string[];
  /** Guide role ids declared by the note. */
  papeis: string[];
  /** `gof` for the classic design patterns. */
  grupos: string[];
  /** Links that point to the note: the most used comes first. It is not a measure of quality. */
  ref: number;
}

export interface Assunto {
  id: string;
  nome: string;
  fala: RegExp;
  categorias?: string[];
  grupo?: string;
  termos?: RegExp;
}

export const ASSUNTOS: readonly Assunto[] = [
  { id: 'gof', nome: 'GoF', fala: /\bgof\b|gang of four|design ?patt?erns?|padr(ao|oes) de projeto/, grupo: 'gof' },
  {
    id: 'ia',
    nome: 'IA',
    fala: /\bia\b|\bai\b|inteligencia artificial|\bllm|\bagentes?\b/,
    categorias: [
      'agente_codigo',
      'ide_ia',
      'framework_agentes',
      'orquestracao_llm',
      'rag_categoria',
      'modelo_de_embedding',
      'reranking',
      'memoria_de_agente',
      'evals_observabilidade',
    ],
    termos: /\bia\b|\bllm|agente|prompt/,
  },
  {
    id: 'observabilidade',
    nome: 'observabilidade',
    fala: /observabilidade|monitor|\blogs?\b/,
    categorias: ['observabilidade_apm', 'logs_estruturados'],
    termos: /observabilidade|monitora/,
  },
  { id: 'testes', nome: 'testes', fala: /\btestes?\b/, categorias: ['frameworks_testes', 'testes_qa'], termos: /\bteste/ },
  {
    id: 'seguranca',
    nome: 'segurança',
    fala: /seguranca|vulnerab|appsec/,
    categorias: [
      'seguranca_codigo',
      'sca_resposta_cve',
      'deteccao_de_segredos',
      'teste_dinamico_de_seguranca',
      'cadeia_de_suprimentos_sbom',
      'varredura_de_infraestrutura',
      'deteccao_em_execucao',
      'firewall_de_aplicacao_web',
      'seguranca_nuvem',
    ],
    termos: /seguranca|vulnerab/,
  },
  {
    id: 'nuvem',
    nome: 'nuvem',
    fala: /\bnuvem\b|\bcloud\b|\baws\b|azure|\bgcp\b/,
    categorias: ['containers_orquestracao', 'infraestrutura_como_codigo'],
    termos: /nuvem|cloud|\baws\b|azure/,
  },
  { id: 'arquitetura', nome: 'arquitetura', fala: /arquitetura|system design/, categorias: ['system_design_arquitetura'], termos: /arquitet|architect/ },
];

export interface AssuntoDaCategoria {
  id: string;
  nome: string;
  aliases: string[];
}

const escapar = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Subjects derived from the categories of the kit: the name and the aliases of a category are how a person names it. */
export function assuntosDasCategorias(categorias: readonly AssuntoDaCategoria[]): Assunto[] {
  return categorias.flatMap((c) => {
    const nomes = [c.nome, ...c.aliases].map((n) => normalizar(n).replace(/\s*\(.*\)/, '')).filter((n) => n.length >= 3);
    if (!nomes.length) return [];
    const alternativas = [...new Set(nomes)]
      .sort((a, b) => b.length - a.length)
      .map(escapar)
      .join('|');
    return [{ id: c.id, nome: c.nome, fala: new RegExp(`\\b(?:${alternativas})\\b`), categorias: [c.id], termos: new RegExp(`\\b(?:${alternativas})\\b`) }];
  });
}

export const assuntoPorId = (id: string | undefined, derivados: readonly Assunto[] = []): Assunto | undefined =>
  ASSUNTOS.find((a) => a.id === id) ?? derivados.find((a) => a.id === id);

const deEntrada = (i: ItemDoGuia): boolean => i.tipo === 'certificacao' && /practitioner|fundamental/.test(normalizar(i.nome));

/** Items of the given types and subject, the strongest match first. */
export function listar(
  indice: readonly ItemDoGuia[],
  tipos: readonly string[],
  assunto?: string,
  perfil: Perfil = {},
  derivados: readonly Assunto[] = [],
): ItemDoGuia[] {
  const a = assuntoPorId(assunto, derivados);
  const pontos = (i: ItemDoGuia): number => {
    if (!a) return 1;
    if (a.grupo) return i.grupos.includes(a.grupo) ? 1 : 0;
    const naCategoria = i.categorias.some((c) => a.categorias?.includes(c));
    if (a.termos?.test(normalizar(i.nome))) return naCategoria ? 4 : 3;
    if (naCategoria) return 2;
    return a.termos?.test(normalizar(i.resumo)) ? 1 : 0;
  };
  return indice
    .filter((i) => tipos.includes(i.tipo) && !(experiente(perfil) && deEntrada(i)))
    .map((i) => ({ i, n: pontos(i) + (pontos(i) > 0 && perfil.role && i.papeis.includes(perfil.role) ? 1 : 0) }))
    .filter((r) => r.n > 0)
    .sort((x, y) => y.n - x.n || y.i.ref - x.i.ref || x.i.nome.localeCompare(y.i.nome))
    .map((r) => r.i);
}

/** Free search by words, rare words weighing more and the name more than the summary. */
export function buscar(indice: readonly ItemDoGuia[], consulta: string, tipos: readonly string[], perfil: Perfil = {}, limite = 4): ItemDoGuia[] {
  const termos = [...new Set(palavras(consulta))];
  const docs = indice
    .filter((i) => tipos.includes(i.tipo) && !(experiente(perfil) && deEntrada(i)))
    .map((i) => ({
      i,
      nome: new Set(palavras(i.nome)),
      categorias: new Set(palavras(i.categorias.join(' ').replaceAll('_', ' '))),
      resumo: new Set(palavras(i.resumo)),
    }));
  const peso = (d: (typeof docs)[number], t: string): number => (d.categorias.has(t) ? 4 : d.nome.has(t) ? 3 : d.resumo.has(t) ? 1 : 0);
  const raridade = new Map(termos.map((t) => [t, Math.log(1 + docs.length / (1 + docs.filter((d) => peso(d, t) > 0).length))]));
  return docs
    .map((d) => ({ i: d.i, n: termos.reduce((n, t) => n + peso(d, t) * (raridade.get(t) ?? 0), 0) }))
    .filter((r) => r.n > 0)
    .sort((x, y) => y.n - x.n || y.i.ref - x.i.ref || x.i.nome.localeCompare(y.i.nome))
    .slice(0, limite)
    .map((r) => r.i);
}

/** The note named in "what is X?": by name, or by the word between parentheses ("Tarefa operacional (chore)"). */
export function notaPorNome(indice: readonly ItemDoGuia[], nome: string): ItemDoGuia | undefined {
  const alvo = normalizar(nome)
    .replace(/^(um|uma|o|a) /, '')
    .replace(/[?.!]+$/, '')
    .trim();
  if (!alvo) return undefined;
  const apelidos = (i: ItemDoGuia): string[] => [
    normalizar(i.nome),
    normalizar(i.nome).replace(/\s*\(.*\)/, ''),
    /\((.+)\)/.exec(normalizar(i.nome))?.[1] ?? '',
  ];
  return indice.filter((i) => apelidos(i).includes(alvo)).sort((a, b) => Number(!a.resumo) - Number(!b.resumo) || b.ref - a.ref)[0];
}
