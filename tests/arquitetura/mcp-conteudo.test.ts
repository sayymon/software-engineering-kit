// SPDX-License-Identifier: MIT
// Assets de conteúdo da release para o servidor MCP (spec servidor-mcp, tarefa 4): o gerador monta manifest e fluxos de um
// build plantado, com caminho local pela rota em inglês e sha256 de cada nota; o formato 1 recusa o que o servidor não
// deve aceitar (caminho que sai do cache, formato maior, site sem https).
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { afterEach, describe, expect, it } from 'vitest';
import { FlowsSchema, GuideSchema, LocalPath, ManifestSchema, SourcePath } from '../../mcp/src/format';
import { caminhoLocal, escreverAssets, gerarAssets } from '../../tools/mcp/conteudo';
import { gerarGuia } from '../../tools/mcp/guia';

let pasta: string | undefined;
afterEach(() => {
  if (pasta) rmSync(pasta, { recursive: true, force: true });
  pasta = undefined;
});

const NOTA = '---\nid: cqrs\n---\nTexto com [[event_sourcing]].\n';

function plantar(): string {
  pasta = mkdtempSync(join(tmpdir(), 'kit-mcp-'));
  const escrever = (rel: string, dados: unknown) => {
    mkdirSync(dirname(join(pasta as string, rel)), { recursive: true });
    writeFileSync(join(pasta as string, rel), typeof dados === 'string' ? dados : JSON.stringify(dados));
  };
  escrever('content/pt-BR/fundamentals/patterns/cqrs.md', NOTA);
  // Fontes do asset do guia (tarefa 9).
  escrever('content/guide/ritos.yaml', 'ritos: []\nperguntas:\n  - id: pq_rito_x_1\n    texto: "O que aprendemos?"\n');
  escrever(
    'content/guide/catalogos/decisor.yaml',
    'decisor_construir_comprar_assinar:\n  criterios: [custo_total, risco]\n  pesos:\n    reduzir_custo: {custo_total: 0.6, risco: 0.4}\n',
  );
  escrever('content/data/checklist-base.json', {
    itens: [{ id: 'amb.um_comando', dominio: 'ambiente local', titulo: 'Um comando', verificacao: 'Roda', nivel: 'essencial' }],
  });
  escrever('content/data/competencias.json', { autoavaliacao: [{ nome: 'Fundamentos', itens: ['Uso Git com confiança'] }] });
  escrever('content/data/precos/dados-e-bancos/airbyte.json', {
    produto: 'airbyte',
    planos: [
      { cobranca: 'gratuito', valorUSD: 0, fonte: 'https://github.com/airbytehq/airbyte', data: '2026-12-02', observacao: 'auto-hospedado' },
      { nome: 'Velho', cobranca: 'assinatura', valorUSD: 5, fonte: 'http://inseguro.dev', data: '2026-12-02' },
    ],
  });
  for (const locale of ['pt-BR', 'en']) {
    const api = `site/dist/${locale}/api`;
    escrever(`${api}/index.json`, {
      locale,
      count: 2,
      items: [
        {
          id: 'cqrs',
          tipo: 'padrao',
          layer: 'fundamentals',
          nome: 'CQRS',
          descricao: 'd',
          url: `/kit/${locale}/fundamentals/patterns/cqrs/`,
          fallback: locale === 'en',
          fonte: 'content/pt-BR/fundamentals/patterns/cqrs.md',
        },
        {
          id: 'bug',
          tipo: 'demanda',
          layer: 'flows',
          nome: 'Bug',
          descricao: '',
          url: `/kit/${locale}/flows/bug/`,
          fallback: false,
          fonte: 'content/guide/demandas/bug.yaml',
        },
      ],
    });
    escrever(`${api}/graph.json`, { locale, nodes: [], edges: [{ source: 'cqrs', target: 'event_sourcing', kind: 'body' }] });
    escrever(`${api}/flows/bug.json`, {
      id: 'bug',
      raias: [],
      ritos: { r: { nome: 'Refinamento', url: `/kit/${locale}/flows/ritos/r/`, nos: [] } },
      saidas: [{ id: 'adr', url: `/kit/${locale}/artefatos/adr/` }, { id: 'sem-url' }],
    });
    escrever(`${api}/flows/bug.graph.json`, { nodes: [] });
  }
  return pasta;
}

const entrada = (raiz: string) => ({
  outDir: join(raiz, 'site', 'dist'),
  raiz,
  tag: 'v1.2.3',
  site: 'https://exemplo.dev/kit',
  repo: 'dono/kit',
  data: '2026-12-08',
});

describe('gerarAssets', () => {
  it('manifest com itens sem o base, relações e só as notas .md, com caminho local e sha256 do arquivo', () => {
    const raiz = plantar();
    const { manifest, fluxos } = gerarAssets(entrada(raiz), 'en');
    expect(manifest.items.map((i) => i.url)).toEqual(['/en/fundamentals/patterns/cqrs/', '/en/flows/bug/']);
    expect(manifest.items[0]).toMatchObject({ type: 'padrao', name: 'CQRS', description: 'd' });
    expect(manifest.relations).toHaveLength(1);
    expect(manifest.files).toEqual([
      {
        id: 'cqrs',
        source: 'content/pt-BR/fundamentals/patterns/cqrs.md',
        local: 'fundamentals/patterns/cqrs.md',
        sha256: createHash('sha256').update(NOTA).digest('hex'),
      },
    ]);
    expect(Object.keys(fluxos.flows)).toEqual(['bug']);
    // Links inside the flows lose the base too: the server joins them to the site url, which already has it (bug of v2.7.0).
    expect(fluxos.flows.bug).toMatchObject({
      ritos: { r: { url: '/en/flows/ritos/r/' } },
      saidas: [{ id: 'adr', url: '/en/artefatos/adr/' }, { id: 'sem-url' }],
    });
  });

  it('escreve .json.gz e .sha256 no formato do sha256sum, e o conteúdo volta pelo schema', () => {
    const raiz = plantar();
    const destino = join(raiz, 'assets');
    const nomes = escreverAssets(entrada(raiz), destino);
    expect(nomes).toContain('kit-manifest-pt-BR-v1.2.3.json.gz');
    expect(nomes).toContain('kit-flows-en-v1.2.3.json.gz.sha256');
    const gz = readFileSync(join(destino, 'kit-manifest-pt-BR-v1.2.3.json.gz'));
    const hash = readFileSync(join(destino, 'kit-manifest-pt-BR-v1.2.3.json.gz.sha256'), 'utf8');
    expect(hash).toBe(`${createHash('sha256').update(gz).digest('hex')}  kit-manifest-pt-BR-v1.2.3.json.gz\n`);
    expect(ManifestSchema.parse(JSON.parse(gunzipSync(gz).toString())).version).toBe('v1.2.3');
  });

  it('escreve também o asset do guia, que volta pelo schema', () => {
    const raiz = plantar();
    const destino = join(raiz, 'assets');
    expect(escreverAssets(entrada(raiz), destino)).toContain('kit-guide-en-v1.2.3.json.gz.sha256');
    const guia = GuideSchema.parse(JSON.parse(gunzipSync(readFileSync(join(destino, 'kit-guide-en-v1.2.3.json.gz'))).toString()));
    expect(guia).toMatchObject({
      version: 'v1.2.3',
      checklist: [{ id: 'amb.um_comando', domain: 'ambiente local', title: 'Um comando', check: 'Roda', level: 'essencial' }],
      selfAssessment: [{ area: 'Fundamentos', items: ['Uso Git com confiança'] }],
      decision: { criteria: ['custo_total', 'risco'], weights: { reduzir_custo: { custo_total: 0.6, risco: 0.4 } } },
    });
    // Preço sem fonte https não entra.
    expect(guia.prices).toEqual({
      airbyte: [{ billing: 'gratuito', usd: 0, note: 'auto-hospedado', source: 'https://github.com/airbytehq/airbyte', date: '2026-12-02' }],
    });
  });

  it('caminho local segue a rota em inglês do site', () => {
    expect(caminhoLocal('/en/fundamentals/patterns/cqrs/', 'en')).toBe('fundamentals/patterns/cqrs.md');
    expect(caminhoLocal('/pt-BR/stacks/monolito_jvm_corporativo/', 'pt-BR')).toBe('stacks/monolito_jvm_corporativo.md');
  });
});

describe('formato 1 recusa o que o servidor não deve aceitar', () => {
  it('caminho local que sai do cache, absoluto ou com maiúscula', () => {
    for (const ruim of ['../x.md', '/etc/x.md', 'a/../b.md', 'A/b.md', 'a//b.md', 'a/b.txt']) expect(LocalPath.safeParse(ruim).success, ruim).toBe(false);
    expect(LocalPath.safeParse('fundamentals/patterns/cqrs.md').success).toBe(true);
  });

  it('fonte fora de content/<locale>/ ou com ..', () => {
    for (const ruim of ['package.json', 'content/guide/x.yaml', 'content/pt-BR/../../x.md', '/content/pt-BR/x.md'])
      expect(SourcePath.safeParse(ruim).success, ruim).toBe(false);
  });

  it('formato maior, versão fora de SemVer, site sem https e campo desconhecido', () => {
    const base = { format: 1, version: 'v1.0.0', locale: 'en', generatedAt: '2026-12-08', flows: {} };
    expect(FlowsSchema.safeParse(base).success).toBe(true);
    expect(FlowsSchema.safeParse({ ...base, format: 2 }).success).toBe(false);
    expect(FlowsSchema.safeParse({ ...base, version: 'main' }).success).toBe(false);
    expect(FlowsSchema.safeParse({ ...base, extra: 1 }).success).toBe(false);
    const manifest = { ...base, flows: undefined, site: 'http://exemplo.dev', repo: 'dono/kit', items: [], relations: [], files: [] };
    delete (manifest as { flows?: unknown }).flows;
    expect(ManifestSchema.safeParse(manifest).success).toBe(false);
    expect(ManifestSchema.safeParse({ ...manifest, site: 'https://exemplo.dev' }).success).toBe(true);
  });
});

describe('asset do guia com o conteúdo real do kit', () => {
  it('papéis, cargos com níveis, etapas de seleção, ritos com perguntas, competências, contexto e preços', () => {
    const guia = gerarGuia(process.cwd(), 'pt-BR', 'v0.0.0', '2026-12-08');
    expect(guia.roles.map((r) => r.id)).toEqual(expect.arrayContaining(['dev', 'qa', 'sre', 'tech_lead', 'pm']));
    const engenheiro = guia.positions.find((p) => p.levels.length > 2 && p.selection.length > 0);
    expect(engenheiro?.roles.every((r) => guia.roles.some((x) => x.id === r))).toBe(true);
    expect(guia.selectionStages.map((e) => e.id)).toEqual(expect.arrayContaining(engenheiro?.selection ?? []));
    expect(guia.rites.find((r) => r.id === 'rito_post_mortem')?.questions.length).toBeGreaterThan(0);
    expect(guia.context.map((c) => c.id)).toEqual(expect.arrayContaining(['porte', 'ponto_de_partida']));
    expect(guia.context.find((c) => c.id === 'porte')?.values).toEqual(['freelance', 'startup', 'pequena', 'media', 'grande']);
    expect(Object.keys(guia.prices).length).toBeGreaterThan(500);
    expect(guia.techniques.find((t) => t.id === 'tec_runbook')?.whenToUse.length).toBeGreaterThan(0);
    expect(Object.keys(guia.toolSizes).length).toBeGreaterThan(400);
    expect(guia.toolSizes.jira).toContain('grande');
    // One vocabulary of size (P6): what a tool declares is a value of the context variable, plus the old name for sek-mcp up to 2.13.
    const portes = new Set(Object.values(guia.toolSizes).flat());
    const doContexto = guia.context.find((c) => c.id === 'porte')?.values ?? [];
    expect([...portes].filter((p) => !doContexto.includes(p))).toEqual(['pessoa-fisica']);
    for (const [id, p] of Object.entries(guia.toolSizes)) expect(p.includes('pessoa-fisica'), id).toBe(p.includes('freelance'));
  }, 60_000);
});
