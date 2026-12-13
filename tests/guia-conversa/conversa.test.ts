// SPDX-License-Identifier: MIT
// Acceptance criteria of spec autoavaliacao-com-ia-local, from the owner's own conversations. Hand-written fixture.
import { paginaDe, relacionados } from '@lib/common/guia/pagina';
import { describe, expect, it } from 'vitest';
import type { ItemDoGuia } from '@lib/common/guia/busca';
import { type Estado, type Parte, responder } from '@lib/common/guia/conversa';
import { type Intencao, ordenarIntencoes, perguntaCerta, sobreTecnologia } from '@lib/common/guia/entender';
import { lerPerfil } from '@lib/common/guia/perfil';

const item = (id: string, tipo: string, nome: string, resto: Partial<ItemDoGuia> = {}): ItemDoGuia => ({
  id,
  tipo,
  nome,
  url: `/pt-BR/${id}/`,
  resumo: '',
  categorias: [],
  papeis: [],
  grupos: [],
  ref: 0,
  ...resto,
});
const indice = [
  item('chore', 'demanda', 'Tarefa operacional (chore)', { resumo: 'Manutenção de rotina.' }),
  item('projeto', 'demanda', 'Projeto', { resumo: 'Um esforço com começo e fim.' }),
  item('jornada_ciclo_ia', 'jornada', 'Ciclo de desenvolvimento com IA'),
  item('jornada_staff', 'jornada', 'De executor a referência'),
  item('competencia_era_ia', 'competencia', 'Era IA'),
  item('criar_agente', 'guia-pratico', 'Como criar um agente', { ref: 3 }),
  item('claude_code', 'ferramenta', 'Claude Code', { categorias: ['agente_codigo'], ref: 9 }),
  item('strategy', 'padrao', 'Strategy', { grupos: ['gof'] }),
  item('saga', 'padrao', 'Saga'),
];

const ids = (partes: Parte[]): string[] => partes.flatMap((p) => (p.parte === 'itens' ? p.itens.map((i) => i.id) : []));
const chaves = (partes: Parte[]): string[] => partes.flatMap((p) => (p.parte === 'texto' ? [p.chave] : []));
const falar = (fala: string, estado: Estado = { perfil: {} }, classificar?: () => Promise<{ ordem: Intencao[]; folga: number }>) =>
  responder(fala, estado, { indice, classificar });

describe('perguntas com resposta certa', () => {
  it.each([
    ['o que vc sabe fazer ?', 'guia.ajuda'],
    ['Olá o que vc sabe fazer ?', 'guia.ajuda'],
    ['quem criou o Kit aqui esse cara deve manjar muito em ? qual o nome ?', 'guia.autoria'],
    ['Vlw !!! vc salva algo meu em algum lugar ?', 'guia.privacidade'],
    ['o kit tem MCP?', 'guia.mcp'],
    ['catalogo', 'guia.catalogo'],
    ['oi', 'guia.saudacao'],
    ['Oi, tudo bem ?', 'guia.saudacao'],
    ['Vlw !!!', 'guia.agradecimento'],
  ])('%s', async (fala, chave) => {
    expect(chaves((await falar(fala)).partes)).toEqual([chave]);
  });

  it('uma frase comum não é pergunta certa', () => {
    expect(perguntaCerta('salvamos os arquivos no repositório do time')).toBeUndefined();
    expect(perguntaCerta('oi, preciso de uma ferramenta de testes')).toBeUndefined();
  });
});

describe('critérios das conversas do dono', () => {
  it('quem está perdido recebe um caminho em ordem: jornada, guias e só depois ferramentas', async () => {
    const r = await falar('Sou Staff Engineer estou estudando AI mas ainda me sinto perdido, o que recomenda eu estudar ?');
    expect(chaves(r.partes)).toEqual(['guia.acolhe']);
    expect(ids(r.partes)).toEqual(['jornada_ciclo_ia', 'criar_agente', 'claude_code']);
    expect(r.estado.perfil).toEqual({ role: 'dev', level: 'staff' });
  });

  it('tocar um projeto mostra o fluxo e, com IA, a jornada', async () => {
    expect(ids((await falar('como eu toco um projeto usando AI ?')).partes)).toEqual(['projeto', 'jornada_ciclo_ia']);
  });

  it('não repete a mesma lista duas vezes seguidas', async () => {
    const primeira = await falar('como eu toco um projeto?');
    const segunda = await falar('e como eu toco um projeto?', primeira.estado);
    expect(chaves(segunda.partes)).toEqual(['guia.ja_mostrei']);
  });

  it('"o que é um chore?" mostra a nota com a descrição', async () => {
    expect(ids((await falar('o que é um chore ?')).partes)).toEqual(['chore']);
  });

  it('medo de demissão não recebe promessa e ganha um caminho', async () => {
    const r = await falar('como me manter relevante e não ser demitido?');
    expect(chaves(r.partes)).toEqual(['guia.carreira']);
    expect(ids(r.partes)).toContain('jornada_staff');
  });

  it('GoF traz só os padrões do GoF', async () => {
    expect(ids((await falar('queria saber dos Design Patters tipo do GOf sabe')).partes)).toEqual(['strategy']);
  });

  it('"tem de IA?" continua o tipo pedido antes', async () => {
    const guias = await falar('guias práticos');
    expect(ids((await falar('Tem de IA ?', { ...guias.estado, ultima: '' })).partes)).toEqual(['criar_agente']);
  });

  it('pede novidades: avisa que a área não existe', async () => {
    expect(chaves((await falar('o que há de novo em ferramentas de IA?')).partes)).toEqual(['guia.sem_novidades']);
  });

  it('em dúvida pergunta; seguro e fora do kit diz que não sabe; sem classificador oferece o menu', async () => {
    const duvida = await falar('hum', undefined, async () => ({ ordem: ['catalogo', 'ajuda', 'responder'], folga: 0.001 }));
    expect(chaves(duvida.partes)).toEqual(['guia.confirmar']);
    const fora = await falar('me passa uma receita', undefined, async () => ({ ordem: ['fora_do_escopo', 'ajuda'], folga: 0.2 }));
    expect(chaves(fora.partes)).toEqual(['guia.fora']);
    expect(chaves((await falar('hum')).partes)).toEqual(['guia.nao_entendi']);
  });
});

describe('peças', () => {
  it('o perfil só muda quando a pessoa fala de si', () => {
    expect(lerPerfil('quero aprender testes')).toEqual({});
    expect(lerPerfil('sou QA pleno', { level: 'senior' })).toEqual({ role: 'qa', level: 'senior' });
  });

  it('ordena as intenções pela semelhança com os exemplos', () => {
    expect(ordenarIntencoes([1, 0], { ajuda: [[1, 0]], catalogo: [[0, 1]] })).toEqual({ ordem: ['ajuda', 'catalogo'], folga: 1 });
  });
});

describe('tecnologia do próprio bot', () => {
  it.each([
    ['Gostei como funciona o Transformer.js ?', 'transformers'],
    ['Transformer.js', 'transformers'],
    ['o que é WebAssembly', 'webassembly'],
    ['vocês usam WebLLM?', 'webllm'],
    ['o que são embeddings?', 'embeddings'],
    ['como funciona a quantização', 'quantizacao'],
    ['qual modelo você usa?', 'modelo'],
  ])('"%s" tem resposta própria, sem classificador', async (fala, chave) => {
    const r = await responder(fala, { perfil: {} }, { indice: [] });
    expect(r.partes[0]).toEqual({ parte: 'texto', chave: `guia.tec.${chave}` });
  });

  it('pedir ferramentas de embeddings continua sendo uma busca', () => {
    expect(sobreTecnologia('ferramentas de embeddings')).toBeUndefined();
  });

  it('não diz "anotado" quando nada foi anotado', async () => {
    const classificar = async () => ({ ordem: ['responder' as const], folga: 1 });
    const r = await responder('xyz', { perfil: {} }, { indice: [], classificar });
    expect(r.partes[0]).toEqual({ parte: 'texto', chave: 'guia.nao_entendi' });
  });
});

describe('contexto da página', () => {
  it.each([
    ['', 'home', 'inicio'],
    ['catalog/', 'area', 'catalogo'],
    ['flows/', 'area', 'fluxos'],
    ['journeys/', 'area', 'jornadas'],
    ['flows/bug/', 'demanda', 'demanda'],
    ['tools/exemplo/', 'tool', 'nota'],
    ['search/', 'search', 'geral'],
  ])('"%s" (%s) é a página %s', (caminho, tipo, pagina) => {
    expect(paginaDe(caminho, tipo)).toBe(pagina);
  });

  it('relacionados são os que dividem categoria com a página aberta', () => {
    const item = (id: string, categorias: string[], ref: number) => ({
      id,
      tipo: 'ferramenta',
      nome: id,
      url: `/x/${id}/`,
      resumo: '',
      categorias,
      papeis: [],
      grupos: [],
      ref,
    });
    const indice = [item('a', ['c1'], 0), item('b', ['c1'], 1), item('c', ['c2'], 9), item('d', ['c1'], 5)];
    expect(relacionados(indice, '/x/a/').map((i) => i.id)).toEqual(['d', 'b']);
    expect(relacionados(indice, '/x/nada/')).toEqual([]);
  });
});

describe('assuntos derivados das categorias', () => {
  const assuntos = [
    { id: 'observabilidade_apm', nome: 'Observabilidade e APM', aliases: ['tracing'] },
    { id: 'agente_codigo', nome: 'Agente de código', aliases: [] },
  ];
  const com = [...indice, item('datadog', 'ferramenta', 'Datadog', { categorias: ['observabilidade_apm'] })];
  it('entende o nome ou o apelido de uma categoria fora da lista à mão', async () => {
    const r = await responder('ferramentas de tracing', { perfil: {} }, { indice: com, assuntos });
    expect(ids(r.partes)).toEqual(['datadog']);
    expect(r.estado.assunto).toBe('observabilidade_apm');
  });
  it('sem a lista de categorias o assunto não é lido', async () => {
    const r = await responder('ferramentas de tracing', { perfil: {} }, { indice: com });
    expect(r.estado.assunto).toBeUndefined();
  });
});
