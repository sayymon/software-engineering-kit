---
id: rito
tipo: abordagem
nome: "Rito"
glossario: true
aliases:
  - "cerimônia"
descricao: "Um encontro com hora marcada, objetivo e saída definida, que se repete para o time combinar, mostrar ou melhorar o trabalho."
exemplo: "Toda segunda, o time passa 30 minutos escolhendo o que entra na semana. A saída é a lista combinada."
quando_usar:
  - "Quando a mesma conversa acontece solta várias vezes por semana"
  - "Quando decisões ficam paradas à espera de alguém reunir as pessoas"
quando_evitar:
  - "Quando uma mensagem resolve"
  - "Quando o encontro não deixa nenhuma saída"
status: publicado
fonte_ids:
  - scrum_guide
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Rito

## A ideia
Um encontro que se repete porque **deixa alguma coisa pronta** no fim. Se ninguém muda nada depois dele, ele pode ser encurtado ou retirado.

```mermaid
flowchart TD
  O["Uma pergunta para responder"]:::base --> E["Encontro com hora e duração"]:::foco
  E --> S{"Saiu uma decisão ou um ajuste?"}:::foco
  S -- "sim" --> C["Continua"]:::bom
  S -- "não, várias vezes" --> X["Encurte, troque por mensagem ou retire"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## O que definir
- **Objetivo:** a pergunta que o encontro responde.
- **Cadência e duração:** quando acontece e o tempo máximo.
- **Quem participa:** só quem decide ou contribui.
- **Saída:** o que fica escrito no fim.

## Sinal de alerta
Pessoas que só relatam o que fizeram, uma por vez, para uma única pessoa. Isso cabe numa mensagem.

## Para quem já tem experiência
- Faça a conta: dez pessoas por uma hora, toda semana, dão mais de 500 horas por ano.
- Teste retirar por um mês. Se ninguém sentir falta, era hábito.
- Time espalhado pede a parte de informar por escrito e deixa o encontro para decidir.
- Mesma hora e mesmo lugar reduzem o esforço de marcar e evitam reuniões soltas.

## Próximo passo
Quer o mais útil para começar? Faça uma [[tec_retrospectiva|retrospectiva]] curta a cada duas semanas.

Relacionado: [[backlog|Backlog]] e [[artefato_de_trabalho|Artefato]].
