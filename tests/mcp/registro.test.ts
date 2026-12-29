// SPDX-License-Identifier: MIT
// Registro oficial de MCP (spec plugin-para-agentes, tarefa 12): o registro só aceita o pacote se o `mcpName` publicado no
// npm for igual ao nome do server.json, e a descrição tem no máximo 100 caracteres.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

const ler = (nome: string) => JSON.parse(readFileSync(fileURLToPath(new URL(`../../mcp/${nome}`, import.meta.url)), 'utf8'));

it('server.json descreve o mesmo pacote que o package.json', () => {
  const servidor = ler('server.json');
  const pacote = ler('package.json');
  expect(servidor.name).toBe(pacote.mcpName);
  expect(servidor.name).toMatch(/^io\.github\.sayymon\/[a-z0-9-]+$/);
  expect(servidor.description.length).toBeLessThanOrEqual(100);
  expect(servidor.packages).toEqual([{ registryType: 'npm', identifier: pacote.name, version: servidor.version, transport: { type: 'stdio' } }]);
});
