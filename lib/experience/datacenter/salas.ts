// SPDX-License-Identifier: MIT
// Rooms of the data center (spec catalogo-data-center-3d, Requirement 3). One map says where each item of the catalog lives; the
// list, the scene and the bot read it. The room comes from the pt-BR group of the category, with exceptions by id, so a new
// category is born with a room. Pure: it runs in the build and in the browser.

/** Display order of the reception. */
export const SALAS = ['coworking', 'biblioteca', 'aprendizagem', 'ia', 'servidores', 'armazenamento', 'redes', 'nuvem', 'cofre', 'estudio', 'bancada'] as const;
export type SalaId = (typeof SALAS)[number];

/** Group of the category (always the pt-BR text) -> room. `npm run validate` fails when a group is missing here. */
export const SALA_DO_GRUPO: Readonly<Record<string, SalaId>> = {
  'Desenvolvimento e entrega': 'coworking',
  'Frameworks por camada': 'coworking',
  Bibliotecas: 'coworking',
  'Sites úteis': 'aprendizagem',
  'Repositórios GitHub': 'aprendizagem',
  'Agentes, automação e integrações': 'ia',
  'IA aplicada (modelos, RAG, evals)': 'ia',
  'Servidores MCP': 'ia',
  Skills: 'ia',
  'IA no dia a dia': 'ia',
  'SaaS e plataformas de negócio': 'servidores',
  'Dados e bancos': 'armazenamento',
  'Nuvem e PaaS': 'nuvem',
  'Criação e mídia': 'estudio',
  'Aplicativos por dispositivo': 'bancada',
  'Dispositivos inteligentes': 'bancada',
};

/** Categories that do not follow their group, by room. */
export const EXCECOES: Readonly<Partial<Record<SalaId, readonly string[]>>> = {
  redes: [
    'gateway_api_service_mesh',
    'malha_de_servicos',
    'mensageria_streaming',
    'cdn_distribuicao_conteudo',
    'dns_dominios',
    'clientes_http_api',
    'filas_jobs_background',
    'comunicacao_equipe',
    'email_transacional_marketing',
    'depuracao_de_rede',
  ],
  armazenamento: ['vector_store', 'objetos_cdn', 'orm_acesso_dados'],
  nuvem: ['infraestrutura_como_codigo', 'containers_orquestracao', 'ci_cd_deploy'],
  cofre: [
    'seguranca_codigo',
    'seguranca_nuvem',
    'seguranca_ofensiva',
    'osint_recon',
    'sca_resposta_cve',
    'engenharia_reversa_ferramentas',
    'deteccao_de_segredos',
    'gerenciamento_de_segredos',
    'senhas_segredos',
    'autenticacao_identidade',
    'autenticacao_autorizacao_libs',
    'gestao_privacidade',
    'skills_seguranca',
    'guardrails_seguranca_llm',
    'labs_ctf',
  ],
};
const SALA_DA_EXCECAO = new Map(Object.entries(EXCECOES).flatMap(([sala, ids]) => ids.map((id) => [id, sala as SalaId] as const)));

/** Tipos with a shelf of their own, even when the note names a category: a concept is a book, not a drive in a database rack. */
export const ESTANTE_DO_TIPO: Readonly<Record<string, SalaId>> = {
  padrao: 'biblioteca',
  antipadrao: 'biblioteca',
  tecnica: 'biblioteca',
  abordagem: 'biblioteca',
  algoritmo: 'biblioteca',
  'estrutura-de-dados': 'biblioteca',
  licenca: 'biblioteca',
  'guia-pratico': 'aprendizagem',
  stack: 'coworking',
};
/** Tipos that live in the racks of their categories, and the room of the ones without a category. */
export const RACK_DO_TIPO: Readonly<Record<string, SalaId>> = { ferramenta: 'coworking', modelo: 'ia', benchmark: 'ia', skill: 'ia' };

/** More items than this split the category into more than one rack. */
export const POR_RACK = 40;

/** Room of a category, or undefined when its group has none. `grupo` is the pt-BR text. */
export function salaDaCategoria(id: string, grupo: string): SalaId | undefined {
  return SALA_DA_EXCECAO.get(id) ?? (Object.hasOwn(SALA_DO_GRUPO, grupo) ? SALA_DO_GRUPO[grupo] : undefined);
}

/**
 * First place of an item: the shelf of its tipo, or the rack of its first category. Undefined when the tipo has no place in the
 * data center (company, use case, feature, map, source, demand, journey).
 */
export function lugarDoItem(
  tipo: string,
  categorias: readonly string[],
  grupoDa: (categoria: string) => string | undefined,
): { sala: SalaId; chave: string } | undefined {
  if (Object.hasOwn(ESTANTE_DO_TIPO, tipo)) return { sala: ESTANTE_DO_TIPO[tipo]!, chave: chaveDoTipo(tipo) };
  if (!Object.hasOwn(RACK_DO_TIPO, tipo)) return undefined;
  for (const c of categorias) {
    const sala = salaDaCategoria(c, grupoDa(c) ?? '');
    if (sala) return { sala, chave: c };
  }
  return { sala: RACK_DO_TIPO[tipo]!, chave: chaveDoTipo(tipo) };
}

/** Key of the shelf of a tipo. Category ids have no hyphen, so the two never collide. */
export const chaveDoTipo = (tipo: string): string => `tipo-${tipo}`;

/** What breaks the map: a group without a room, and an exception for a category that is gone or that is in two rooms. */
export function problemasDoMapa(categorias: readonly { id: string; grupo: string }[]): string[] {
  const ids = new Set(categorias.map((c) => c.id));
  const grupos = [...new Set(categorias.map((c) => c.grupo))].filter((g) => !Object.hasOwn(SALA_DO_GRUPO, g));
  const excecoes = Object.values(EXCECOES).flat();
  return [
    ...grupos.map((g) => `o grupo "${g}" não tem sala: declare em SALA_DO_GRUPO (lib/experience/datacenter/salas.ts)`),
    ...excecoes.filter((id) => !ids.has(id)).map((id) => `a exceção "${id}" não é uma categoria do catálogo`),
    ...excecoes.filter((id, i) => excecoes.indexOf(id) !== i).map((id) => `a exceção "${id}" está em mais de uma sala`),
  ];
}
