---
id: modelagem_de_processo
tipo: abordagem
nome: "Diagrama de processo"
glossario: true
aliases:
  - "BPMN"
  - "modelagem de processos"
descricao: "Desenho dos passos, das decisões e dos responsáveis de um trabalho, na ordem em que acontecem."
exemplo: "O desenho do atendimento a uma falha mostra que duas pessoas esperam a mesma aprovação, e o time passa a pedir uma vez só."
quando_usar:
  - "Quando cada pessoa conta o processo de um jeito"
  - "Ao procurar esperas, repetições e passos sem dono"
quando_evitar:
  - "Para um processo que muda toda semana; espere ele se firmar"
status: rascunho
publico: false
fonte_ids:
  - omg_bpmn
  - bpmn_primer
fontes:
  - id: omg_bpmn
    tipo: artigo
    titulo: "Business Process Model and Notation 2.0.2"
    link: https://www.omg.org/spec/BPMN/2.0.2/About-BPMN
    status_revisao: revisada
    proxima_revisao: 2027-12-29
  - id: bpmn_primer
    tipo: artigo
    titulo: "BPMN Primer"
    link: https://docs.camunda.io/docs/components/modeler/bpmn/bpmn-primer/
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - processo
---
# Diagrama de processo
BPMN é a sigla em inglês da notação padrão para desenhar processos. Ela usa poucas formas, e quem não é da área técnica consegue ler.

## As formas básicas
- **Círculo:** início ou fim.
- **Retângulo:** [[tarefa_do_fluxo|tarefa]].
- **Losango:** [[decisao_do_fluxo|decisão]].
- **Faixa:** [[raia|raia]].
- **Seta:** a ordem.

## Como começar
Desenhe o que acontece hoje, e não o que deveria acontecer. A diferença entre os dois é a lista de melhorias.

Relacionado: [[raia|Raia]] e [[decisao_do_fluxo|Decisão]].
