// SPDX-License-Identifier: MIT
// Editorial style of the content tree (spec revisao-editorial-agnostica, R4.1): no dashes used as punctuation and no emojis.
// Since correcoes-da-avaliacao D01 (lote 0 da sessao-editorial): no Obsidian Dataview expression either, the site does not run it.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { PORTES_DO_CATALOGO } from '@lib/catalog/schema/porte';
import { fail, na, ok, type Check } from '../types';

const EXT = new Set(['.md', '.yaml', '.yml', '.json']);
/** Em and en dash. */
const TRAVESSAO = /[–—]/u;
/** Inline Dataview expression (`= this.campo`): the site would show it as raw code. */
const DATAVIEW = /`=\s*this\./;
/** Pictographs, except typographic symbols that Unicode also classifies as such (copyright, trademark, arrows). */
const EMOJI = /(?![©®™↔-↪])\p{Extended_Pictographic}|[️‍]/u;

/** Lines written for any tool: alone, they tell the reader nothing about this one (spec lacunas-por-papel, area of DevOps, DO5). */
const NAO_UTILIZAR_DE_MODELO = [
  'Quando suporte dedicado, SLA ou recursos corporativos forem requisito.',
  'Quando o orçamento precisa ser zero ou o requisito é o máximo de recursos corporativos.',
  'Quando o orçamento é restrito e as faixas mais baratas já resolvem o problema.',
  'Quando uma opção mais simples da mesma categoria já resolve o problema.',
];
/** Categories already rewritten. The list grows as others are (owner decision of 2026-12-05). */
const COM_MOTIVO_PROPRIO = /\[\[(ci_cd_deploy|infraestrutura_como_codigo|containers_orquestracao|gerenciamento_de_segredos|senhas_segredos)\|/;

/** True when "Quando NÃO utilizar" of a tool of those categories has only lines that fit any tool. */
export function soTextoDeModelo(nota: string): boolean {
  if (!/^tipo: ferramenta$/m.test(nota) || !COM_MOTIVO_PROPRIO.test(nota.split(/^---$/m)[1] ?? '')) return false;
  const linhas = (/### Quando NÃO utilizar\r?\n((?:- .*(?:\r?\n|$))+)/.exec(nota)?.[1] ?? '').split(/\r?\n/).filter(Boolean);
  return linhas.length > 0 && linhas.every((l) => NAO_UTILIZAR_DE_MODELO.includes(l.slice(2)));
}

/** True when a tool of those categories declares every company size, so the field separates nothing. Warning only: some tools do fit all. */
export function porteSemDistincao(nota: string): boolean {
  const frente = nota.split(/^---\r?$/m)[1] ?? '';
  if (!/^tipo: ferramenta\r?$/m.test(frente) || !COM_MOTIVO_PROPRIO.test(frente)) return false;
  const porte = /^porte:\r?\n((?: {2}- .*(?:\r?\n|$))+)/m.exec(frente)?.[1] ?? '';
  return PORTES_DO_CATALOGO.every((p) => new RegExp(`^ {2}- ${p}\\r?$`, 'm').test(porte));
}

function arquivos(dir: string, out: string[] = []): string[] {
  for (const nome of readdirSync(dir).sort()) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) arquivos(caminho, out);
    else if (EXT.has(extname(nome))) out.push(caminho);
  }
  return out;
}

export const estilo: Check = {
  name: 'estilo',
  description:
    'no em or en dash, no emoji and no Dataview expression in content/; a DevOps tool says when not to use it in its own terms, and the ones that declare every company size are counted (warning only)',
  run(ctx) {
    if (!existsSync(ctx.contentRoot)) return na('no content folder');
    const lista = arquivos(ctx.contentRoot);
    const problemas: string[] = [];
    const portes: string[] = [];
    for (const arquivo of lista) {
      const texto = readFileSync(arquivo, 'utf8');
      if (arquivo.endsWith('.md') && soTextoDeModelo(texto)) problemas.push(`${relative(ctx.root, arquivo)} "Quando NÃO utilizar" só tem texto de modelo`);
      if (arquivo.endsWith('.md') && porteSemDistincao(texto)) portes.push(relative(ctx.root, arquivo));
      texto.split('\n').forEach((linha, i) => {
        const onde = `${relative(ctx.root, arquivo)}:${i + 1}`;
        if (TRAVESSAO.test(linha)) problemas.push(`${onde} travessão`);
        if (EMOJI.test(linha)) problemas.push(`${onde} emoji`);
        if (DATAVIEW.test(linha)) problemas.push(`${onde} expressão Dataview`);
      });
    }
    return problemas.length
      ? fail(problemas)
      : ok(`${lista.length} files${portes.length ? `; aviso: ${portes.length} ferramenta(s) de DevOps com todos os portes` : ''}`);
  },
};
