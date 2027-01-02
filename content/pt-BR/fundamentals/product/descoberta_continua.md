---
id: descoberta_continua
tipo: abordagem
nome: "Descoberta contínua"
descricao: "Conversar com quem usa e testar suposições toda semana, em vez de pesquisar só no começo do projeto."
exemplo: "O time fala com duas pessoas por semana. Em um mês, descobre que o problema do cupom é não achar o campo."
quando_usar:
  - "Quando o time decide o que construir toda semana"
  - "Quando a última conversa com quem usa foi há meses"
quando_evitar:
  - "Em trabalho com escopo fechado por contrato ou por lei"
status: publicado
fonte_ids:
  - producttalk_descoberta
  - producttalk_arvore
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Descoberta contínua

## A ideia
Quem decide toda semana precisa aprender toda semana. Uma pesquisa grande por ano envelhece antes de virar produto.

```mermaid
flowchart TD
  C["Conversa curta, toda semana"]:::foco --> O["Anota a dificuldade da pessoa"]:::base
  O --> S["Escolhe a suposição mais arriscada"]:::base
  S --> T["Testa do jeito mais barato"]:::bom
  T --> C
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Como começar
1. Marque uma conversa curta por semana, sempre no mesmo dia.
2. Pergunte pela última vez que a situação aconteceu.
3. Escreva cada achado como oportunidade, ligado ao resultado que o time busca.
4. Escolha a suposição mais arriscada e teste do jeito mais barato.

## Sinal de alerta
O time só ouve quem reclama, ou só ouve por meio de outra área.

## Para quem já tem experiência
- O alvo é reduzir decisões tomadas sem ouvir quem usa, e não cumprir uma cota de entrevistas.
- Três ou quatro conversas já dão material para a primeira árvore de oportunidade.
- Automatize o convite. O que mata o hábito é marcar a conversa, e não fazer.
- Guarde o trecho da conversa junto da decisão. Daqui a três meses, alguém vai perguntar de onde veio.

## Próximo passo
Primeira conversa? Leia [[tec_entrevista_com_usuario|Entrevista com pessoa usuária]].

Relacionado: [[tec_entrevista_com_usuario|Entrevista com pessoa usuária]], [[tec_opportunity_solution_tree|Árvore de oportunidade e solução]] e [[descoberta_e_entrega|Descoberta e entrega]].
