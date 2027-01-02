// SPDX-License-Identifier: MIT
// Antipatterns and the signs of a pattern on the page (spec lacunas-por-papel, area of architecture, A2 and A3).
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent, SiteIndex } from '@lib/kit';
import { makeT } from '../../site/src/common/i18n';
import { renderEntity } from '../../site/src/common/render/entity';
import type { Ctx } from '../../site/src/common/render/util';
import { NOTAS_CATALOG } from '../../site/src/catalog/render/notas';

const root = fileURLToPath(new URL('../../', import.meta.url));
const index = new SiteIndex('pt-BR', loadContent(`${root}content`, 'pt-BR').entities);
const ctx = {
  locale: 'pt-BR',
  base: '',
  t: makeT('pt-BR'),
  index,
  href: (r: string) => `/pt-BR/${r}/`,
  rowById: new Map(),
  rowsByCategory: new Map(),
  rowsByRef: new Map(),
  planos: new Map(),
} as unknown as Ctx;
const pagina = (id: string): string => renderEntity(ctx, index.byId.get(id)!, { tipos: NOTAS_CATALOG, secoesFinais: [] }).html;
const titulos = (html: string): string[] => [...html.matchAll(/<h2[^>]*>(?:<a[^>]*>)?([^<]+)/g)].map((m) => m[1]!);

describe('antipattern page', () => {
  it('opens with the idea and goes from the symptom to the way out, and to the patterns that fix it', () => {
    const html = pagina('escrita_dupla');
    expect(titulos(html).slice(0, 5)).toEqual(['A ideia', 'Sintomas', 'Causas', 'Consequências', 'Como sair']);
    expect(html).toContain('Padrões que corrigem');
    expect(html).toContain(`href="${ctx.href(index.byId.get('transactional_outbox')!.route)}"`);
  });
  it('shows up in the pattern that fixes it', () => {
    expect(index.inbound('transactional_outbox').map((i) => i.page.id)).toContain('escrita_dupla');
  });
});

describe('signs of a pattern', () => {
  it('come before the variations, in two lists', () => {
    const html = pagina('microservices');
    expect(html).toContain('Já compensa quando');
    expect(html).toContain('Ainda não compensa quando');
    const ordem = titulos(html);
    expect(ordem.indexOf('Sinais para decidir')).toBeGreaterThan(ordem.indexOf('Consequências'));
    if (ordem.includes('Variações')) expect(ordem.indexOf('Sinais para decidir')).toBeLessThan(ordem.indexOf('Variações'));
  });
  it('are absent when the note has none', () => {
    expect(pagina('worm')).not.toContain('Sinais para decidir');
  });
});
