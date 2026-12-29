// SPDX-License-Identifier: MIT
// Read-only measure of how prices are modeled and compared (spec precos-revisao-dos-mecanismos, Requirement 1). It changes no data:
// the same report runs before and after the change of the units.
import type { Plano } from '../schema/planos';
import { agruparPorPreco, classificar } from './classificacao-preco';

/** `\b` treats an accented letter as a border ("nó", "à parte"), so the words are closed by hand. */
const palavra = (fonte: string): RegExp => new RegExp(`(?<!\\p{L})(?:${fonte})(?!\\p{L})`, 'iu');

/** What the note of a plan says it charges for. The first match wins, so the narrower measures come first. */
export const MEDIDAS: ReadonlyArray<readonly [medida: string, padrao: RegExp]> = [
  ['host', palavra('(?:por|cada) (?:host|servidor|máquina)')],
  ['recurso', palavra('(?:por|cada) (?:recurso|cluster|instância|projeto|site|aplicação|web acl|zona|repositório|chave)|unidade base')],
  ['no', palavra('(?:por|cada) nó')],
  ['usuario', palavra('(?:por|cada) (?:usuário|assento|pessoa|desenvolvedor|colaborador|membro)')],
  ['consumo', palavra('dbu|por crédito|créditos? (?:de uso|usados?)')],
  [
    'evento',
    palavra(
      '(?:por|cada|mil|milhão de|milhões de) (?:\\d[\\d.]* ?(?:mil|milhões|milhão)? ?(?:de )?)?(?:eventos?|requisiç(?:ão|ões)|execuç(?:ão|ões)|mensagens?)',
    ),
  ],
  ['volume', palavra('por (?:gb|tb|gib|tib)')],
  ['minuto', palavra('por minuto')],
];

export const medidaDaObservacao = (observacao: string | undefined): string | undefined =>
  observacao === undefined ? undefined : MEDIDAS.find(([, padrao]) => padrao.test(observacao))?.[0];

const A_PARTE = palavra('à parte|cobrad[oa]s? (?:em )?separado|cobra ainda|não inclui');
const COMPONENTE = /armazenamento|tráfego|transferência|retenção|regras|requisições|operações|instâncias|computação|memória/i;
const CONTRATACAO_PAGA = new Set(['subscription', 'per-seat', 'api-pay-per-token', 'enterprise']);
/** What `faixaDePreco` of the catalog reads as free when the tool has no plan. */
const GRATIS_NA_FACETA = new Set(['free', 'open-source', 'gratuito']);
const LICENCA = /^https:\/\/(?:www\.)?(?:github\.com|api\.github\.com|raw\.githubusercontent\.com|huggingface\.co)\//;
/** The only units that a monthly range of the facet can compare. */
const PERIODOS = new Set(['mes', 'usuario-mes']);

export type ProdutoMedido = { id: string; modeloContratacao: string[] };
export type EntradaDosMecanismos = {
  planos: ReadonlyMap<string, Plano[]>;
  /** Tool notes, with the way each one is hired. */
  ferramentas: readonly ProdutoMedido[];
  /** Products of each category page, in the order of the page. */
  categorias: ReadonlyArray<{ id: string; produtos: string[] }>;
};

const pago = (p: Plano): boolean => p.cobranca !== 'gratuito';
const ids = (xs: Iterable<string>): string[] => [...new Set(xs)].sort();

export function medirMecanismos({ planos, ferramentas, categorias }: EntradaDosMecanismos) {
  const todos = [...planos].flatMap(([produto, lista]) => lista.map((plano) => ({ produto, plano })));
  const genericos = todos.filter(({ plano }) => plano.unidade === 'mes');
  const medidaDe = (p: Plano): string => medidaDaObservacao(p.observacao) ?? 'sem-medida';
  const escondidas = genericos.filter(({ plano }) => medidaDaObservacao(plano.observacao));
  const porMedida: Record<string, string[]> = {};
  for (const { produto, plano } of escondidas) (porMedida[medidaDe(plano)] ??= []).push(produto);

  const contratacaoPaga = (f: ProdutoMedido): boolean => f.modeloContratacao.some((m) => CONTRATACAO_PAGA.has(m));
  const soGratis = (id: string): boolean => (planos.get(id) ?? []).length > 0 && planos.get(id)!.every((p) => !pago(p));
  const gratuitas = ferramentas.filter((f) => soGratis(f.id));

  const grupos = categorias.map((c) => ({
    id: c.id,
    pago: agruparPorPreco(
      c.produtos.map((id) => ({ item: id, preco: classificar(planos.get(id)) })),
      (id) => id,
    ).pago,
  }));
  /** Measure of the plan that `classificar` picked for the ranking. */
  const medidaNoRanking = (id: string): string => {
    const menor = classificar(planos.get(id)).menor;
    const p = planos.get(id)?.find((x) => pago(x) && x.unidade === menor?.unidade && x.valorUSD === menor?.valorUSD);
    return p ? medidaDe(p) : 'sem-medida';
  };
  const mensais = grupos.flatMap((g) =>
    g.pago.filter((p) => p.unidade === 'mes' && p.itens.length > 1).map((p) => ({ id: g.id, itens: p.itens.map((i) => i.item) })),
  );

  const pagos = [...planos].filter(([, lista]) => classificar(lista).menor);
  const unidadesPagas = (lista: Plano[]): Set<string> => new Set(lista.filter((p) => pago(p) && p.valorUSD > 0).map((p) => p.unidade!));
  const aParte = todos.filter(({ plano }) => plano.observacao && A_PARTE.test(plano.observacao) && COMPONENTE.test(plano.observacao));
  const unicoPago = [...planos].filter(([, lista]) => lista.length === 1 && pago(lista[0]!));

  return {
    base: {
      produtos: planos.size,
      planos: todos.length,
      cobrancas: Object.fromEntries(
        ['gratuito', 'assinatura', 'por-uso', 'pagamento-unico'].map((c) => [c, todos.filter((t) => t.plano.cobranca === c).length]),
      ),
    },
    unidadeGenerica: {
      planos: genericos.length,
      semObservacao: {
        planos: genericos.filter((g) => !g.plano.observacao).length,
        produtos: ids(genericos.filter((g) => !g.plano.observacao).map((g) => g.produto)),
      },
      comMedidaNaObservacao: { planos: escondidas.length, produtos: ids(escondidas.map((g) => g.produto)) },
      porMedida: Object.fromEntries(Object.entries(porMedida).map(([m, xs]) => [m, ids(xs)])),
    },
    planoUnico: {
      produtos: [...planos.values()].filter((l) => l.length === 1).length,
      pago: ids(unicoPago.map(([id]) => id)),
      pagoSemNome: ids(unicoPago.filter(([, l]) => !l[0]!.nome).map(([id]) => id)),
      pagoAPartirDe: ids(unicoPago.filter(([, l]) => l[0]!.aPartirDe).map(([id]) => id)),
    },
    freemium: {
      soGratuitas: gratuitas.length,
      comContratacaoPaga: ids(gratuitas.filter(contratacaoPaga).map((f) => f.id)),
      semPlanoMasGratuitoNaFaceta: ids(
        ferramentas.filter((f) => !planos.has(f.id) && f.modeloContratacao.some((m) => GRATIS_NA_FACETA.has(m))).map((f) => f.id),
      ),
      soGratuitoComFonteDeLicenca: [...planos].filter(([id, l]) => soGratis(id) && l.every((p) => LICENCA.test(p.fonte))).length,
    },
    ranking: {
      categoriasMensaisComDoisOuMais: mensais.map((m) => m.id).sort(),
      categoriasQueMisturamMedidas: mensais
        .filter((m) => new Set(m.itens.map(medidaNoRanking)).size > 1)
        .map((m) => ({ categoria: m.id, itens: m.itens.map((i) => `${i} (${medidaNoRanking(i)})`) })),
      gruposDeUmItem: grupos.reduce((n, g) => n + g.pago.filter((p) => p.itens.length === 1).length, 0),
      categoriasComPago: grupos.filter((g) => g.pago.length > 0).length,
      pagosNaFaceta: pagos.length,
      facetaSemPeriodo: ids(
        pagos.filter(([, l]) => !PERIODOS.has(classificar(l).menor!.unidade) && !/ano$/.test(classificar(l).menor!.unidade)).map(([id]) => id),
      ),
      facetaAnual: ids(pagos.filter(([, l]) => /ano$/.test(classificar(l).menor!.unidade)).map(([id]) => id)),
      produtosComMaisDeUmaUnidade: ids([...planos].filter(([, l]) => unidadesPagas(l).size > 1).map(([id]) => id)),
    },
    custoAParte: { planos: aParte.length, produtos: ids(aParte.map((x) => x.produto)) },
  };
}

export type Mecanismos = ReturnType<typeof medirMecanismos>;
