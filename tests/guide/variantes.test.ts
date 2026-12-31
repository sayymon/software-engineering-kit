// SPDX-License-Identifier: MIT
// Variants of the real guide (spec variantes-e-fluxos-3d): the combinations of the axes of each demand (all of them, or pairs and a sample when they are too many), the two cases of the
// exercise (modelo-de-trabalho.md), and one planted defect per rule of the validator.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { guideDir, loadGuideDoc } from '@lib/flows/guide';
import { validateGuide } from '@lib/flows/guide/validate';
import { aplicarVariantes, contarVariantes, type EixoDeVariante, type Escolhas, type FluxoBase, type RegraDeConflito } from '@lib/flows/variantes';
import { fontesDasVariantes } from '../../tools/validate/checks/flows';
import { root, type D } from './support/expected';

const doc = loadGuideDoc(guideDir(`${root}content`)) as D;
const schema = JSON.parse(readFileSync(`${root}schema/flows.schema.json`, 'utf8'));
const eixosDe = (demanda: string): EixoDeVariante[] =>
  doc.demandas.find((d: D) => d.id === demanda).eixos_aceitos.map((id: string) => doc.eixos_de_variante.find((e: D) => e.id === id));
const aplicar = (id: string, demanda: Escolhas) =>
  aplicarVariantes(doc as unknown as FluxoBase, id, eixosDe(id), doc.conflitos_de_variantes as RegraDeConflito[], { demanda });
const rodar = (demanda: Escolhas) => aplicar('feature', demanda);

/** Every way to answer an axis, no answer included. */
const respostas = (e: EixoDeVariante): string[][] =>
  e.selecao === 'uma'
    ? [[], ...e.opcoes.map((o) => [o.id])]
    : Array.from({ length: 2 ** e.opcoes.length }, (_, b) => e.opcoes.filter((_o, i) => (b >> i) & 1).map((o) => o.id));

/** Above this, every combination takes minutes: the test runs every pair of answers, plus a fixed sample of whole sets of choices. */
const LISTA_COMPLETA_ATE = 5000;
const AMOSTRA = 1500;

/** Every pair of answers of two axes, everything chosen at once, and `AMOSTRA` whole sets drawn with a fixed seed. */
function combinacoesPorPares(eixos: EixoDeVariante[]): Record<string, string[]>[] {
  const pares = eixos.flatMap((a, i) =>
    eixos.slice(i + 1).flatMap((b) => respostas(a).flatMap((ra) => respostas(b).map((rb) => ({ [a.id]: ra, [b.id]: rb })))),
  );
  const tudo = Object.fromEntries(eixos.map((e) => [e.id, respostas(e).at(-1) as string[]]));
  let semente = 1;
  const sorteio = (n: number): number => {
    semente = (semente * 48271) % 2147483647;
    return semente % n;
  };
  const amostra = Array.from({ length: AMOSTRA }, () => Object.fromEntries(eixos.map((e) => [e.id, respostas(e)[sorteio(respostas(e).length)]])));
  return [...pares, tudo, ...amostra];
}

function combinacoesDe(eixos: EixoDeVariante[]): Record<string, string[]>[] {
  const total = eixos.reduce((n, e) => n * respostas(e).length, 1);
  if (total > LISTA_COMPLETA_ATE) return combinacoesPorPares(eixos);
  return eixos.reduce<Record<string, string[]>[]>((acc, e) => acc.flatMap((c) => respostas(e).map((r) => ({ ...c, [e.id]: r }))), [{}]);
}

describe('the combinations of the axes of a demand', () => {
  it.each([
    ['feature', 4696, 116, 141],
    ['bug', 1152, 76, 81],
    ['incidente', 1920, 57, 60],
    ['seguranca', 1920, 56, 57],
    ['migracao', 1536, 56, 69],
    ['divida_tecnica', 128, 48, 60],
    ['chore', 128, 31, 43],
    ['infraestrutura', 4, 48, 60],
    ['teste_qa', 384, 35, 47],
    ['descontinuacao', 512, 37, 49],
    ['spike', 384, 14, 14],
    ['documentacao', 20, 13, 13],
    ['proposta', 15, 17, 17],
    ['sustentacao_de_produto', 15, 20, 20],
    ['formacao_de_time', 16, 16, 16],
    ['apresentacao', 4, 20, 20],
  ])('%s reaches the outcome, keeps the protected steps and has a rule for every conflict', (id, quantas, menor, maior) => {
    // A demand without a reviewed main outcome has to keep every end it had without variants.
    const desfecho = doc.demandas.find((d: D) => d.id === id).desfecho_principal;
    const fins: string[] = desfecho ? [desfecho] : [...aplicar(id, {}).fins];
    expect(fins.length).toBeGreaterThan(0);
    const combinacoes = combinacoesDe(eixosDe(id));
    const protegidos = doc.decisoes.filter((n: D) => n.indispensavel).map((n: D) => n.id);
    const tamanhos: number[] = [];
    const problemas = combinacoes.flatMap((c) => {
      const r = aplicar(id, c);
      tamanhos.push(r.ficam.size);
      const falhas = [
        ...fins.filter((f) => !r.fins.has(f)).map((f) => `sem ${f}`),
        ...protegidos.filter((p: string) => r.base.has(p) && !r.ficam.has(p)),
        ...r.conflitos.filter((x) => x.regra === undefined).map((x) => `${x.tipo} em ${x.passo}`),
      ];
      return falhas.map((f) => `${JSON.stringify(c)}: ${f}`);
    });
    expect(problemas).toEqual([]);
    expect(combinacoes).toHaveLength(quantas);
    expect([Math.min(...tamanhos), Math.max(...tamanhos)]).toEqual([menor, maior]);
  });
});

describe('axes of a single demand', () => {
  it.each([
    ['feature', 'ponto_de_partida'],
    ['feature', 'alcance'],
    ['feature', 'natureza_da_mudanca'],
    ['feature', 'tipo_de_dado'],
    ['feature', 'exposicao_e_acesso'],
    ['feature', 'requisito_nao_funcional'],
    ['feature', 'requisito_funcional'],
    ['bug', 'origem_do_defeito'],
    ['incidente', 'plantao'],
    ['seguranca', 'origem_da_falha'],
    ['migracao', 'tipo_de_migracao'],
    ['descontinuacao', 'quem_consome'],
    ['documentacao', 'publico_do_documento'],
    ['proposta', 'forma_de_cobranca'],
    ['sustentacao_de_produto', 'plantao'],
    ['formacao_de_time', 'onde_o_time_trabalha'],
    ['apresentacao', 'formato_da_apresentacao'],
  ])('every option of %s:%s changes something the person sees', (demanda, eixo) => {
    const mudos = eixosDe(demanda)
      .find((e) => e.id === eixo)!
      .opcoes.filter((o) => {
        const r = aplicar(demanda, { [eixo]: [o.id] });
        return !r.saem.size && !r.complementos.size && !r.mudancas.size;
      });
    expect(mudos.map((o) => o.id)).toEqual([]);
  });
  it('on-call: one kind of on-call leaves only its own way to take command', () => {
    const r = aplicar('incidente', { plantao: ['segue_o_sol'] });
    expect([...r.saem.keys()]).toEqual(['inc_cmd_t2', 'inc_cmd_t3', 'inc_cmd_t4']);
    expect(r.preenchidas).toEqual({ modelo_de_plantao: 'follow_the_sun', tem_oncall: 'sim' });
  });
});

describe('bug', () => {
  it('found before release: no incident, no revert and no hotfix, even on mobile', () => {
    const r = aplicar('bug', { origem_do_defeito: ['antes_de_publicar'], camada: ['mobile'] });
    expect([...r.saem.keys()].sort()).toEqual(['bug_tri_g4', 'bug_tri_t3', 'bug_tri_t5', 'bug_tri_t6', 'bug_tri_t9']);
    expect(r.conflitos.map((c) => [c.passo, c.regra])).toEqual([
      ['bug_tri_t9', 'antes_de_publicar_e_volta_no_mobile'],
      ['bug_tri_t6', 'antes_de_publicar_e_hotfix_no_mobile'],
    ]);
  });
});

describe('who approves', () => {
  it('regulated data and payment ask for security once, with both origins, also with agents reviewing first', () => {
    const escolha = { tipo_de_dado: ['dado_regulado'], exposicao_e_acesso: ['pagamento'] };
    const origens = ['tipo_de_dado:dado_regulado', 'exposicao_e_acesso:pagamento'];
    expect(rodar(escolha).mudancas.get('com_rev_g1')).toMatchObject([{ aprova: 'seguranca', origens }]);
    const comAgentes = rodar({ ...escolha, modo_ia: ['agent_driven'] }).mudancas.get('com_rev_g1');
    expect(comAgentes).toMatchObject([{ aprova: 'seguranca', origens: ['modo_ia:agent_driven', ...origens] }]);
  });
});

describe('feature, axis by axis', () => {
  it.each([
    ['sem agentes', { modo_ia: ['sem_agentes'] }, 19],
    ['assistida', { modo_ia: ['assistida'] }, 11],
    ['agent driven', { modo_ia: ['agent_driven'] }, 0],
    ['sem IA', { ia_produto: ['sem_ia'] }, 4],
    ['front', { camada: ['front'] }, 1],
    ['back', { camada: ['back'] }, 2],
    ['front e back', { camada: ['front', 'back'] }, 0],
    ['projeto novo', { ponto_de_partida: ['projeto_novo'] }, 0],
    ['internacional', { alcance: ['internacional'] }, 0],
  ])('%s drops %#', (_nome, escolha, saem) => {
    expect(rodar(escolha as Escolhas).saem.size).toBe(saem);
  });

  it('case 1 of the exercise: 126 steps, with the count per lane', () => {
    const r = rodar({ modo_ia: ['assistida'], camada: ['back', 'mobile'], ia_produto: ['sem_ia'] });
    expect(r.ficam.size).toBe(126);
    const c = contarVariantes(doc as unknown as FluxoBase, r);
    expect(c.get('feat_spc')).toEqual({ mais: 2, menos: 1, mudam: 0 });
    expect(c.get('com_exe')).toEqual({ mais: 1, menos: 4, mudam: 0 });
    expect(c.get('com_etg')).toEqual({ mais: 0, menos: 0, mudam: 2 });
  });

  it('case 2 of the exercise: 130 steps', () => {
    expect(rodar({ modo_ia: ['assistida'], camada: ['front', 'back'], ia_produto: ['com_ia'] }).ficam.size).toBe(130);
  });

  it('fills the variable the guide already has', () => {
    expect(rodar({ ia_produto: ['com_ia'] }).preenchidas).toEqual({ usa_ia: 'sim' });
    expect(rodar({ ponto_de_partida: ['projeto_novo'] }).preenchidas).toEqual({ ponto_de_partida: 'projeto_novo' });
  });
});

describe('planted defects', () => {
  const eixo = (d: D, id: string) => d.eixos_de_variante.find((e: D) => e.id === id);
  const opcao = (d: D, e: string, o: string) => eixo(d, e).opcoes.find((x: D) => x.id === o);
  const m = { motivo: 'Teste.', fontes: ['tec_evals'] };
  const casos: Array<[string, (d: D) => void]> = [
    ['REF_QUEBRADA', (d) => opcao(d, 'camada', 'back').deltas.push({ precisa: 'feat_spc_t99', ...m })],
    ['REF_QUEBRADA', (d) => (d.conflitos_de_variantes[0].opcoes[0] = 'modo_ia:nenhuma')],
    ['REF_QUEBRADA', (d) => (d.demandas.find((x: D) => x.id === 'bug').eixos_aceitos = ['nao_existe'])],
    ['REF_QUEBRADA', (d) => (opcao(d, 'camada', 'dados').deltas.find((x: D) => x.papel).papel = 'ninguem')],
    ['ID_DUPLICADO', (d) => eixo(d, 'camada').opcoes.push(structuredClone(opcao(d, 'camada', 'back')))],
    ['VARIANTE_VALOR_INVALIDO', (d) => (opcao(d, 'ia_produto', 'com_ia').preenche.usa_ia = 'talvez')],
    ['VARIANTE_OPERACAO', (d) => opcao(d, 'camada', 'back').deltas.push({ responde: 'feat_spc_t4', segue_por: 'feat_spc_t5', ...m })],
    ['VARIANTE_SEM_SAIDA', (d) => (opcao(d, 'camada', 'back').deltas[0].segue_por = 'feat_spc_t4')],
    ['VARIANTE_DE_INDISPENSAVEL', (d) => (d.decisoes.find((n: D) => n.id === 'com_evl_t1').indispensavel = 'Protege.')],
    [
      'VARIANTE_SEM_FIM',
      (d) => {
        // Only this axis of the feature: the same cut also takes out steps that other axes and demands use.
        for (const x of d.demandas) {
          if (x.id === 'feature') x.eixos_aceitos = ['ia_produto'];
          else delete x.eixos_aceitos;
        }
        opcao(d, 'ia_produto', 'sem_ia').deltas.push({ responde: 'com_mon_g1', segue_por: 'com_mon_t2', ...m });
      },
    ],
    ['VARIANTE_ARTEFATO_SEM_ORIGEM', (d) => delete opcao(d, 'camada', 'front').deltas.find((x: D) => x.remove).no_lugar],
    ['VARIANTE_CONFLITO_SEM_REGRA', (d) => d.conflitos_de_variantes.pop()],
    ['VARIANTE_CONFLITO_SEM_REGRA', (d) => opcao(d, 'modo_ia', 'agent_driven').deltas.push({ precisa: 'com_evl_t1', ...m })],
    ['SCHEMA', (d) => (opcao(d, 'camada', 'back').deltas[0].fontes = [])],
    ['SCHEMA', (d) => opcao(d, 'camada', 'back').deltas.push({ complementa: 'feat_spc_t4', texto: 'sem item', ...m })],
  ];
  it('lists every cited source with where it is', () => {
    const fontes = fontesDasVariantes(doc);
    expect(fontes).toContainEqual({ onde: 'variant camada:back', fonte: 'tec_contract_testing' });
    expect(fontes).toContainEqual({ onde: 'variant conflict agentes_e_dados', fonte: 'tec_matriz_de_alocacao' });
  });
  it('the real document has no issue', () => {
    expect(validateGuide(structuredClone(doc), schema)).toEqual([]);
  });
  it.each(casos)('%s (case %#)', (codigo, plantar) => {
    const copia = structuredClone(doc);
    plantar(copia);
    expect([...new Set(validateGuide(copia, schema).map((p) => p.code))]).toEqual([codigo]);
  });
});
