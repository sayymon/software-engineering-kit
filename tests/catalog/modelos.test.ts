// SPDX-License-Identifier: MIT
// AI models side by side (spec lacunas-por-papel, area of AI, IA1, IA2 and IA6).
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ModelosApiSchema } from '@lib/catalog/api';
import { medicoesPorModelo } from '@lib/catalog/medicoes';
import { medicaoVencida, modelosComparados, origemDoResultado } from '@lib/catalog/modelos';
import { loadContent, SiteIndex } from '@lib/kit';
import { renderComparacao } from '../../site/src/catalog/render/modelos';
import { makeT } from '../../site/src/common/i18n';

const content = join(fileURLToPath(new URL('../../', import.meta.url)), 'content');
const index = new SiteIndex('pt-BR', loadContent(content, 'pt-BR').entities);
const medicoes = medicoesPorModelo(content);
const href = (r: string): string => `/pt-BR/${r}/`;
const modelos = modelosComparados(index, medicoes, href, new Date('2026-12-29'));

describe('origin of a benchmark result', () => {
  it('is independent only when whoever measured does not sell the model', () => {
    expect(origemDoResultado({ origem: 'terceiro-independente', quemMediu: 'Epoch AI' }, 'OpenAI')).toBe('independente');
    expect(origemDoResultado({ origem: 'leaderboard-oficial', quemMediu: 'OpenAI' }, 'OpenAI')).toBe('fornecedor');
    expect(origemDoResultado({ origem: 'autodeclarado-fornecedor' }, 'OpenAI')).toBe('fornecedor');
  });
  it('an article counts only when it says who measured', () => {
    expect(origemDoResultado({ origem: 'artigo' })).toBe('nao-verificado');
    expect(origemDoResultado({ origem: 'artigo', quemMediu: 'Um laboratório' })).toBe('independente');
  });
});

describe('models side by side', () => {
  it('has one row per model note and follows the contract of the API', () => {
    expect(modelos).toHaveLength(index.pages.filter((p) => p.tipo === 'modelo').length);
    expect(() => ModelosApiSchema.parse({ locale: 'pt-BR', modelos })).not.toThrow();
  });
  it('keeps a missing number as null, never as zero', () => {
    const semPreco = modelos.filter((m) => m.preco.entradaUSD === null);
    expect(semPreco.length).toBeGreaterThan(0);
    for (const m of semPreco) expect(typeof index.byId.get(m.id)!.entity.data.precoEntradaUSD).not.toBe('number');
  });
  it('every independent result says who measured, with source and date', () => {
    const independentes = modelos.flatMap((m) => m.resultados.filter((r) => r.origem === 'independente'));
    expect(independentes.length).toBeGreaterThan(100);
    for (const r of independentes) expect(r.quemMediu && r.fonte && r.medidoEm, `${r.benchmark.id}`).toBeTruthy();
  });
  it('a measurement expires after 180 days', () => {
    expect(medicaoVencida('2026-12-29', new Date('2027-06-27'))).toBe(false);
    expect(medicaoVencida('2026-12-29', new Date('2027-06-28'))).toBe(true);
    const depois = modelosComparados(index, medicoes, href, new Date('2027-12-29')).flatMap((m) => m.latencia);
    expect(depois.length).toBeGreaterThan(0);
    expect(depois.every((l) => l.vencida)).toBe(true);
  });
  it('the page shows every model and no empty cell', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const pagina = String(renderComparacao({ locale, base: '', index, medicoes, t: makeT(locale), href } as never));
      for (const m of modelos) expect(pagina).toContain(`data-modelo="${m.id}"`);
      expect(pagina).not.toMatch(/<td[^>]*><\/td>/);
      expect(pagina).not.toMatch(/>(null|undefined|NaN)</);
    }
  });
});
