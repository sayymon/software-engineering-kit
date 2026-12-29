---
id: variavel_do_fluxo
tipo: abordagem
nome: "Variável do fluxo"
glossario: true
aliases:
  - "variável de contexto"
descricao: "Uma informação sobre a situação que muda o caminho do trabalho, como a gravidade, o tamanho do time ou o tipo de dado envolvido."
exemplo: "A gravidade do defeito é uma variável: se for alta, o conserto vai direto. Se for baixa, entra na fila."
quando_usar:
  - "Quando o mesmo processo segue caminhos diferentes conforme a situação"
  - "Ao escrever a pergunta de uma decisão"
quando_evitar:
  - "Para guardar um dado que não muda nenhuma escolha"
status: rascunho
publico: false
fonte_ids:
  - bpmn_primer
fontes:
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
# Variável do fluxo
Uma variável boa tem poucos valores possíveis e alguém sabe dizer qual vale agora. "Gravidade alta, média ou baixa" funciona. "Importância" sem definição não funciona.

## Como usar
1. Descubra a resposta cedo, antes da primeira decisão que depende dela.
2. Escreva o valor, para ninguém perguntar de novo.
3. Reveja se a situação mudar.

Relacionado: [[decisao_do_fluxo|Decisão]].
