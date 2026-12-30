// SPDX-License-Identifier: MIT
// Notes of the flows tipos: the demand (its page is the flow), the conceptual notes of the guide and the guide items
// anchored on the page that hosts them. Registered in site/src/notas.ts (task 4.5).
import { type Campos, type NotasPorTipo, notaConceitual } from '../../common/render/entity';
import { lugarDaPerspectiva, renderDemand, seletorDeDemanda } from './flow';
import { aprendizadoDoPapel, corpoDoPapel, ferramentasDoPapel } from './papel';
import { html } from '../../common/render/html';
import { corpoDaFonte } from './fonte';
import { corpoDoTipoDeArtefato } from './tipo-de-artefato';

const CAMPOS: Record<string, Campos> = {
  tecnica: { facts: [], rels: ['relacoes'] },
  estrategia: { facts: [], rels: [] },
  requisito: { facts: ['categoria'], rels: ['relacoes'] },
  raia: { facts: ['responsabilidade', 'orquestradora'], rels: ['relacoes'] },
  tarefa: { facts: ['rotulo', 'condicao'], rels: ['relacoes'] },
  decisao: { facts: ['rotulo', 'condicao'], rels: ['relacoes'] },
  no: { facts: ['no_tipo', 'rotulo', 'condicao', 'retorno'], rels: [] },
  subtarefa: { facts: ['rotulo', 'descricao', 'exemplo', 'responsavel', 'porque'], rels: [] },
  playbook: { facts: ['resumo', 'exemplo', 'fazer', 'evitar'], rels: [] },
  pergunta: { facts: ['texto'], rels: [] },
  celula: { facts: ['perguntas_chave'], rels: [] },
  artefato: { facts: ['artefato_tipo', 'subtipo', 'exemplo'], rels: ['relacoes'] },
  variavel: { facts: ['variavel_tipo', 'exemplo', 'inicial'], rels: ['relacoes'] },
  papel: { facts: ['atuacao_de_agente', 'exemplo', 'responsabilidades'], rels: ['relacoes'] },
  rito: { facts: ['nivel', 'ordem', 'cadencia', 'duracao', 'objetivo', 'premissas', 'comportamentos_esperados', 'evitar', 'exemplo'], rels: ['relacoes'] },
  'tipo-de-artefato': { facts: ['artefato_tipo', 'legado'], rels: ['relacoes'] },
  'categoria-ferramenta': { facts: ['custo', 'beneficio', 'dependencia_fornecedor'], rels: ['relacoes'] },
  'fonte-guia': {
    facts: ['fonte_tipo', 'publicador', 'edicao', 'link', 'acesso', 'licenca', 'consultado_em', 'status_revisao', 'proxima_revisao', 'ferramenta'],
    rels: [],
  },
  'padrao-guia': { facts: [], rels: ['relacoes'] },
};

const CONCEITUAIS = new Set(['tecnica', 'estrategia', 'requisito']);

export const NOTAS_FLOWS: NotasPorTipo = {
  demanda: { campos: { facts: [], rels: [] }, corpo: renderDemand, soCorpo: true, migalha: seletorDeDemanda, aoLadoDoNome: lugarDaPerspectiva },
  ...Object.fromEntries(Object.entries(CAMPOS).map(([tipo, campos]) => [tipo, CONCEITUAIS.has(tipo) ? { campos, corpo: notaConceitual } : { campos }])),
  'tipo-de-artefato': {
    campos: CAMPOS['tipo-de-artefato']!,
    corpo: corpoDoTipoDeArtefato,
  },
  'fonte-guia': { campos: CAMPOS['fonte-guia']!, corpo: corpoDaFonte },
  papel: { campos: CAMPOS.papel!, corpo: corpoDoPapel, depoisDasSkills: (ctx, page) => html`${ferramentasDoPapel(ctx, page)}${aprendizadoDoPapel(ctx, page)}` },
};
