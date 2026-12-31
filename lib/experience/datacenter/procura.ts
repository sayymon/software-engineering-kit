// SPDX-License-Identifier: MIT
// What the person asks the bot at the counter -> places of the data center. It runs in the browser: the text never leaves it. Racks
// are found by name, description and other names; items by the index the SEK AI Bot already has. Pure.
import type { ItemDoGuia } from '../../common/guia/busca';
import { normalizar, palavras } from '../../common/guia/texto';
import { chaveDoTipo, ESTANTE_DO_TIPO, RACK_DO_TIPO, type SalaId } from './salas';

export interface RackProcurado {
  sala: SalaId;
  id: string;
  chave: string;
  nome: string;
  descricao: string;
}
export interface Achado {
  sala: SalaId;
  rack: string;
  item?: string;
  nome: string;
}

/** Other names people use for a category, in both languages. */
const APELIDOS: Readonly<Record<string, string>> = {
  vector_store: 'banco vetorial vetores embeddings busca semantica vector database',
  banco_relacional: 'sql relational mysql postgres',
  gerenciamento_de_segredos: 'segredo senha chave credencial token hashicorp vault secrets',
  senhas_segredos: 'gerenciador senha password manager',
  autenticacao_identidade: 'login sso oauth acesso usuario identity',
  seguranca_codigo: 'sast vulnerabilidade appsec security',
  mensageria_streaming: 'fila mensagem evento kafka queue messaging',
  filas_jobs_background: 'fila tarefa segundo plano queue worker job',
  ci_cd_deploy: 'pipeline entrega deploy publicar esteira',
  containers_orquestracao: 'docker kubernetes k8s container',
  infraestrutura_como_codigo: 'terraform iac infra',
  observabilidade_apm: 'monitorar metrica trace log monitoring',
  agente_codigo: 'programar codigo assistente coding agent ia',
  framework_agentes: 'agente ia multiagente agent',
  frameworks_testes: 'teste testing unitario',
  dns_dominios: 'dominio domain',
};

/** Same word, or one that starts with the other: "vetor" finds "vetorial". */
const igual = (a: string, b: string): boolean => a === b || (Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a)));

export function procurar(texto: string, racks: readonly RackProcurado[], itens: readonly ItemDoGuia[] = [], limite = 4): Achado[] {
  const termos = [...new Set(palavras(texto))];
  if (!termos.length) return [];
  const alvo = normalizar(texto);
  const docs = racks.map((r) => ({ r, nome: palavras(r.nome), outros: palavras(APELIDOS[r.chave] ?? ''), descricao: palavras(r.descricao) }));
  const peso = (d: (typeof docs)[number], t: string): number =>
    d.nome.some((p) => igual(p, t)) ? 4 : d.outros.some((p) => igual(p, t)) ? 3 : d.descricao.some((p) => igual(p, t)) ? 1 : 0;
  const raro = new Map(termos.map((t) => [t, Math.log(1 + docs.length / (1 + docs.filter((d) => peso(d, t)).length))]));
  const achados: Array<{ a: Achado; n: number }> = [];
  const chaves = new Set<string>();
  for (const { d, n } of docs.map((d) => ({ d, n: termos.reduce((s, t) => s + peso(d, t) * raro.get(t)!, 0) })).sort((x, y) => y.n - x.n)) {
    // A category split into numbered racks is one answer.
    if (n <= 0 || chaves.has(d.r.chave)) continue;
    chaves.add(d.r.chave);
    achados.push({ a: { sala: d.r.sala, rack: d.r.id, nome: d.r.nome }, n });
  }
  const porChave = new Map<string, RackProcurado>();
  for (const r of racks) if (!porChave.has(r.chave)) porChave.set(r.chave, r);
  for (const i of itens) {
    const nome = palavras(i.nome);
    const n = normalizar(i.nome);
    const exato = n.length > 2 && ` ${alvo.replace(/[^\p{L}\p{N}+#.]+/gu, ' ')} `.includes(` ${n} `);
    const iguais = termos.filter((t) => nome.includes(t)).length;
    if (!exato && iguais < Math.max(1, nome.length)) continue;
    const rack = Object.hasOwn(ESTANTE_DO_TIPO, i.tipo)
      ? porChave.get(chaveDoTipo(i.tipo))
      : Object.hasOwn(RACK_DO_TIPO, i.tipo)
        ? (i.categorias.map((c) => porChave.get(c)).find(Boolean) ?? porChave.get(chaveDoTipo(i.tipo)))
        : undefined;
    // The key, not the numbered rack: the address finds which one has the item.
    if (rack) achados.push({ a: { sala: rack.sala, rack: rack.chave, item: i.id, nome: i.nome }, n: exato ? 100 + i.ref / 1000 : 12 });
  }
  return achados
    .sort((x, y) => y.n - x.n)
    .slice(0, limite)
    .map((x) => x.a);
}
