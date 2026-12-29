// SPDX-License-Identifier: MIT
// `npm run validate -- --self-test`: runs every check against temporary roots with known good and bad content
// and confirms each check reports what it should.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { CHECKS } from './checks';
import { createContext } from './context';
import type { CheckStatus } from './types';

type Files = Record<string, string>;

const BLOCKLIST = '# test blocklist\nacme-internal\nre:tok_[0-9]{4}\n';
const entity = (id: string, extra = '', body = 'Texto limpo.') =>
  `---\nid: ${id}\ntipo: funcionalidade\nnome: Funcionalidade ${id}\npublico: false\n${extra}---\n${body}\n`;

/** A use case that requires audio in, and a model that only takes text (check `coerencia`). `extra` goes right after the modalities. */
const CASO_DE_VOZ =
  '---\nid: voz\ntipo: caso-de-uso\nnome: Voz\nnivel: caso\npublico: false\nmodalidadesExigidas:\n  entrada:\n    - audio\n---\nTexto limpo.\n';
const modeloDeTexto = (extra: string) => `---\nid: m1\ntipo: modelo\nnome: M1\npublico: false\nmodalidadesEntrada:\n  - texto\n${extra}---\nTexto limpo.\n`;

function root(files: Files): string {
  const dir = mkdtempSync(join(tmpdir(), 'kit-selftest-'));
  const all: Files = { 'config/public-terms.txt': BLOCKLIST, ...files };
  for (const [rel, text] of Object.entries(all)) {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), text);
  }
  return dir;
}

type Scenario = { name: string; files: Files; expect: Record<string, CheckStatus> };

const SCENARIOS: Scenario[] = [
  {
    name: 'row declaring an unknown use case fails links',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/tabela/x.json': JSON.stringify([{ id: 'r', casosDeUso: ['sumiu'] }]),
    },
    expect: { links: 'fail' },
  },
  {
    name: 'prices of an unknown product fail precos',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/precos/x/sumiu.json': JSON.stringify({
        produto: 'sumiu',
        planos: [{ cobranca: 'gratuito', valorUSD: 0, fonte: 'https://x.dev/p', data: '2026-11-21' }],
      }),
    },
    expect: { precos: 'fail' },
  },
  {
    name: 'prices of a table row pass precos',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/tabela/x.json': JSON.stringify([{ id: 'r' }]),
      'content/data/precos/outros/r.json': JSON.stringify({
        produto: 'r',
        planos: [{ cobranca: 'gratuito', valorUSD: 0, fonte: 'https://x.dev/p', data: '2026-11-21' }],
      }),
    },
    expect: { precos: 'ok' },
  },
  {
    name: 'prices in the wrong folder fail precos',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/tabela/x.json': JSON.stringify([{ id: 'r' }]),
      'content/data/precos/errada/r.json': JSON.stringify({
        produto: 'r',
        planos: [{ cobranca: 'gratuito', valorUSD: 0, fonte: 'https://x.dev/p', data: '2026-11-21' }],
      }),
    },
    expect: { precos: 'fail' },
  },
  {
    name: 'measured latency of a note that is not a model fails medicoes',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/medicoes/alfa.yaml':
        'modelo: alfa\nmedicoes:\n- provedor: varios\n  ttftMs: 500\n  percentil: p50\n  metodo: x\n  quemMediu: X\n  licenca: CC BY 4.0\n  fonte: https://x.dev/p\n  data: 2026-11-21\n',
    },
    expect: { medicoes: 'fail' },
  },
  {
    name: 'measured latency without a number fails medicoes',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/medicoes/m.yaml':
        'modelo: m\nmedicoes:\n- provedor: varios\n  # sem número\n  percentil: p50\n  metodo: x\n  quemMediu: X\n  licenca: CC BY 4.0\n  fonte: https://x.dev/p\n  data: 2026-11-21\n',
    },
    expect: { medicoes: 'fail' },
  },
  {
    name: 'DevOps tool with only template lines in "Quando NÃO utilizar" fails estilo',
    files: {
      'content/pt-BR/tools/alfa.md':
        '---\nid: alfa\ntipo: ferramenta\ncategorias:\n  - "[[ci_cd_deploy|CI-CD e deploy]]"\n---\n### Quando NÃO utilizar\n- Quando o orçamento é restrito e as faixas mais baratas já resolvem o problema.\n',
    },
    expect: { estilo: 'fail' },
  },
  {
    name: 'highlight pointing to a note that is not a category fails destaques',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/tabela/x.json': JSON.stringify([{ id: 'r', destaques: [{ categoria: 'alfa', nivel: 'essencial', criterio: 'x' }] }]),
    },
    expect: { destaques: 'fail' },
  },
  {
    name: 'repeated highlight fails destaques',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/tabela/x.json': JSON.stringify([
        {
          id: 'r',
          destaques: [
            { categoria: 'alfa', nivel: 'essencial', criterio: 'x' },
            { categoria: 'alfa', nivel: 'essencial', criterio: 'y' },
          ],
        },
      ]),
    },
    expect: { destaques: 'fail' },
  },
  {
    name: 'highlight with an unknown variation fails destaques',
    files: {
      'content/pt-BR/tools/uc.md': '---\nid: uc\ntipo: caso-de-uso\nnome: Uc\npublico: false\nnivel: caso\n---\nTexto limpo.\n',
      'content/data/tabela/x.json': JSON.stringify([{ id: 'r', destaques: [{ casoDeUso: 'uc', variacao: 'sumiu', nivel: 'essencial', criterio: 'x' }] }]),
    },
    expect: { destaques: 'fail' },
  },
  {
    name: 'criterion of quality without independent evidence fails destaques',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/recomendacao/criterios.yaml':
        'criterios:\n- id: cr_x\n  nome: X\n  nivel: qualidade-maxima\n  tipos: [ferramenta]\n  regra: Regra.\n  desempate: Desempate.\n  evidencias_minimas:\n  - {tipo: documentacao-oficial, quantidade: 1, independente: false}\n  validade_dias: 90\n  papel_padrao: dev\n',
    },
    expect: { destaques: 'fail' },
  },
  {
    name: 'abstract note linking to a tool fails nivel',
    files: {
      'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: Pat\npublico: false\n---\nVeja [[ferr]].\n',
      'content/pt-BR/tools/ferr.md': '---\nid: ferr\ntipo: ferramenta\nnome: Ferr\npublico: false\n---\nTexto limpo.\n',
    },
    expect: { nivel: 'fail' },
  },
  {
    name: 'tool linking to an abstract note passes nivel',
    files: {
      'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: Pat\npublico: false\n---\nTexto limpo.\n',
      'content/pt-BR/tools/ferr.md': '---\nid: ferr\ntipo: ferramenta\nnome: Ferr\npublico: false\n---\nVeja [[pat]].\n',
    },
    expect: { nivel: 'ok' },
  },
  {
    name: 'note outside rascunho without a review batch fails publicacao',
    files: { 'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: Pat\npublico: false\nstatus: publicado\n---\nTexto limpo.\n' },
    expect: { publicacao: 'fail' },
  },
  {
    name: 'batch that keeps an item in rascunho without the reason fails publicacao',
    files: {
      'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: Pat\npublico: false\n---\nTexto limpo.\n',
      'content/data/editorial/lotes/01-x.yaml': 'lote: 1\nnome: x\ndata: 2026-12-10\npapel: arquiteto\nitens:\n- {id: pat, estado: rascunho}\n',
    },
    expect: { publicacao: 'fail' },
  },
  {
    name: 'draft without a batch passes publicacao',
    files: { 'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: Pat\npublico: false\n---\nTexto limpo.\n' },
    expect: { publicacao: 'ok' },
  },
  {
    name: 'alias claimed by two glossary terms fails glossario',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa', 'descricao: Um.\nglossario: true\naliases: [Portão]\n'),
      'content/pt-BR/tools/beta.md': entity('beta', 'descricao: Dois.\nglossario: true\naliases: [portao]\n'),
    },
    expect: { glossario: 'fail' },
  },
  {
    name: 'glossary term that another conceptual note already explains fails glossario',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa', 'descricao: Um.\nglossario: true\naliases: [SLA]\n'),
      'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: SLA (acordo)\npublico: false\n---\nTexto limpo.\n',
    },
    expect: { glossario: 'fail' },
  },
  {
    name: 'label with a term that nobody declared fails glossario',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa', 'descricao: Um.\nglossario: true\naliases: [SLA]\n'),
      'site/src/common/i18n/pt-BR.json': '{ "x.rotulo": "SLA" }',
    },
    expect: { glossario: 'fail' },
  },
  {
    name: 'glossary term with a long definition fails glossario',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', `descricao: ${'a'.repeat(161)}\nglossario: true\n`) },
    expect: { glossario: 'fail' },
  },
  {
    name: 'fonte_ids outside the note and the catalog fails fontes',
    files: { 'content/pt-BR/tools/pat.md': '---\nid: pat\ntipo: padrao\nnome: Pat\npublico: false\nfonte_ids: [sumiu]\n---\nTexto limpo.\n' },
    expect: { fontes: 'fail' },
  },
  {
    name: 'dash and emoji fail estilo',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', '', '## \u{1F4DD} Título\nUm \u2014 dois.') },
    expect: { estilo: 'fail' },
  },
  {
    name: 'a Dataview expression fails estilo (correcoes-da-avaliacao D01)',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', '', 'Família: `= this.familia`') },
    expect: { estilo: 'fail' },
  },
  {
    name: 'a variation id no use case defines fails links (correcoes-da-avaliacao D02)',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', 'variacoes:\n  - arq-inexistente\n') },
    expect: { links: 'fail' },
  },
  {
    name: 'symbols, box drawing and hyphen pass estilo',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', '', '\u00A9 \u2318 \u251C\u2500 \u2192 pré-venda') },
    expect: { estilo: 'ok' },
  },
  {
    name: 'clean content passes',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa', '', 'Veja [[beta]].'),
      'content/pt-BR/tools/beta.md': entity('beta'),
      'content/ids.lock.json': JSON.stringify({ entities: ['alfa', 'beta'], guides: {} }),
      'README.md': 'Kit de engenharia.\n',
    },
    expect: { schema: 'ok', links: 'ok', ids: 'ok', 'ids-lock': 'ok', duplicates: 'ok', terms: 'ok', licenses: 'na' },
  },
  {
    name: 'duplicate id, wrong file name and invalid id fail ids',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/pt-BR/tools/alfa2.md': entity('alfa'),
      'content/pt-BR/tools/Gama-Ruim.md': entity('Gama-Ruim'),
    },
    expect: { ids: 'fail' },
  },
  {
    name: 'overlay without pt-BR source fails ids',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa'), 'content/en/tools/orfa.md': '---\nid: orfa\n---\n' },
    expect: { ids: 'fail' },
  },
  {
    name: 'locked id that disappeared fails ids-lock',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/ids.lock.json': JSON.stringify({ entities: ['alfa', 'sumiu'], guides: {} }),
    },
    expect: { 'ids-lock': 'fail', ids: 'ok' },
  },
  {
    name: 'new id missing from the lock fails ids-lock',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/pt-BR/tools/beta.md': entity('beta'),
      'content/ids.lock.json': JSON.stringify({ entities: ['alfa'], guides: {} }),
    },
    expect: { 'ids-lock': 'fail', ids: 'ok' },
  },
  {
    name: 'planted blocked term (case and accent variant) fails terms',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', '', 'Veio do ACME-INTERNAL.'), 'README.md': 'ok\n' },
    expect: { terms: 'fail' },
  },
  {
    name: 'planted token in docs fails terms',
    files: { 'docs/nota.md': 'chave tok_1234 vazou\n' },
    expect: { terms: 'fail' },
  },
  {
    name: 'broken wikilink fails links',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', '', 'Veja [[inexistente]].') },
    expect: { links: 'fail' },
  },
  {
    name: 'schema violation fails schema',
    files: { 'content/pt-BR/tools/alfa.md': entity('alfa', 'campo_extra: 1\n') },
    expect: { schema: 'fail' },
  },
  {
    name: 'repeated title of the same tipo fails duplicates',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa').replace('Funcionalidade alfa', 'Mesmo Título'),
      'content/pt-BR/tools/beta.md': entity('beta').replace('Funcionalidade beta', 'mesmo titulo'),
    },
    expect: { duplicates: 'fail' },
  },
  {
    name: 'a list that repeats a link fails coerencia',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa', 'relacoes:\n  - "[[beta|Beta]]"\n  - "[[beta|Outro nome]]"\n'),
      'content/pt-BR/tools/beta.md': entity('beta'),
    },
    expect: { coerencia: 'fail' },
  },
  {
    name: 'a model that declares a use case without the modality it requires fails coerencia',
    files: { 'content/pt-BR/tools/voz.md': CASO_DE_VOZ, 'content/pt-BR/tools/m1.md': modeloDeTexto('casosDeUso:\n  - "[[voz|Voz]]"\n') },
    expect: { coerencia: 'fail' },
  },
  {
    name: 'a highlight of a model for a use case it cannot serve fails coerencia',
    files: { 'content/pt-BR/tools/voz.md': CASO_DE_VOZ, 'content/pt-BR/tools/m1.md': modeloDeTexto('destaques:\n  - casoDeUso: voz\n') },
    expect: { coerencia: 'fail' },
  },
  {
    name: 'a model with the required modality passes coerencia',
    files: {
      'content/pt-BR/tools/voz.md': CASO_DE_VOZ,
      'content/pt-BR/tools/m1.md': modeloDeTexto('  - audio\ncasosDeUso:\n  - "[[voz|Voz]]"\n'),
    },
    expect: { coerencia: 'ok' },
  },
  {
    name: 'two table rows with the same url (scheme, www and trailing slash aside) fail duplicates',
    files: {
      'content/pt-BR/tools/alfa.md': entity('alfa'),
      'content/data/tabela/x.json': JSON.stringify([
        { id: 'drone', url: 'https://www.drone.io' },
        { id: 'drone-ci', url: 'https://drone.io/' },
      ]),
    },
    expect: { duplicates: 'fail' },
  },
  {
    name: 'empty repository reports not applicable instead of failing',
    files: {},
    expect: { schema: 'na', links: 'na', ids: 'na', 'ids-lock': 'na', duplicates: 'na', terms: 'ok' },
  },
];

export async function selfTest(): Promise<{ passed: number; failures: string[] }> {
  const failures: string[] = [];
  let passed = 0;
  const names = new Set(CHECKS.map((c) => c.name));
  for (const required of ['schema', 'links', 'ids', 'ids-lock', 'duplicates', 'terms', 'licenses']) {
    if (names.has(required)) passed++;
    else failures.push(`check "${required}" is not registered`);
  }
  for (const scenario of SCENARIOS) {
    const dir = root(scenario.files);
    try {
      const ctx = createContext(dir);
      for (const check of CHECKS) {
        const wanted = scenario.expect[check.name];
        if (!wanted) continue;
        const result = await check.run(ctx);
        if (result.status === wanted) passed++;
        else
          failures.push(`${scenario.name}: ${check.name} returned ${result.status}, expected ${wanted} (${result.problems.join('; ') || result.info || ''})`);
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
  return { passed, failures };
}
