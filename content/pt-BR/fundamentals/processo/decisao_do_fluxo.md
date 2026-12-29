---
id: decisao_do_fluxo
tipo: abordagem
nome: "Decisão"
glossario: true
aliases:
  - "gate"
  - "gateway"
  - "bifurcação"
descricao: "Um ponto do fluxo em que a resposta a uma pergunta escolhe o próximo passo."
exemplo: "Os testes passaram? Se sim, o trabalho segue para a revisão. Se não, volta para a correção."
quando_usar:
  - "Quando caminhos diferentes dependem de um fato que dá para verificar"
  - "Quando seguir sem conferir custa mais do que parar para conferir"
quando_evitar:
  - "Quando a resposta é sempre a mesma; nesse caso é um passo, e não uma decisão"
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
# Decisão
Nos diagramas de processo a decisão aparece como um losango, e cada saída leva o nome de uma resposta.

## Uma boa decisão
- Faz uma pergunta que se responde com um fato, e não com opinião.
- Tem uma saída para cada resposta possível.
- Diz quem responde.

## Gate
Gate é uma decisão usada como portão: o trabalho só passa quando a condição é cumprida. A palavra também nomeia limites de outro tipo, como um teto de orçamento que elimina opções acima dele.

Relacionado: [[raia|Raia]] e [[tarefa_do_fluxo|Tarefa]].
