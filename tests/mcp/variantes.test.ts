// SPDX-License-Identifier: MIT
// Variantes no guide_demand (spec variantes-e-fluxos-3d, tarefa 23): a cópia do cálculo é igual à fonte, e o guia da demanda diz o
// que saiu, entrou e mudou, com o motivo, inclusive nas raias comuns, usando os fluxos e os eixos reais do guia.
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { guideDemand } from '../../mcp/src/demand';
import type { Guide, Manifest } from '../../mcp/src/format';
import { lookup } from '../../mcp/src/index-search';
import { VARIANT, applyVariants } from '../../mcp/src/variants';
import { COPIA, copiaDasVariantes } from '../../tools/mcp/variantes';

const ler = (caminho: string) => parse(readFileSync(`content/guide/${caminho}`, 'utf8')) as Record<string, unknown>;
const pasta = readdirSync('content/guide/variantes').map((f) => ler(`variantes/${f}`));
const eixos = pasta.flatMap((d) => (d.eixos_de_variante ?? []) as unknown[]);
const conflitos = pasta.flatMap((d) => (d.conflitos_de_variantes ?? []) as unknown[]);

describe('cópia do cálculo', () => {
  it('é igual a lib/flows/variantes.ts (npm run mcp:variantes atualiza)', () => {
    expect(readFileSync(COPIA, 'utf8').replace(/\r\n/g, '\n')).toBe(copiaDasVariantes());
  });
});

describe('formato da escolha', () => {
  it('aceita eixo:opção e etapa@eixo:opção, e recusa o resto', () => {
    for (const v of ['modo_ia:sem_agentes', 'com_seg@modo_ia:sem_agentes']) expect(v).toMatch(VARIANT);
    for (const v of ['modo_ia', 'a:b:c', '../x:y', 'a:b c', '@a:b']) expect(v).not.toMatch(VARIANT);
  });
});

const EIXOS = [
  {
    id: 'modo',
    nome: 'Modo',
    pergunta: 'Como o time trabalha?',
    selecao: 'uma',
    opcoes: [
      {
        id: 'sem',
        nome: 'Sem agentes',
        descricao: 'Pessoas fazem tudo.',
        deltas: [
          { responde: 'x_g', segue_por: 'x_t2', motivo: 'Não há agente.', fontes: ['f1'] },
          { muda: 'x_t2', item: 'papel', texto: 'A pessoa de QA faz', papel: 'qa', motivo: 'Falta o agente.', fontes: ['f1'] },
          { complementa: 'c_t', item: 'tecnica', texto: 'Revisão em par', motivo: 'Dois olhares.', fontes: ['f1'] },
        ],
      },
      { id: 'com', nome: 'Com agentes', descricao: 'Agentes fazem.', deltas: [] },
    ],
  },
];
const FLUXO = {
  id: 'x',
  nome: 'Demanda X',
  raias: [{ id: 'x_orq', nome: 'Orquestração', demanda: 'x', orquestradora: true }],
  decisoes: [
    { id: 'x_s', raia: 'x_orq', tipo: 'inicio', rotulo: 'Início', proximo: [{ para: 'x_g' }] },
    {
      id: 'x_g',
      raia: 'x_orq',
      tipo: 'bifurcacao',
      rotulo: 'Há agente?',
      proximo: [
        { para: 'x_t1', condicao: 'sim' },
        { para: 'x_t2', condicao: 'não' },
      ],
    },
    { id: 'x_t1', raia: 'x_orq', tipo: 'tarefa', rotulo: 'Configurar o agente', proximo: [{ para: 'x_t2' }] },
    { id: 'x_t2', raia: 'x_orq', tipo: 'tarefa', rotulo: 'Testar', proximo: [{ para: 'x_c' }] },
    { id: 'x_c', raia: 'x_orq', tipo: 'chamada', rotulo: 'Revisar', raia_chamada: 'c_rev', retorno: 'x_e' },
    { id: 'x_e', raia: 'x_orq', tipo: 'fim', rotulo: 'Fim' },
  ],
  nos: [{ id: 'x_t2', raci: { R: ['dev'], A: ['pm'] } }],
  papeis: [
    { id: 'dev', nome: 'Dev' },
    { id: 'qa', nome: 'QA' },
  ],
  variantes: { eixos: EIXOS, conflitos: [] },
};
const COMUM = {
  id: 'comum',
  biblioteca: true,
  raias: [{ id: 'c_rev', nome: 'Revisão', demanda: 'comum' }],
  decisoes: [
    { id: 'c_s', raia: 'c_rev', tipo: 'inicio', rotulo: 'Início', proximo: [{ para: 'c_t' }] },
    { id: 'c_t', raia: 'c_rev', tipo: 'tarefa', rotulo: 'Ler a mudança', proximo: [{ para: 'c_e' }] },
    { id: 'c_e', raia: 'c_rev', tipo: 'fim', rotulo: 'Fim' },
  ],
};
const manifesto = { version: 'v1.0.0', generatedAt: '2026-12-29', site: 'https://exemplo.dev', repo: 'a/b', items: [], relations: [], files: [] };
const guia = { roles: [], prices: {}, toolSizes: {}, decision: { criteria: [], weights: {} } };
const guiar = (escolhas?: string[], fluxo: Record<string, unknown> = FLUXO, perfil = {}) =>
  guideDemand(fluxo, lookup(manifesto as unknown as Manifest), guia as unknown as Guide, perfil, escolhas, COMUM);

describe('guide_demand com variantes', () => {
  it('sem escolha, lista os eixos e o fluxo fica inteiro', () => {
    const r = guiar();
    expect(r.text).toContain('- Modo: Como o time trabalha? (one) modo:sem = Sem agentes. Pessoas fazem tudo.');
    expect(r.text).toContain('- Configurar o agente');
    expect(r.removed).toEqual([]);
  });

  it('o que saiu some dos passos e aparece com o motivo; o que entrou numa raia comum também', () => {
    const r = guiar(['modo:sem']);
    const [passos, mudou] = r.text.split('## What your variants change');
    expect(passos).not.toContain('Configurar o agente');
    expect(mudou).toMatch(/- Out \(Sem agentes\): Configurar o agente \[Orquestração\]\./);
    expect(mudou).toContain('- Answered (Sem agentes): Há agente? [Orquestração] → não: Testar. Why: Não há agente.');
    expect(mudou).toContain('- Add (Sem agentes): Ler a mudança [Revisão]: Revisão em par. Why: Dois olhares. Source: f1.');
    expect(r.variants).toEqual(['modo:sem']);
    expect(r.removed).toContain('x_t1');
  });

  it('o papel trocado vale na lista de passos do papel', () => {
    expect(guiar(['modo:sem'], FLUXO, { role: 'qa' }).text).toContain('- Testar [tarefa, Orquestração, id: x_t2] (R: QA');
    expect(guiar(['modo:sem'], FLUXO, { role: 'dev' }).steps).toBe(0);
    expect(guiar([], FLUXO, { role: 'dev' }).steps).toBe(1);
  });

  it('escolha desconhecida ou segunda opção do mesmo eixo é avisada, nunca aplicada', () => {
    const r = guiar(['modo:sem', 'modo:com', 'nada:x', 'zzz@modo:sem']);
    expect(r.text).toContain('Variants ignored (not in this demand, or a second option where only one fits): modo:com, nada:x, zzz@modo:sem.');
    expect(r.variants).toEqual(['modo:sem']);
  });

  it('demanda sem eixos, ou release antiga, segue como antes e avisa', () => {
    const { variantes: _, ...antigo } = FLUXO;
    expect(guiar(undefined, antigo).text).not.toContain('Variants');
    expect(guiar(['modo:sem'], antigo).text).toContain('This demand has no variants.');
  });
});

describe('os eixos reais do guia na feature', () => {
  const feature = { ...ler('demandas/feature.yaml'), id: 'feature', variantes: { eixos, conflitos } };
  const comum = ler('raias-comuns.yaml');
  it('Sem agentes dá o mesmo número da página: 122 de 141', () => {
    const r = applyVariants(feature, comum, ['modo_ia:sem_agentes'], (id) => id);
    expect(r?.lines[0]).toBe('122 of 141 steps stay, counting the common lanes.');
    expect(r?.lines.join('\n')).not.toMatch(/undefined|\[\?\]/);
  });
});
