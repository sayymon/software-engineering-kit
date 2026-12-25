// SPDX-License-Identifier: MIT
// Search signals (spec seo-e-indexacao, ADR 0009): canonical, hreflang, descriptions and sitemap, plus the smoke check on planted builds.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { descricaoDaNota, primeiroParagrafo, resumir, seoDaPagina, sitemapXml, textoPuro } from '../../site/src/common/render/seo';
import { conferirSeo } from '../../tools/preview/seo';

const ambos = ['pt-BR', 'en'] as const;
const comum = { site: 'https://exemplo.dev', base: '/kit', slug: 'tools/git' };

describe('canonical and hreflang', () => {
  it('a translated page is its own canonical and announces both locales with absolute addresses', () => {
    const seo = seoDaPagina({ ...comum, locale: 'en', traduzida: ambos });
    expect(seo.canonical).toBe('https://exemplo.dev/kit/en/tools/git/');
    expect(seo.alternates.map((a) => a.href)).toEqual(['https://exemplo.dev/kit/pt-BR/tools/git/', 'https://exemplo.dev/kit/en/tools/git/']);
  });
  it('a page without translation points to pt-BR and announces nothing', () => {
    expect(seoDaPagina({ ...comum, locale: 'en', fallback: true, traduzida: ['pt-BR'] })).toEqual({
      canonical: 'https://exemplo.dev/kit/pt-BR/tools/git/',
      alternates: [],
    });
  });
  it('the pt-BR source of an untranslated note does not announce an English version', () => {
    expect(seoDaPagina({ ...comum, locale: 'pt-BR', traduzida: ['pt-BR'] }).alternates).toEqual([]);
  });
  it('a renamed note points to the new route', () => {
    expect(seoDaPagina({ ...comum, locale: 'pt-BR', traduzida: ambos, redirecionaPara: 'tools/novo' })).toEqual({
      canonical: 'https://exemplo.dev/kit/pt-BR/tools/novo/',
      alternates: [],
    });
  });
  it('works at the root of a domain and with a site address that already has the base', () => {
    expect(seoDaPagina({ ...comum, base: '', slug: '', locale: 'pt-BR', traduzida: ambos }).canonical).toBe('https://exemplo.dev/pt-BR/');
    expect(seoDaPagina({ ...comum, site: 'https://exemplo.dev/kit/', locale: 'pt-BR', traduzida: ambos }).canonical).toBe(
      'https://exemplo.dev/kit/pt-BR/tools/git/',
    );
  });
});

describe('descriptions', () => {
  it('prefers the describing fields of the type', () => {
    expect(descricaoDaNota({ descricao: 'Um texto.' }, '## Descrição\nOutro.')).toBe('Um texto.');
    expect(descricaoDaNota({ oQueComprova: 'Prática sênior' })).toBe('Prática sênior');
  });
  it('reads the first paragraph of the Descrição section, without wikilinks', () => {
    expect(primeiroParagrafo('# Flutter\n## Informações\n- **Tipo:** X\n## Descrição\nToolkit em [[dart|Dart]].\n## Quando\n- Y')).toBe('Toolkit em Dart.');
  });
  it('reads the first paragraph of a body without the section, and nothing from a body of lists', () => {
    expect(primeiroParagrafo('# Mapa\n\nTexto do mapa.\n\n## Outra')).toBe('Texto do mapa.');
    expect(primeiroParagrafo('# Prova\n## Relacionamentos\n- **Mapa:** [[hub]]\n')).toBe('');
  });
  it('cuts long text at a word and collapses line breaks', () => {
    expect(resumir('a\nb')).toBe('a b');
    const r = resumir('palavra '.repeat(40));
    expect(r.length).toBeLessThanOrEqual(160);
    expect(r).toMatch(/palavra…$/);
  });
  it('keeps the label of links', () => {
    expect(textoPuro('**Usa** [site](https://x.dev) e [[um_id]]')).toBe('Usa site e um id');
  });
});

describe('smoke check of the sitemap', () => {
  let pasta: string | undefined;
  afterEach(() => {
    if (pasta) rmSync(pasta, { recursive: true, force: true });
    pasta = undefined;
  });
  const seo = seoDaPagina({ ...comum, locale: 'pt-BR', traduzida: ['pt-BR'] });
  function montar(canonical: string, main = 'data-fallback="false"', xml: string | undefined = sitemapXml([seo])): string[] {
    const dir = mkdtempSync(join(tmpdir(), 'kit-seo-'));
    pasta = dir;
    const pagina = join(dir, 'pt-BR/tools/git/index.html');
    mkdirSync(dirname(pagina), { recursive: true });
    writeFileSync(pagina, `<head><link rel="canonical" href="${canonical}"></head><main ${main}></main>`);
    if (xml) writeFileSync(join(dir, 'sitemap.xml'), xml);
    return conferirSeo(dir, '/kit');
  }
  it('accepts a right build', () => expect(montar(seo.canonical)).toEqual([]));
  it('rejects a missing sitemap', () => expect(montar(seo.canonical, '', '')).toHaveLength(1));
  it('rejects a page with another canonical', () => expect(montar('https://exemplo.dev/outra/')[0]).toContain('not its own canonical'));
  it('rejects a page without translation', () => expect(montar(seo.canonical, 'data-fallback="true"')[0]).toContain('no translation'));
  it('rejects an address with no file', () => {
    const outra = seoDaPagina({ ...comum, slug: 'nada', locale: 'pt-BR', traduzida: ['pt-BR'] });
    expect(montar(seo.canonical, '', sitemapXml([outra]))[0]).toContain('no file');
  });
});
