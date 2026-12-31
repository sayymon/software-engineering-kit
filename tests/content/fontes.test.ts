// SPDX-License-Identifier: MIT
// Catalog of references: schema rules, the `fontes` check and the link checker (spec referencias-e-concorrentes).
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { FonteGuia } from '@lib/flows/schema/guide';
import { FONTE_TIPOS } from '@lib/common/schema/common';
import { conferir, conferirTodas, resumo, trocarLink } from '../../tools/fontes/links';
import { problemasDasFontes } from '../../tools/validate/checks/fontes';
import { violacoesDeNivel } from '../../tools/validate/checks/nivel';

const fonte = (extra: Record<string, unknown> = {}) => ({
  id: 'guia_x',
  tipo: 'fonte-guia',
  nome: 'Guia X',
  fonte_tipo: 'guia',
  titulo: 'Guia X',
  publicador: 'Alguém',
  link: 'https://example.org/x',
  consultado_em: '2026-12-04',
  acesso: 'livre',
  licenca: 'não verificado',
  papel_no_kit: 'citada',
  status_revisao: 'revisada',
  proxima_revisao: '2027-06-04',
  ...extra,
});
const entidade = (id: string, tipo: string, data: Record<string, unknown> = {}) => ({ id, tipo, data });
const doCatalogo = (extra: Record<string, unknown> = {}) => entidade(String(extra.id ?? 'guia_x'), 'fonte-guia', fonte(extra));
const problemas = (...es: ReturnType<typeof entidade>[]) => problemasDasFontes(es, '2026-12-29').problemas;

describe('schema', () => {
  it.each(FONTE_TIPOS)('accepts the kind %s', (fonte_tipo) => {
    expect(FonteGuia.safeParse(fonte({ fonte_tipo, edicao: '1' })).success).toBe(true);
  });
  it.each([
    ['a book without edition', { fonte_tipo: 'livro' }],
    ['a standard without edition', { fonte_tipo: 'norma' }],
    ['a comparison without what it does better', { papel_no_kit: 'comparacao' }],
    ['a link without https', { link: 'http://example.org' }],
  ])('refuses %s', (_nome, extra) => {
    expect(FonteGuia.safeParse(fonte(extra)).success).toBe(false);
  });
});

describe('check', () => {
  it('accepts a note that cites the catalog', () => {
    expect(problemas(doCatalogo(), entidade('n', 'padrao', { fonte_ids: ['guia_x'] }))).toEqual([]);
  });
  it.each([
    ['the same link twice', [doCatalogo(), doCatalogo({ id: 'outra', link: 'https://www.example.org/x/' })], 'mesmo link'],
    ['a copy inside a note', [doCatalogo(), entidade('n', 'padrao', { fontes: [{ id: 'f', link: 'https://example.org/x' }], fonte_ids: ['f'] })], 'use fonte_ids: guia_x'],
    ['a tracked link', [doCatalogo({ link: 'https://example.org/x?utm_source=a' })], 'utm_'],
    ['a date in the future', [doCatalogo({ consultado_em: '2027-01-01' })], 'futuro'],
    ['a review before the reading', [doCatalogo({ proxima_revisao: '2026-01-01' })], 'depois de consultado_em'],
    ['a tool that is not one', [doCatalogo({ ferramenta: '[[p]]' }), entidade('p', 'padrao')], 'não é uma ferramenta'],
    ['an unknown id', [entidade('n', 'padrao', { fonte_ids: ['sumiu'] })], 'cita sumiu'],
  ])('refuses %s', (_nome, es, trecho) => {
    expect(problemas(...es).join('\n')).toContain(trecho);
  });
  it('only warns about an expired review', () => {
    expect(problemasDasFontes([doCatalogo({ proxima_revisao: '2026-12-10' })], '2026-12-29')).toEqual({ problemas: [], vencidas: ['guia_x'] });
  });
  it('an abstract note cites a reference by fonte_ids, never in the text', () => {
    const nota = (body: string) => ({ ...entidade('n', 'padrao', { fonte_ids: ['guia_x'] }), body });
    const violacoes = (body: string) => violacoesDeNivel([{ ...doCatalogo(), body: '' }, nota(body)] as never);
    expect(violacoes('Texto.')).toEqual([]);
    expect(violacoes('Veja [[guia_x]].')).toHaveLength(1);
  });
});

describe('link checker', () => {
  let servidor: Server;
  let base = '';
  beforeAll(async () => {
    const respostas: Record<string, [number, string?]> = { '/ok': [200], '/novo': [301, '/ok'], '/troca': [302, '/ok'], '/volta': [301, '/volta'], '/some': [404], '/quebra': [301, '/some'] };
    servidor = createServer((req, res) => {
      const so = req.url === '/so-get' ? ([req.method === 'HEAD' ? 405 : 200] as [number]) : (respostas[req.url ?? ''] ?? [500]);
      res.writeHead(so[0], so[1] ? { location: so[1] } : {}).end();
    });
    await new Promise<void>((pronto) => servidor.listen(0, '127.0.0.1', pronto));
    base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
  });
  afterAll(() => new Promise((fim) => servidor.close(fim)));

  it.each([
    ['/ok', 200, '/ok', false],
    ['/so-get', 200, '/so-get', false],
    ['/novo', 200, '/ok', true],
    ['/troca', 200, '/ok', false],
    ['/some', 404, '/some', false],
    ['/quebra', 404, '/some', false],
    ['/volta', 'erro', '/volta', false],
  ])('%s answers %s', async (caminho, status, destino, permanente) => {
    expect(await conferir(base + caminho)).toEqual({ status, destino: base + destino, permanente });
  });
  it('the report lists only what needs a person', async () => {
    const r = { id: 'a', link: `${base}/ok`, proxima_revisao: '2027-01-01' };
    const texto = resumo(await conferirTodas([r, { ...r, id: 'b', link: `${base}/some` }], '2026-12-29', 0));
    expect(texto).toContain('2 conferidas, 1 pedem atenção');
    expect(texto).toContain('| b | 404 |');
  });
  it('changes the address and the date of one record, and only to https', () => {
    const yaml = 'fontes:\n  - id: a\n    link: https://x.org/a\n    consultado_em: 2026-01-01\n  - id: b\n    link: https://x.org/a\n    consultado_em: 2026-01-01\n';
    const novo = trocarLink(yaml, 'b', 'https://x.org/a', 'https://x.org/$&b', '2026-12-29');
    expect(novo).toContain('  - id: a\n    link: https://x.org/a\n    consultado_em: 2026-01-01');
    expect(novo).toContain('  - id: b\n    link: https://x.org/$&b\n    consultado_em: 2026-12-29');
    expect(trocarLink(yaml, 'b', 'https://x.org/a', 'http://x.org/b', '2026-12-29')).toBe(yaml);
  });
});
