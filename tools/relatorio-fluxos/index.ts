// SPDX-License-Identifier: MIT
// npm run relatorio:fluxos [-- --json]
// How complete the demand flows are, per demand: objective, questions per task, subtasks, RACI, artifacts, tool categories and gates (spec fluxos-e-casos-de-uso).
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadGuideDoc } from '@lib/flows/guide/load';
import { papeisDasCategorias, passosPorCategoria } from '@lib/catalog/papeis-derivados';
import { parseWikilinks } from '@lib/common/wikilinks';
import { citacoesDoGuia } from '@lib/flows';
import { loadContent } from '@lib/kit';
import { medirFluxos, passagensSemLigacao, PERGUNTAS_MAX, PERGUNTAS_MIN, somarMedicao, type MedicaoDemanda } from '@lib/flows/medicao';

const root = fileURLToPath(new URL('../../', import.meta.url));
const guia = loadGuideDoc(join(root, 'content/guide'));
const linhas = medirFluxos(guia);
const total = somarMedicao(linhas);

/** Macro use cases of software engineering; the others (personal life, devices, commerce) have no role by design (Requirement 6). */
const MACROS_DE_ENGENHARIA = new Set(['desenvolvimento_de_software', 'infraestrutura_devops_e_seguranca']);

/** Correlation of the Catalogo with the roles (spec experiencia-por-papel): only informs, nothing fails because of it. */
function correlacao() {
  const passos = passosPorCategoria(citacoesDoGuia(guia));
  const notas = loadContent(join(root, 'content'), 'pt-BR').entities;
  const ids = (v: unknown): string[] => (Array.isArray(v) ? v : v ? [v] : []).map((x) => parseWikilinks(String(x))[0]?.id ?? String(x));
  const medir = (tipo: string) => {
    const lista = notas
      .filter((e) => e.tipo === tipo)
      .map((e) => {
        const d = e.data as Record<string, unknown>;
        const id = String(d.id);
        return { id, macro: ids(d.macro)[0], papeis: papeisDasCategorias(tipo === 'categoria' ? [id] : ids(d.categorias), (c) => passos.get(c)).length };
      });
    const sem = lista.filter((x) => !x.papeis);
    return { total: lista.length, comPapel: lista.length - sem.length, sem };
  };
  const resumo = (m: ReturnType<typeof medir>, sem = m.sem) => ({ total: m.total, comPapel: m.comPapel, semPapel: sem.map((x) => x.id).sort() });
  const casos = medir('caso-de-uso');
  return {
    categorias: resumo(medir('categoria')),
    ferramentas: resumo(medir('ferramenta')),
    /** `semPapel` lists only the engineering ones. */
    casosDeUso: resumo(
      casos,
      casos.sem.filter((x) => MACROS_DE_ENGENHARIA.has(x.macro ?? x.id) || MACROS_DE_ENGENHARIA.has(x.id)),
    ),
  };
}
const papeis = correlacao();
const passagens = passagensSemLigacao(guia);

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ linhas, total, correlacao: papeis, passagensSemLigacao: passagens }, null, 1));
} else {
  const col = (v: string | number, n: number) => String(v).padStart(n);
  const tabela = (titulo: string, campos: Array<[string, (m: MedicaoDemanda) => string | number]>) => {
    console.log(`\n${titulo}`);
    console.log(`  ${'demanda'.padEnd(16)} ${campos.map(([c]) => col(c, 9)).join(' ')}`);
    for (const m of [...linhas, total]) console.log(`  ${m.demanda.padEnd(16)} ${campos.map(([, f]) => col(f(m), 9)).join(' ')}`);
  };
  const de = (m: MedicaoDemanda, n: number) => `${n}/${m.tarefas}`;
  tabela('Tarefas: texto do playbook', [
    ['tarefas', (m) => m.tarefas],
    ['publicadas', (m) => m.tarefasPublicadas],
    ['resumo', (m) => de(m, m.comResumo)],
    ['objetivo', (m) => de(m, m.comObjetivo)],
    ['fazer', (m) => de(m, m.comFazer)],
    ['evitar', (m) => de(m, m.comEvitar)],
  ]);
  tabela(`Perguntas-chave (faixa ${PERGUNTAS_MIN} a ${PERGUNTAS_MAX} por tarefa)`, [
    ['perguntas', (m) => m.perguntas],
    ['sem perg.', (m) => m.tarefasSemPergunta],
    ['poucas', (m) => m.tarefasPoucasPerguntas],
    ['muitas', (m) => m.tarefasMuitasPerguntas],
    ['sem regis.', (m) => m.perguntasSemRegistro],
    ['regis.fora', (m) => m.perguntasRegistroForaDasSaidas],
  ]);
  tabela('Subtarefas, artefatos, técnicas e categorias de ferramenta (tarefas que têm)', [
    ['subtar.', (m) => m.subtarefas],
    ['c/subt.', (m) => de(m, m.tarefasComSubtarefas)],
    ['entrada', (m) => de(m, m.comEntrada)],
    ['saida', (m) => de(m, m.comSaida)],
    ['tecnica', (m) => de(m, m.comTecnica)],
    ['cat.ferr', (m) => de(m, m.comCategoriaDeFerramenta)],
  ]);
  tabela('RACI das tarefas (papel, apoio, consultado, informado) e gates', [
    ['papel', (m) => de(m, m.comPapel)],
    ['apoio', (m) => de(m, m.comApoio)],
    ['consult.', (m) => de(m, m.comConsultado)],
    ['inform.', (m) => de(m, m.comInformado)],
    ['gates', (m) => m.gates],
    ['g.apoio', (m) => `${m.gatesComApoio}/${m.gates}`],
    ['g.consul', (m) => `${m.gatesComConsultado}/${m.gates}`],
    ['g.entrada', (m) => `${m.gatesComEntrada}/${m.gates}`],
    ['g.saida', (m) => `${m.gatesComSaida}/${m.gates}`],
    ['dispensa', (m) => m.dispensaveis],
    ['fixos', (m) => m.indispensaveis],
  ]);
  console.log('\nCorrelação com papéis (derivada das categorias que os passos citam; só informa)');
  for (const [nome, m] of [
    ['categorias', papeis.categorias],
    ['ferramentas', papeis.ferramentas],
    ['casos de uso', papeis.casosDeUso],
  ] as const)
    console.log(`  ${nome.padEnd(16)} com papel ${m.comPapel}/${m.total}`);
  console.log(`  categorias que nenhum passo cita: ${papeis.categorias.semPapel.join(', ')}`);
  console.log(`  casos de uso de engenharia sem papel: ${papeis.casosDeUso.semPapel.join(', ') || 'nenhum'}`);
  console.log('  ferramentas sem papel: lista completa em --json');
  console.log(`\nPassagens para outra demanda só no texto, sem ligação: ${passagens.length || 'nenhuma'}`);
  for (const p of passagens) console.log(`  ${p.no} -> ${p.destino}: ${p.texto}`);
}
