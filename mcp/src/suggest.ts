// SPDX-License-Identifier: MIT
// Contribution drafts (spec servidor-mcp, design "Contribuição"): similar items, a prefilled issue link for the kit's
// content_suggestion form and, for a new tool or technique, the draft in the kit's format with the PR steps. The server never
// sends anything: the person opens the link or the PR with their own account.

export const REPO_URL = 'https://github.com/sayymon/software-engineering-kit';
export const ISSUE_LIMIT = 8 * 1024;

export const KINDS = ['tool', 'technique', 'improvement', 'fix', 'step'] as const;
export type Kind = (typeof KINDS)[number];
export type SourceRef = { url: string; date?: string };
export type SuggestInput = { kind: Kind; title: string; description: string; sources: SourceRef[]; target?: string; version?: string };

/** Option labels of the `kind` dropdown in .github/ISSUE_TEMPLATE/content_suggestion.yml. */
export const KIND_OPTION: Record<Kind, string> = {
  tool: 'New tool or technique / Nova ferramenta ou técnica',
  technique: 'New tool or technique / Nova ferramenta ou técnica',
  improvement: 'Improvement to an existing note / Melhoria',
  fix: 'Fix to an existing note / Correção',
  step: 'Flow step / Passo de fluxo',
};

/** Kit style for content: no dashes used as punctuation and no emoji (check `estilo` of `npm run validate`). */
export function kitStyle(text: string): string {
  return text
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}/gu, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/^ | $/gm, '')
    .trim();
}

/** snake_case id from a title, as the kit ids (lower case ascii). */
export function idFrom(title: string): string {
  return (
    title
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 60) || 'nova_sugestao'
  );
}

function sourceLines(sources: SourceRef[]): string[] {
  return sources.map((s) => `- ${s.url} (${s.date ? `accessed ${s.date}` : 'não verificado: no access date'})`);
}

/**
 * Prefilled issue link, without a label: GitHub documents a 404 for a query parameter the person has no permission to use, and only
 * who triages the repository can label. The `origin` field marks where the issue came from.
 * The proposal is cut (with a notice) so the whole link stays under 8 KB.
 */
export function issueLink(input: SuggestInput): { url: string; truncated: boolean } {
  const build = (proposal: string) => {
    const params = new URLSearchParams({
      template: 'content_suggestion.yml',
      title: `[${input.kind}] ${input.title}`,
      kind: KIND_OPTION[input.kind],
      origin: 'sek-mcp',
      ...(input.target ? { target: input.target } : {}),
      proposal,
    });
    return `${REPO_URL}/issues/new?${params.toString()}`;
  };
  const full = [
    input.description,
    '',
    'Sources / Fontes:',
    ...(input.sources.length ? sourceLines(input.sources) : ['- none given / nenhuma (não verificado)']),
    ...(input.version ? ['', `Kit version / Versão do kit: ${input.version}`] : []),
  ].join('\n');
  let url = build(full);
  if (url.length <= ISSUE_LIMIT) return { url, truncated: false };
  const notice = '\n\n[cut by sek-mcp: the full text did not fit in the link; paste the rest here]';
  let size = full.length;
  while (size > 0) {
    size = Math.floor(size * 0.9);
    url = build(full.slice(0, size) + notice);
    if (url.length <= ISSUE_LIMIT) return { url, truncated: true };
  }
  return { url: build(notice.trim()), truncated: true };
}

const q = (s: string) => JSON.stringify(s);

/** Draft of a new tool note (`content/pt-BR/tools/catalog/<id>.md`), front matter in the `ferramenta` schema of the kit. */
export function toolDraft(input: SuggestInput, today: string): { path: string; content: string } {
  const id = idFrom(input.title);
  const website = input.sources.find((s) => s.url.startsWith('https://'))?.url;
  const description = kitStyle(input.description).split('\n')[0];
  const lines = [
    '---',
    `id: ${id}`,
    'tipo: ferramenta',
    `nome: ${q(kitStyle(input.title))}`,
    `descricao: ${q(description)}`,
    ...(website ? [`website: ${q(website)}`] : []),
    'categorias: []',
    `dataVerificacao: ${today}`,
    '---',
    `# ${kitStyle(input.title)}`,
    '',
    kitStyle(input.description),
    '',
    '## Referências',
    ...sourceLines(input.sources),
    '',
  ];
  return { path: `content/pt-BR/tools/catalog/${id}.md`, content: lines.join('\n') };
}

/** Draft of a new technique entry for `content/guide/catalogos/tecnicas.yaml` (list item under `tecnicas:`). */
export function techniqueDraft(input: SuggestInput): { path: string; content: string } {
  const id = `tec_${idFrom(input.title)}`.slice(0, 64);
  const lines = [
    `  - id: ${id}`,
    `    nome: ${q(kitStyle(input.title))}`,
    `    descricao: ${q(kitStyle(input.description).split('\n')[0])}`,
    '    quando_usar:',
    `    - ${q('preencher: situação em que a técnica ajuda')}`,
    '    quando_evitar:',
    `    - ${q('preencher: situação em que a técnica atrapalha')}`,
    '    status: rascunho',
    '    publico: false',
  ];
  return { path: 'content/guide/catalogos/tecnicas.yaml', content: `${lines.join('\n')}\n` };
}

export function prSteps(kind: Kind, path: string): string[] {
  return [
    `Fork ${REPO_URL} and create a branch (e.g. content/${kind}-<id>).`,
    kind === 'technique'
      ? `Append the entry to ${path}, under tecnicas:, and fill quando_usar and quando_evitar.`
      : `Create ${path} with the draft and fill the categories.`,
    ...(kind === 'tool' ? ['Add a price plan in content/data/precos, or the reason in tools/precos/sem-plano.json (npm run validate requires one).'] : []),
    'Run npm ci, npm run ids:lock and npm run validate until it passes.',
    `Open the PR with a Conventional Commits title, e.g. "feat(content): ${kind === 'technique' ? 'técnica' : 'ferramenta'} <name>", citing the sources with access dates.`,
    'Ask the person before running each git or gh command: the PR goes out from their account.',
  ];
}
