// SPDX-License-Identifier: MIT
// Reads a message: questions with one right answer, type and subject asked, and the intent by similarity.
import { type Assunto, ASSUNTOS } from './busca';
import { normalizar } from './texto';

export type Intencao =
  | 'ajuda'
  | 'catalogo'
  | 'sobre_o_site'
  | 'buscar_ferramenta'
  | 'buscar_tecnica'
  | 'buscar_fundamento'
  | 'buscar_estudo'
  | 'buscar_fluxo'
  | 'responder'
  | 'fora_do_escopo';

export type Certa = 'saudacao' | 'agradecimento' | 'privacidade' | 'autoria' | 'ajuda' | 'mcp' | 'catalogo';

export type Tecnologia = 'transformers' | 'webassembly' | 'webllm' | 'embeddings' | 'quantizacao' | 'modelo';

/** Questions about what the bot itself runs on. "Ferramentas de embeddings" is not one: it searches the kit. */
export function sobreTecnologia(texto: string): Tecnologia | undefined {
  const t = normalizar(texto);
  if (/transformers?\.? ?js\b/.test(t)) return 'transformers';
  if (/web ?llm/.test(t)) return 'webllm';
  if (/web ?assembly|\bwasm\b/.test(t)) return 'webassembly';
  if (/(qual|que) (e )?(o )?(modelo|classificador)( de ia)?( que)? ?(vc|voce|esta|usa|usamos|do bot)/.test(t)) return 'modelo';
  const conceito =
    /^(?:(?:o que (?:e|sao)|como funciona[m]?|explica|me explica)\s+)?(?:(?:o|a|os|as)\s+)?(embeddings?|quantizacao)(?: de modelos)?[\s?!.]*$/.exec(t)?.[1];
  return conceito ? (conceito.startsWith('embedding') ? 'embeddings' : 'quantizacao') : undefined;
}

/** Questions the kit answers with one fixed text; no model decides them. */
export function perguntaCerta(texto: string): Certa | undefined {
  const t = normalizar(texto);
  // Only a message that is nothing but a greeting or thanks; "oi, preciso de testes" goes on.
  if (/^(oi+|ola|bom dia|boa tarde|boa noite|e ai|eai|hey|hello)[\s,!?.]*(tudo (bem|bom)|como vai)?[\s,!?.]*$/.test(t)) return 'saudacao';
  if (/^(valeu|vlw|obrigad\w+|thanks|show|legal|top)[\s!.]*$/.test(t)) return 'agradecimento';
  if (/(salva|guarda|armazena|coleta|envia)\w*.*(meu|minha|dados|algo|conversa)|privacidade/.test(t)) return 'privacidade';
  if (/quem (criou|fez|mantem|desenvolveu|e o autor)|autor do (kit|site)/.test(t)) return 'autoria';
  if (/(o que|que) (vc|voce) (sabe|faz|pode)( fazer)?|como (vc|voce) (pode me )?ajuda/.test(t)) return 'ajuda';
  if (/\bmcp\b/.test(t)) return 'mcp';
  if (/^(o )?catalogo\??$|no catalogo|catalogo o que/.test(t)) return 'catalogo';
  return undefined;
}

const TIPOS: ReadonlyArray<readonly [RegExp, string[]]> = [
  [/ferramenta/, ['ferramenta']],
  [/\bguias?\b/, ['guia-pratico']],
  [/design ?patt?erns?|\bgof\b|padr(ao|oes)\b/, ['padrao']],
  [/certifica/, ['certificacao']],
  [/jornada|trilha/, ['jornada']],
  [/tecnica|boas praticas/, ['tecnica']],
  [/algoritmo/, ['algoritmo']],
  [/estruturas? de dados/, ['estrutura-de-dados']],
];

export interface Leitura {
  tipos: string[];
  assunto?: string;
  carreira: boolean;
  novidade: boolean;
  estudo: boolean;
  perdido: boolean;
  projeto: boolean;
  definicao?: string;
  curta: boolean;
}

/** The subjects of the curated list come first; then the longest category name found in the text. */
export function ler(texto: string, derivados: readonly Assunto[] = []): Leitura {
  const t = normalizar(texto);
  return {
    tipos: [...new Set(TIPOS.filter(([r]) => r.test(t)).flatMap(([, ids]) => ids))],
    assunto: (ASSUNTOS.find((a) => a.fala.test(t)) ?? derivados.find((a) => a.fala.test(t)))?.id,
    carreira: /emprego|demit|relevante|perder (o |meu )?emprego|substitu|mercado de trabalho|ficar para tras/.test(t),
    novidade: /de novo\b|novidade|ultimas/.test(t),
    estudo: /estudar|aprender|estudando|por onde comec|me capacitar/.test(t),
    perdido: /perdid|confus|nao sei por onde/.test(t),
    projeto: /(toc|conduz|gerenci|entreg)\w* (um |o |meu )?projeto|demanda de projeto/.test(t),
    definicao: /^(o que (e|sao)|o que significa) (.+)$/.exec(t.replace(/[?.!]+$/, '').trim())?.[3],
    curta: t.split(/\s+/).length <= 5,
  };
}

const produto = (a: readonly number[], b: readonly number[]): number => a.reduce((n, v, i) => n + v * (b[i] as number), 0);

/** Compares a normalized vector with the examples of each intent (mean of the 3 closest). `folga` is the lead of the first. */
export function ordenarIntencoes(vetor: readonly number[], exemplos: Readonly<Partial<Record<Intencao, number[][]>>>): { ordem: Intencao[]; folga: number } {
  const notas = Object.entries(exemplos)
    .map(([intencao, vetores]) => {
      const melhores = (vetores as number[][])
        .map((v) => produto(vetor, v))
        .sort((a, b) => b - a)
        .slice(0, 3);
      return { intencao: intencao as Intencao, nota: melhores.reduce((a, b) => a + b, 0) / Math.max(melhores.length, 1) };
    })
    .sort((a, b) => b.nota - a.nota);
  return { ordem: notas.map((n) => n.intencao), folga: (notas[0]?.nota ?? 0) - (notas[1]?.nota ?? 0) };
}
