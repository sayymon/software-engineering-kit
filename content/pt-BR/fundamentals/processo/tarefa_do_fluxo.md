---
id: tarefa_do_fluxo
tipo: abordagem
nome: "Tarefa"
glossario: true
aliases:
  - "subtarefa"
  - "subtarefa condicional"
descricao: "Um passo do fluxo com alguém responsável, algo que ele recebe e algo que ele entrega."
exemplo: "Reproduzir o defeito é uma tarefa: recebe o relato, é feita por quem testa e entrega o caminho que faz a falha aparecer."
quando_usar:
  - "Ao dividir um trabalho em passos que alguém consiga terminar e mostrar"
  - "Ao distribuir o trabalho entre pessoas e agentes"
quando_evitar:
  - "Para detalhar cada clique; o passo a passo cabe numa lista dentro da tarefa"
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
# Tarefa
Uma tarefa bem escrita começa com um verbo e termina em algo que outra pessoa consegue conferir.

## Partes
- **Entrada:** o que precisa existir antes.
- **Responsável:** quem faz.
- **Saída:** o [[artefato_de_trabalho|artefato]] que fica pronto.

## Subtarefa
É uma parte da tarefa. Algumas são condicionais: só valem quando uma condição acontece, como avisar outro time apenas se a mudança afetar o sistema dele.

## Sinal de tarefa grande demais
Se ela tem dois responsáveis ou duas saídas sem relação, provavelmente são duas tarefas.

Relacionado: [[matriz_raci|Matriz RACI]] e [[decisao_do_fluxo|Decisão]].
