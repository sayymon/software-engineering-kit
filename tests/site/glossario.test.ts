// SPDX-License-Identifier: MIT
// Glossary: index of names and aliases, letters, page and API (spec glossario-de-engenharia).
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent, SiteIndex } from '@lib/kit';
import { chaveDeBusca, indexar, MAXIMO_DA_DEFINICAO, porLetra } from '@lib/common/glossario';
import { GlossarioApiSchema } from '@lib/common/glossario/api';
import { makeT } from '../../site/src/common/i18n';
import { glossarioJson, renderGlossario, TERMOS_DO_KIT } from '../../site/src/common/render/glossario';
import type { Ctx } from '../../site/src/common/render/util';

const root = fileURLToPath(new URL('../../', import.meta.url));

const termo = (id: string, nome: string, aliases: string[] = []) => ({ id, nome, aliases });

describe('index of terms', () => {
  it('finds a term by name or alias, ignoring case, accents and extra spaces', () => {
    const idx = indexar([termo('raia', 'Raia', ['swimlane']), termo('decisao', 'Decisão')]);
    expect(idx.get(chaveDeBusca('SwimLane'))?.id).toBe('raia');
    expect(idx.get(chaveDeBusca('  DECISAO '))?.id).toBe('decisao');
  });
  it('refuses a spelling that two notes claim', () => {
    expect(() => indexar([termo('a', 'Decisão'), termo('b', 'Outra', ['decisao'])])).toThrow('a e de b');
  });
  it('groups by first letter without the accent, in order', () => {
    const letras = porLetra([termo('z', 'Zelo'), termo('b', 'Água'), termo('a', 'Alfa')], 'pt-BR');
    expect(letras.map(([l, xs]) => [l, xs.map((x) => x.id)])).toEqual([
      ['A', ['b', 'a']],
      ['Z', ['z']],
    ]);
  });
});

describe.each(['pt-BR', 'en'] as const)('glossary of the kit in %s', (locale) => {
  const index = new SiteIndex(locale, loadContent(`${root}content`, locale).entities);
  const ctx = { locale, base: '', t: makeT(locale), index, href: (r: string) => `/${locale}/${r}/` } as unknown as Ctx;
  const api = glossarioJson(ctx);
  it('follows the contract, with a short definition in every term', () => {
    expect(GlossarioApiSchema.safeParse(api).success).toBe(true);
    expect(api.termos.filter((t) => t.descricao.length > MAXIMO_DA_DEFINICAO).map((t) => t.id)).toEqual([]);
    expect(api.termos.length).toBeGreaterThan(60);
  });
  it.each([
    ['RACI', 'matriz_raci'],
    ['gate', 'decisao_do_fluxo'],
    ['SEV', 'tec_matriz_severidade'],
    ['IC', 'tec_incident_command'],
    ['PR', 'pull_request'],
    ['on-call', 'tec_oncall_rotation'],
  ])('%s leads to %s', (sigla, id) => {
    expect(indexar(api.termos).get(chaveDeBusca(sigla))?.id).toBe(id);
  });
  it('the page lists every term once and explains every word of the kit', () => {
    const pagina = String(renderGlossario(ctx));
    expect(pagina.match(/id="termo-/g)).toHaveLength(api.termos.length);
    for (const [id] of TERMOS_DO_KIT) expect(pagina).toContain(ctx.t(`glossario.kit.${id}`));
    expect(pagina).not.toContain('glossario.kit.');
  });
});
