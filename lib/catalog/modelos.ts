// SPDX-License-Identifier: MIT
// One row per AI model, for the comparison page and `api/ai/modelos.json` (spec lacunas-por-papel, area of AI, IA1 and IA6).
// Pure: both outputs come from here, so they cannot drift apart. A missing value is null, never zero.
import { parseWikilinks } from '../common/wikilinks';
import type { SiteIndex } from '../common/content/site';
import type { ModeloComparado } from './api';
import type { Medicao } from './schema/medicoes';

/** A measurement counts for this many days, the same as a price. */
export const VALIDADE_EM_DIAS = 180;

export type OrigemDoResultado = 'independente' | 'fornecedor' | 'nao-verificado';

/** Independent only when whoever measured does not sell the model. */
export function origemDoResultado(r: { origem: string; quemMediu?: string }, empresa?: string): OrigemDoResultado {
  if (r.origem === 'autodeclarado-fornecedor') return 'fornecedor';
  if (r.quemMediu && empresa && r.quemMediu.toLowerCase() === empresa.toLowerCase()) return 'fornecedor';
  if (['terceiro-independente', 'leaderboard-oficial', 'tabela-oficial-benchmark'].includes(r.origem)) return 'independente';
  return r.origem === 'artigo' && r.quemMediu ? 'independente' : 'nao-verificado';
}

export const medicaoVencida = (data: string, hoje: Date): boolean => (hoje.getTime() - Date.parse(data)) / 86_400_000 > VALIDADE_EM_DIAS;

const numero = (v: unknown): number | null => (typeof v === 'number' ? v : null);
const lista = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
const ids = (v: unknown): string[] => lista(v).flatMap((x) => parseWikilinks(x).map((l) => l.id));
const endereco = (v: unknown): string | null => (typeof v === 'string' && /^https?:/.test(v) ? v : null);

type Bruto = Record<string, string | number | undefined>;

export function modelosComparados(index: SiteIndex, medicoes: Map<string, Medicao[]>, href: (rota: string) => string, hoje: Date): ModeloComparado[] {
  const doBenchmark = index.pages
    .filter((p) => p.tipo === 'benchmark')
    .flatMap((p) =>
      ((p.entity.data.resultados as Bruto[] | undefined) ?? [])
        .filter((r) => typeof r.valor === 'number')
        .map((r) => ({ p, r, modelo: ids([r.modelo])[0], casos: ids(p.entity.data.casosDeUso) })),
    );
  return index.pages
    .filter((p) => p.tipo === 'modelo')
    .map((p): ModeloComparado => {
      const d = p.entity.data;
      const idDaEmpresa = ids([d.empresa ?? ''])[0];
      const empresa = idDaEmpresa ? index.byId.get(idDaEmpresa) : undefined;
      return {
        id: p.id,
        nome: p.nome,
        url: href(p.route),
        empresa: empresa ? { id: empresa.id, nome: empresa.nome, url: href(empresa.route) } : null,
        estado: typeof d.status === 'string' ? d.status : null,
        preco: {
          entradaUSD: numero(d.precoEntradaUSD),
          saidaUSD: numero(d.precoSaidaUSD),
          cacheUSD: numero(d.precoCacheUSD),
          fonte: endereco(d.fontePreco),
          data: typeof d.dataVerificacao === 'string' ? d.dataVerificacao : null,
        },
        contextoTokens: numero(d.contextoTokens),
        saidaMaxTokens: numero(d.saidaMaxTokens),
        modalidades: { entrada: lista(d.modalidadesEntrada), saida: lista(d.modalidadesSaida) },
        disponibilidade: lista(d.disponibilidade),
        licenca: typeof d.licenca === 'string' ? d.licenca : null,
        casosDeUso: ids(d.casosDeUso),
        resultados: doBenchmark
          .filter((x) => x.modelo === p.id)
          .map(({ p: b, r, casos }) => ({
            benchmark: { id: b.id, nome: b.nome, url: href(b.route) },
            casosDeUso: casos,
            valor: r.valor as number,
            unidade: String(r.unidade ?? ''),
            origem: origemDoResultado({ origem: String(r.origem), quemMediu: r.quemMediu as string | undefined }, empresa?.nome),
            quemMediu: (r.quemMediu as string | undefined) ?? null,
            configuracao: (r.configuracao as string | undefined) ?? null,
            erroPadrao: numero(r.erroPadrao),
            medidoEm: (r.medidoEm as string | undefined) ?? null,
            fonte: endereco(r.fonte),
            data: String(r.data),
          })),
        latencia: (medicoes.get(p.id) ?? []).map((m) => ({
          provedor: m.provedor,
          ttftMs: m.ttftMs ?? null,
          tokensPorSegundo: m.tokensPorSegundo ?? null,
          percentil: m.percentil,
          metodo: m.metodo,
          quemMediu: m.quemMediu,
          licenca: m.licenca,
          fonte: m.fonte,
          data: m.data,
          vencida: medicaoVencida(m.data, hoje),
        })),
      };
    })
    .sort((a, b) => Number(a.estado !== 'ativo') - Number(b.estado !== 'ativo') || a.nome.localeCompare(b.nome, 'pt-BR'));
}
