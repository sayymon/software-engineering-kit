// SPDX-License-Identifier: MIT
// Planted-defect cases for the 'dados' rules, used by the regression test.
// Each case mutates a copy of the real guide document. Single source: do not duplicate these in the tests.
export type Flags = { avisos?: boolean; completude?: boolean };
type D = any; // eslint-disable-line @typescript-eslint/no-explicit-any
export const CODES = ['CONDICAO_INVALIDA', 'CONDICAO_AUSENTE', 'VARIAVEL_ENUM_SEM_VALORES', 'VARIANTE_DUPLICADA', 'SUBTAREFA_EM_NAO_TAREFA', 'SUBTAREFA_ID_PADRAO', 'CONTEXTO_FORA_DE_GATEWAY', 'CONTEXTO_SEM_ENTRADA', 'CONTEXTO_VARIAVEL_NAO_CONTEXTUAL', 'CONTEXTO_DUPLICADO', 'DISPENSA_DE_INDISPENSAVEL', 'DISPENSA_DE_PROTECAO', 'DISPENSA_VARIAVEL_NAO_CONTEXTUAL', 'DISPENSA_SEM_SAIDA'];
export type Expected = { code: string; path: string; itemId: string };
export type Case = [name: string, plant: (doc: D) => Expected];

export const find = <T>(list: T[], pred: (x: T) => boolean): number => {
  const i = list.findIndex(pred);
  if (i < 0) throw new Error('no item in the real document for this planted defect');
  return i;
};
/** A gateway of the real guide that a context can skip. */
const idxDispensavel = (doc: D) => find(doc.decisoes, (d: D) => d.tipo === 'bifurcacao' && d.dispensavel_quando?.length);
/** A gateway of the real guide that varies by work context. */
export const idxComContexto = (doc: D) => find(doc.decisoes, (d: D) => d.por_contexto?.length);
export const varDe = (doc: D, tipo: string): D => doc.variaveis.find((v: D) => v.tipo === tipo && v.contexto !== true && (tipo !== 'enum' || v.valores?.length));

/** Replaces the `quando` of the first subtask that has one with a single term; returns its coordinates. */
function plantTermo(doc: D, termo: D, code = 'CONDICAO_INVALIDA', sufixo = ''): Expected {
  const i = find(doc.decisoes, (d: D) => d.subtarefas?.some((s: D) => s.quando));
  const k = find(doc.decisoes[i].subtarefas, (s: D) => s.quando);
  const sub = doc.decisoes[i].subtarefas[k];
  sub.quando = { todos: [termo] };
  return { code, path: `decisoes[${i}].subtarefas[${k}].quando.todos[0]${sufixo}`, itemId: sub.id };
}

export const cases: Case[] = [
  ['CONDICAO_INVALIDA com dois operadores', (doc) => plantTermo(doc, { var: varDe(doc, 'texto').id, igual: 'a', diferente: 'b' })],
  ['CONDICAO_INVALIDA sem operador', (doc) => plantTermo(doc, { var: varDe(doc, 'texto').id })],
  ['CONDICAO_INVALIDA operador numérico em variável não inteira', (doc) => plantTermo(doc, { var: varDe(doc, 'texto').id, maior_que: 1 }, 'CONDICAO_INVALIDA', '.maior_que')],
  ['CONDICAO_INVALIDA valor fora do domínio do enum', (doc) => plantTermo(doc, { var: varDe(doc, 'enum').id, igual: 'valor_que_nao_existe' }, 'CONDICAO_INVALIDA', '.igual')],
  ['CONDICAO_INVALIDA valor de "em" fora do domínio do enum', (doc) => plantTermo(doc, { var: varDe(doc, 'enum').id, em: [varDe(doc, 'enum').valores[0], 'fora'] }, 'CONDICAO_INVALIDA', '.em[1]')],
  ['CONDICAO_INVALIDA valor fora do domínio booleano', (doc) => plantTermo(doc, { var: varDe(doc, 'booleano').id, igual: 'talvez' }, 'CONDICAO_INVALIDA', '.igual')],
  ['CONDICAO_INVALIDA valor de tipo incompatível com inteiro', (doc) => plantTermo(doc, { var: varDe(doc, 'inteiro').id, igual: 'dois' }, 'CONDICAO_INVALIDA', '.igual')],
  ['CONDICAO_INVALIDA "em" com lista vazia', (doc) => plantTermo(doc, { var: varDe(doc, 'texto').id, em: [] }, 'CONDICAO_INVALIDA', '.em')],
  ['CONDICAO_AUSENTE em uso condicional de técnica sem `quando`', (doc) => {
    const i = find(doc.decisoes, (d: D) => d.tecnicas?.length);
    const d = doc.decisoes[i];
    d.tecnicas[0].uso = 'condicional';
    delete d.tecnicas[0].quando;
    return { code: 'CONDICAO_AUSENTE', path: `decisoes[${i}].tecnicas[0]`, itemId: d.id };
  }],
  ['VARIAVEL_ENUM_SEM_VALORES', (doc) => {
    const i = find(doc.variaveis, (v: D) => v.tipo === 'enum');
    delete doc.variaveis[i].valores;
    return { code: 'VARIAVEL_ENUM_SEM_VALORES', path: `variaveis[${i}].valores`, itemId: doc.variaveis[i].id };
  }],
  ['VARIANTE_DUPLICADA', (doc) => {
    const i = find(doc.artefatos, (a: D) => a.variantes?.length);
    const a = doc.artefatos[i];
    a.variantes.push(structuredClone(a.variantes[0]));
    return { code: 'VARIANTE_DUPLICADA', path: `artefatos[${i}].variantes[${a.variantes.length - 1}].nome`, itemId: a.id };
  }],
  ['SUBTAREFA_EM_NAO_TAREFA', (doc) => {
    const i = find(doc.decisoes, (d: D) => d.tipo !== 'tarefa');
    const modelo = doc.decisoes[find(doc.decisoes, (d: D) => d.subtarefas?.length)].subtarefas[0];
    const d = doc.decisoes[i];
    d.subtarefas = [{ ...structuredClone(modelo), id: `${d.id}_st1` }];
    return { code: 'SUBTAREFA_EM_NAO_TAREFA', path: `decisoes[${i}].subtarefas`, itemId: d.id };
  }],
  ['SUBTAREFA_ID_PADRAO', (doc) => {
    const i = find(doc.decisoes, (d: D) => d.subtarefas?.length);
    const sub = doc.decisoes[i].subtarefas[0];
    sub.id = `${doc.decisoes[i].id}_st0`;
    return { code: 'SUBTAREFA_ID_PADRAO', path: `decisoes[${i}].subtarefas[0].id`, itemId: sub.id };
  }],
  ['CONTEXTO_FORA_DE_GATEWAY', (doc) => {
    const i = find(doc.decisoes, (d: D) => d.tipo === 'tarefa');
    doc.decisoes[i].por_contexto = [{ quando: { todos: [{ var: 'porte', igual: 'freelance' }] } }];
    return { code: 'CONTEXTO_FORA_DE_GATEWAY', path: `decisoes[${i}].por_contexto`, itemId: doc.decisoes[i].id };
  }],
  ['CONTEXTO_SEM_ENTRADA', (doc) => {
    const i = idxComContexto(doc);
    const d = doc.decisoes[i];
    const lida = d.por_contexto[0].quando.todos[0].var;
    d.entradas = d.entradas.filter((e: string) => e !== lida);
    return { code: 'CONTEXTO_SEM_ENTRADA', path: `decisoes[${i}].entradas`, itemId: d.id };
  }],
  ['CONTEXTO_VARIAVEL_NAO_CONTEXTUAL', (doc) => {
    const i = idxComContexto(doc);
    const comum = varDe(doc, 'enum');
    doc.decisoes[i].por_contexto[0].quando = { todos: [{ var: comum.id, igual: comum.valores[0] }] };
    return { code: 'CONTEXTO_VARIAVEL_NAO_CONTEXTUAL', path: `decisoes[${i}].por_contexto[0].quando.todos[0].var`, itemId: doc.decisoes[i].id };
  }],
  ['CONTEXTO_DUPLICADO', (doc) => {
    const i = idxComContexto(doc);
    const pc = doc.decisoes[i].por_contexto;
    pc.push({ quando: structuredClone(pc[0].quando) });
    return { code: 'CONTEXTO_DUPLICADO', path: `decisoes[${i}].por_contexto[${pc.length - 1}].quando`, itemId: doc.decisoes[i].id };
  }],
  ['DISPENSA_DE_INDISPENSAVEL no próprio passo', (doc) => {
    const i = idxDispensavel(doc);
    doc.decisoes[i].indispensavel = 'Protege dados.';
    return { code: 'DISPENSA_DE_INDISPENSAVEL', path: `decisoes[${i}].dispensavel_quando`, itemId: doc.decisoes[i].id };
  }],
  ['DISPENSA_DE_INDISPENSAVEL pela raia chamada', (doc) => {
    const i = find(doc.decisoes, (d: D) => d.tipo === 'chamada' && d.dispensavel_quando?.length);
    doc.decisoes[find(doc.decisoes, (d: D) => d.raia === doc.decisoes[i].raia_chamada && d.tipo === 'bifurcacao')].indispensavel = 'Protege dados.';
    return { code: 'DISPENSA_DE_INDISPENSAVEL', path: `decisoes[${i}].dispensavel_quando`, itemId: doc.decisoes[i].id };
  }],
  ['DISPENSA_DE_PROTECAO', (doc) => {
    const i = idxDispensavel(doc);
    doc.decisoes[i].aprova = 'seguranca';
    return { code: 'DISPENSA_DE_PROTECAO', path: `decisoes[${i}].dispensavel_quando`, itemId: doc.decisoes[i].id };
  }],
  ['DISPENSA_VARIAVEL_NAO_CONTEXTUAL', (doc) => {
    const i = idxDispensavel(doc);
    const comum = varDe(doc, 'enum');
    doc.decisoes[i].dispensavel_quando[0].quando = { todos: [{ var: comum.id, igual: comum.valores[0] }] };
    return { code: 'DISPENSA_VARIAVEL_NAO_CONTEXTUAL', path: `decisoes[${i}].dispensavel_quando[0].quando.todos[0].var`, itemId: doc.decisoes[i].id };
  }],
  ['DISPENSA_SEM_SAIDA', (doc) => {
    const i = idxDispensavel(doc);
    delete doc.decisoes[i].dispensavel_quando[0].segue_por;
    return { code: 'DISPENSA_SEM_SAIDA', path: `decisoes[${i}].dispensavel_quando[0].segue_por`, itemId: doc.decisoes[i].id };
  }],
];

export const entries = cases.map(([name, plant]) => ({ name, plant, flags: {} as Flags }));
