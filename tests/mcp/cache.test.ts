// SPDX-License-Identifier: MIT
// Cache do sek-mcp (spec servidor-mcp, tarefa 5): pasta por plataforma, caminho que sai do cache recusado, escrita atômica,
// troca de versão que só vale no fim e que preserva a versão anterior quando falha, e limite de versões guardadas.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { Cache, cacheFolder, insideOf, writeAtomic } from '../../mcp/src/cache';

let raiz: string | undefined;
const novaRaiz = () => (raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-')));
afterEach(() => {
  if (raiz) rmSync(raiz, { recursive: true, force: true });
  raiz = undefined;
});

describe('cacheFolder', () => {
  it('usa XDG_CACHE_HOME, ~/.cache ou LOCALAPPDATA conforme a plataforma', () => {
    // Expected paths use the separators of the machine running the test, the same as the code.
    const casa = resolve('/casa');
    const xdg = resolve('/x/cache');
    expect(cacheFolder(undefined, { XDG_CACHE_HOME: xdg }, 'linux', casa)).toBe(join(xdg, 'sek-mcp'));
    expect(cacheFolder(undefined, {}, 'darwin', casa)).toBe(join(casa, '.cache', 'sek-mcp'));
    expect(cacheFolder(undefined, { XDG_CACHE_HOME: 'relativo' }, 'linux', casa)).toBe(join(casa, '.cache', 'sek-mcp'));
    expect(cacheFolder(undefined, { LOCALAPPDATA: xdg }, 'win32', casa)).toBe(join(xdg, 'sek-mcp'));
    expect(cacheFolder(undefined, {}, 'win32', casa)).toBe(join(casa, 'AppData', 'Local', 'sek-mcp'));
  });

  it('--cache precisa ser absoluto', () => {
    const absoluto = resolve('/tmp/meu-cache');
    expect(cacheFolder(absoluto, {}, 'linux', '/casa')).toBe(absoluto);
    expect(() => cacheFolder('relativo', {}, 'linux', '/casa')).toThrow('absolute');
  });
});

describe('caminhos dentro do cache', () => {
  it('recusa .., caminho absoluto e a própria raiz', () => {
    const c = resolve('/c');
    expect(insideOf(c, 'v1.0.0/en/a.md')).toBe(join(c, 'v1.0.0', 'en', 'a.md'));
    for (const ruim of ['../fora', 'a/../../fora', '/etc/passwd', '', '.']) expect(() => insideOf(c, ruim), ruim).toThrow('outside');
  });

  it('a tag precisa ser SemVer com v, e o arquivo da nota não sai da pasta do idioma', () => {
    const cache = new Cache(novaRaiz());
    expect(() => cache.folder('../v1.0.0')).toThrow('tag');
    expect(() => cache.folder('main')).toThrow('tag');
    expect(() => cache.file('v1.0.0', 'en', '../pt-BR/x.md')).toThrow('outside');
    expect(cache.file('v1.0.0', 'en', 'fundamentals/x.md')).toBe(join(raiz as string, 'v1.0.0', 'en', 'fundamentals', 'x.md'));
  });
});

describe('escrita e versões', () => {
  it('writeAtomic cria as pastas e não deixa arquivo temporário', () => {
    const r = novaRaiz();
    writeAtomic(join(r, 'a', 'b', 'c.txt'), 'ok');
    expect(readFileSync(join(r, 'a', 'b', 'c.txt'), 'utf8')).toBe('ok');
    expect(readdirSync(join(r, 'a', 'b'))).toEqual(['c.txt']);
  });

  it('estado ausente ou quebrado vale como cache vazio', () => {
    const cache = new Cache(novaRaiz());
    expect(cache.state()).toEqual({ starHint: { calls: 0, shown: 0 } });
    writeFileSync(join(raiz as string, 'state.json'), '{quebrado');
    expect(cache.state().current).toBeUndefined();
  });

  it('switchVersion só vale no fim e grava a tag e a data no estado', async () => {
    const cache = new Cache(novaRaiz());
    await cache.switchVersion('v1.0.0', async (pasta) => writeFileSync(join(pasta, 'manifest.json'), '{}'), new Date('2026-12-08T10:00:00Z'));
    expect(existsSync(join(raiz as string, 'v1.0.0', 'manifest.json'))).toBe(true);
    expect(cache.state()).toMatchObject({ current: 'v1.0.0', syncedAt: '2026-12-08T10:00:00.000Z' });
  });

  it('falha no meio mantém a versão anterior e não deixa pasta temporária', async () => {
    const cache = new Cache(novaRaiz());
    await cache.switchVersion('v1.0.0', async () => {});
    await expect(
      cache.switchVersion('v1.1.0', async (pasta) => {
        writeFileSync(join(pasta, 'meio.json'), '{}');
        throw new Error('download cortado');
      }),
    ).rejects.toThrow('download cortado');
    expect(cache.state().current).toBe('v1.0.0');
    expect(readdirSync(raiz as string).sort()).toEqual(['state.json', 'v1.0.0']);
  });

  it('guarda só as duas versões mais novas', async () => {
    const cache = new Cache(novaRaiz());
    for (const tag of ['v1.0.0', 'v1.10.0', 'v1.2.0']) await cache.switchVersion(tag, async () => {});
    expect(cache.tags()).toEqual(['v1.10.0', 'v1.2.0']);
    expect(cache.state().current).toBe('v1.2.0');
  });
});

describe('sessões simultâneas sobre o mesmo cache (DT-41)', () => {
  it('quem termina primeiro não apaga a pasta que outra sessão ainda prepara, e o conteúdo das duas fica', async () => {
    const r = novaRaiz();
    let liberar = () => {};
    const espera = new Promise<void>((ok) => {
      liberar = ok;
    });
    const lenta = new Cache(r).switchVersion('v1.0.0', async (pasta) => {
      writeAtomic(join(pasta, 'en', 'lenta.md'), 'lenta');
      await espera;
    });
    await new Cache(r).switchVersion('v1.0.0', async (pasta) => writeAtomic(join(pasta, 'en', 'rapida.md'), 'rapida'));
    liberar();
    await lenta;
    expect(readdirSync(join(r, 'v1.0.0', 'en')).sort()).toEqual(['lenta.md', 'rapida.md']);
    expect(new Cache(r).state().current).toBe('v1.0.0');
    expect(readdirSync(r).sort()).toEqual(['state.json', 'v1.0.0']);
  });

  it('refazer uma versão que já existe troca os arquivos novos e mantém o que outra sessão baixou', async () => {
    const r = novaRaiz();
    const cache = new Cache(r);
    await cache.switchVersion('v1.0.0', async (pasta) => writeAtomic(join(pasta, 'en', 'a.md'), 'velho'));
    cache.write('v1.0.0', 'en', 'b.md', 'baixado depois');
    await cache.switchVersion('v1.0.0', async (pasta) => writeAtomic(join(pasta, 'en', 'a.md'), 'novo'));
    expect(cache.readText('v1.0.0', 'en', 'a.md')).toBe('novo');
    expect(cache.readText('v1.0.0', 'en', 'b.md')).toBe('baixado depois');
  });

  it('pasta temporária esquecida há mais de um dia é apagada', async () => {
    const r = novaRaiz();
    const ontem = new Date(Date.now() - 25 * 3_600_000);
    for (const n of ['.v0.9.0.tmp-aaaaaaaaaaaa', '.v0.9.0.tmp-bbbbbbbbbbbb']) mkdirSync(join(r, n));
    utimesSync(join(r, '.v0.9.0.tmp-aaaaaaaaaaaa'), ontem, ontem);
    await new Cache(r).switchVersion('v1.0.0', async () => {});
    expect(readdirSync(r).sort()).toEqual(['.v0.9.0.tmp-bbbbbbbbbbbb', 'state.json', 'v1.0.0']);
  });
});
