// SPDX-License-Identifier: MIT
// Ferramenta profile do sek-mcp (spec servidor-mcp, tarefa 9) pelo protocolo, contra o GitHub falso: get mostra perfil e
// valores aceitos, set guarda só na máquina e confere cada valor pelo guia da release, nível exige cargo e pertence a ele,
// trocar de cargo descarta o nível antigo, e clear apaga o perfil e o histórico de avaliações.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Cache } from '../../mcp/src/cache';
import { createServer } from '../../mcp/src/server';
import { dataOf } from '../../mcp/src/tools/result';
import { GUIA_MINIMO, GithubFalso } from './github-falso';

let raiz: string;
let github: GithubFalso;
let cliente: Client;

async function profile(args: Record<string, unknown>) {
  const r = await cliente.callTool({ name: 'profile', arguments: args });
  return { erro: r.isError === true, texto: (r.content as { text: string }[])[0].text, dados: dataOf(r) as Record<string, unknown> };
}
const arquivo = () => join(raiz, 'profile.json');

beforeAll(async () => {
  raiz = mkdtempSync(join(tmpdir(), 'sek-mcp-'));
  github = new GithubFalso([
    {
      tag: 'v1.0.0',
      notas: [],
      guia: {
        positions: [
          ...GUIA_MINIMO.positions,
          {
            ...GUIA_MINIMO.positions[0],
            id: 'analista_de_testes',
            name: 'Analista de testes',
            roles: ['qa'],
            levels: [{ ...GUIA_MINIMO.positions[0].levels[1], level: 'senior' }],
          },
        ],
      },
    },
  ]);
  const servidor = createServer(new Cache(raiz), { noStarHint: true }, await github.iniciar());
  const [a, b] = InMemoryTransport.createLinkedPair();
  cliente = new Client({ name: 'teste', version: '0.0.0' });
  await Promise.all([servidor.connect(b), cliente.connect(a)]);
});
afterAll(async () => {
  await cliente.close();
  await github.parar();
  rmSync(raiz, { recursive: true, force: true });
});

describe('profile', () => {
  it('get sem perfil mostra o caso geral e os valores aceitos do guia', async () => {
    const r = await profile({ action: 'get' });
    expect(r.texto).toContain('- (empty: answers are for the general case)');
    expect(r.texto).toContain('- size: freelance, startup, pequena, media, grande');
    expect(r.texto).toContain('- role: dev, qa');
    expect(r.texto).toContain('- jurisdiction: free text');
    expect(r.texto).toContain('- position: 2 positions; use search with type cargo to find one');
    expect(existsSync(arquivo())).toBe(false);
  });

  it('set guarda só os campos dados, no profile.json local, e get mostra os níveis do cargo', async () => {
    await profile({ action: 'set', size: 'startup', role: 'dev', actor: 'person' });
    const r = await profile({ action: 'set', position: 'engenheiro_de_software', level: 'junior' });
    expect(r.dados.profile).toEqual({ size: 'startup', role: 'dev', actor: 'person', position: 'engenheiro_de_software', level: 'junior' });
    expect(JSON.parse(readFileSync(arquivo(), 'utf8'))).toEqual(r.dados.profile);
    expect((await profile({ action: 'get' })).texto).toContain('- level of engenheiro_de_software: junior, pleno');
  });

  it('valor fora do guia é recusado com a lista aceita e o perfil não muda', async () => {
    const porte = await profile({ action: 'set', size: 'gigante' });
    expect(porte).toMatchObject({ erro: true, texto: 'sek-mcp: size "gigante" is not known to the kit; accepted: freelance, startup, pequena, media, grande' });
    const nivel = await profile({ action: 'set', level: 'staff' });
    expect(nivel.texto).toBe('sek-mcp: level "staff" is not a level of engenheiro_de_software; accepted: junior, pleno, senior');
    expect(JSON.parse(readFileSync(arquivo(), 'utf8')).size).toBe('startup');
  });

  it('variável sem lista fechada aceita texto bem formado', async () => {
    expect((await profile({ action: 'set', jurisdiction: 'brasil_lgpd' })).dados.profile).toMatchObject({ jurisdiction: 'brasil_lgpd' });
  });

  it('trocar de cargo sem nível descarta o nível do cargo anterior', async () => {
    const r = await profile({ action: 'set', position: 'analista_de_testes' });
    expect(r.dados.profile).not.toHaveProperty('level');
    expect((await profile({ action: 'set', level: 'senior' })).erro).toBe(false);
  });

  it('set sem campo não grava; texto fora do padrão é recusado pela validação', async () => {
    expect((await profile({ action: 'set' })).texto).toBe('Nothing to set: give at least one field.');
    expect((await profile({ action: 'set', role: '../x' })).erro).toBe(true);
  });

  it('clear apaga o perfil e o histórico de avaliações', async () => {
    writeFileSync(join(raiz, 'assessments.json'), '{}');
    expect((await profile({ action: 'clear' })).texto).toContain('Profile and local assessment history deleted.');
    expect(existsSync(arquivo())).toBe(false);
    expect(existsSync(join(raiz, 'assessments.json'))).toBe(false);
  });
});
