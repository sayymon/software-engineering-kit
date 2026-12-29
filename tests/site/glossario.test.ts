// SPDX-License-Identifier: MIT
// Glossary: index of names and aliases, letters, page and API (spec glossario-de-engenharia).
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent, SiteIndex } from '@lib/kit';
import { chaveDeBusca, criarLigador, indexar, ligarNoHtml, ligarPrimeiraMencao, MAXIMO_DA_DEFINICAO, porLetra } from '@lib/common/glossario';
import { GlossarioApiSchema } from '@lib/common/glossario/api';
import { problemasDosRotulos, siglasSemTermo } from '../../tools/validate/checks/glossario';
import { makeT } from '../../site/src/common/i18n';
import { glossarioJson, renderGlossario, TERMOS_DO_KIT } from '../../site/src/common/render/glossario';
import { rotulo, type Ctx } from '../../site/src/common/render/util';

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

describe('first mention in the text', () => {
  const termos = [
    { ...termo('sla', 'SLA', ['acordo de nível de serviço']), url: '/sla/' },
    { ...termo('trem', 'Trem de entregas', ['ART']), url: '/trem/' },
    { ...termo('papel', 'Papel'), url: '/papel/' },
    { ...termo('cicd', 'CI/CD', ['CI']), url: '/cicd/' },
  ];
  const ligador = criarLigador(termos)!;
  const ids = (texto: string, ja = new Set<string>()) =>
    ligarPrimeiraMencao(texto, ligador, ja).flatMap((p) => (typeof p === 'string' ? [] : [`${p.texto}:${p.termo.id}`]));

  it('links each term once, and joins back into the same text', () => {
    const texto = 'O SLA é um Acordo de Nível de Serviço. Outro SLA, com CI/CD.';
    expect(ids(texto)).toEqual(['SLA:sla', 'CI/CD:cicd']);
    expect(
      ligarPrimeiraMencao(texto, ligador, new Set())
        .map((p) => (typeof p === 'string' ? p : p.texto))
        .join(''),
    ).toBe(texto);
  });
  it('leaves an acronym in another case, a part of a word, a common word and the term of the page', () => {
    expect(ids('A art do cartaz, o SLAs e o papel da equipe.')).toEqual([]);
    expect(ids('Todo SLA tem dono.', new Set(['sla']))).toEqual([]);
  });
  it('changes only the text of the HTML: links, titles, code and attributes stay', () => {
    const html = '<h2>SLA</h2><p title="SLA > 1"><a href="/x/">SLA</a> <code>SLA</code><br> o SLA &amp; o CI</p><!-- ART -->';
    expect(ligarNoHtml(html, ligador, new Set())).toBe(
      '<h2>SLA</h2><p title="SLA > 1"><a href="/x/">SLA</a> <code>SLA</code><br> o <a class="termo" href="/sla/">SLA</a> &amp; o <a class="termo" href="/cicd/">CI</a></p><!-- ART -->',
    );
  });
});

it('leaves a card of a list without links inside its description', () => {
  const ligador = criarLigador([{ ...termo('sla', 'SLA'), url: '/sla/' }])!;
  const cartao = '<ul><li class="card-link"><a href="/x/">X</a><span>Tem SLA</span></li></ul>';
  expect(ligarNoHtml(`${cartao}<p>SLA</p>`, ligador, new Set())).toBe(`${cartao}<p><a class="termo" href="/sla/">SLA</a></p>`);
});

describe('check of the labels and acronyms', () => {
  const termos = [termo('sla', 'SLA'), termo('raia', 'Raia')];
  it('accepts a label declared in either map', () => {
    expect(problemasDosRotulos({ a: 'Raia', 'b.x': 'Nosso SLA' }, termos, { a: 'raia' }, { 'b.': 'motivo' })).toEqual([]);
  });
  it('names the label with a term that nobody declared', () => {
    expect(problemasDosRotulos({ a: 'Raia', b: 'Nosso SLA', c: 'Abrir a raia ao lado' }, termos, {}, {}).map((p) => p.split(':')[0])).toEqual(['a', 'b']);
  });
  it('names a key or a term that does not exist', () => {
    expect(problemasDosRotulos({ a: 'x' }, termos, { a: 'sumiu', z: 'raia' }, { 'y.': 'motivo' })).toHaveLength(3);
  });
  it('finds the acronyms without a term, outside comments, colors and longer words', () => {
    expect(siglasSemTermo(['# NOTA\ncor: "#AABBCC"\nresumo: SLA, API, TCO e DECISÃO'], termos)).toEqual(['TCO']);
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
  it('links a label to its term and leaves the others as text', () => {
    expect(rotulo(ctx, 'tipo.raia').__html).toContain('href="/');
    expect(rotulo(ctx, 'f.atuacao_de_agente').__html).toContain('#kit-atuacao_de_agente');
    expect(rotulo(ctx, 'tipo.stack').__html).toBe(ctx.t('tipo.stack'));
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
