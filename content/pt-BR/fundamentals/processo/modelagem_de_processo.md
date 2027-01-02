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
status: publicado
fonte_ids:
  - omg_bpmn
  - bpmn_primer
  - camunda_modelos_legiveis
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Diagrama de processo

## A ideia
Um desenho de **como o trabalho anda de verdade**: os passos, as decisões e quem faz. Serve para todos pararem de imaginar processos diferentes.

```mermaid
flowchart TD
  I(("Início")):::base --> T["Tarefa"]:::base
  T --> D{"Decisão"}:::foco
  D -- "sim" --> O["Outra tarefa"]:::base
  D -- "não" --> T
  O --> F(("Fim")):::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

BPMN é a sigla em inglês da notação mais conhecida para isso. Ela usa poucas formas, e quem não é da área técnica consegue ler.

## As formas básicas
- **Círculo:** início ou fim.
- **Retângulo:** [[tarefa_do_fluxo|tarefa]].
- **Losango:** [[decisao_do_fluxo|decisão]].
- **Faixa:** [[raia|raia]].
- **Seta:** a ordem.

## Como começar
Desenhe o que acontece hoje, e não o que deveria acontecer. A diferença entre os dois é a lista de melhorias.

## Para quem já tem experiência
- Escreva primeiro o caminho normal, da esquerda para a direita ou de cima para baixo. As exceções vêm depois.
- Anote o tempo de espera entre os passos. Quase sempre ele é maior que o tempo de trabalho.
- Um desenho por pergunta. O diagrama com tudo serve para a parede, e não para decidir.
- Notação completa só compensa se um sistema for executar o desenho.

## Próximo passo
Vai separar por responsável? Veja [[raia|Raia]].

Relacionado: [[raia|Raia]] e [[decisao_do_fluxo|Decisão]].
