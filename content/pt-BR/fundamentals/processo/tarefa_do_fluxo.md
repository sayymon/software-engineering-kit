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
status: publicado
fonte_ids:
  - omg_bpmn
  - bpmn_primer
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Tarefa

## A ideia
Um passo que começa com um **verbo** e termina em algo que outra pessoa consegue conferir.

```mermaid
flowchart TD
  E["Recebe: o relato do defeito"]:::base --> T["Tarefa: reproduzir o defeito"]:::foco --> S["Entrega: o caminho que faz a falha aparecer"]:::bom
  Q["Quem faz: quem testa"]:::base -.-> T
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Partes
- **Entrada:** o que precisa existir antes.
- **Responsável:** quem faz.
- **Saída:** o [[artefato_de_trabalho|artefato]] que fica pronto.

## Subtarefa
É uma parte da tarefa. Algumas são condicionais: só valem quando uma condição acontece, como avisar outro time apenas se a mudança afetar o sistema dele.

## Sinal de tarefa grande demais
Se ela tem dois responsáveis ou duas saídas sem relação, provavelmente são duas tarefas.

## Para quem já tem experiência
- Corte por resultado que alguém consegue ver, e não por camada técnica. "Criar a tabela" sozinho não mostra nada a ninguém.
- Tarefa que fica dias em andamento esconde outra dentro. Divida quando parar de andar.
- Para um agente de IA, escreva também o que **não** mexer e como provar que terminou.
- Escreva a entrada. Muita espera vem de tarefa começada sem o que precisava.

## Próximo passo
Não sabe onde cortar? Veja [[tec_slicing_vertical|Fatiamento vertical]].

Relacionado: [[matriz_raci|Matriz RACI]] e [[decisao_do_fluxo|Decisão]].
