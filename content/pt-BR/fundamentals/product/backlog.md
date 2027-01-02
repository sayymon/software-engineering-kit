---
id: backlog
tipo: abordagem
nome: "Backlog"
glossario: true
aliases:
  - "lista de prioridades"
descricao: "A lista única e ordenada do que o time pode fazer. O que está no topo vem primeiro e está mais detalhado."
exemplo: "O time tem 40 pedidos. Os cinco primeiros têm critério de pronto e podem começar amanhã. Os outros têm uma frase cada."
quando_usar:
  - "Quando os pedidos chegam por vários lugares e ninguém sabe o que vem primeiro"
  - "Ao decidir o que não vai ser feito agora"
quando_evitar:
  - "Como depósito de toda ideia já citada; o que ninguém vai fazer pode sair"
status: publicado
fonte_ids:
  - aa_backlog
  - scrum_guide
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Backlog

## A ideia
Uma fila com ordem. O que está no topo vem primeiro e já está claro; o que está embaixo ainda é só uma ideia. **O valor está na ordem:** uma lista em que tudo é prioridade não ajuda a escolher.

```mermaid
flowchart TD
  P["Pedidos de todo lado"]:::base --> L["Uma lista só, em ordem"]:::foco
  L --> T["Topo: claro e pronto para começar"]:::bom
  L --> M["Meio: uma frase cada"]:::base
  L --> F["Fim: vale perguntar se ainda importa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Como cuidar
- **Uma lista só** por time ou produto.
- **Detalhe aos poucos:** só o topo precisa estar pronto para começar.
- **Limpe:** um item parado há meses volta como pergunta. Ainda importa?
- **Um dono da ordem:** várias pessoas opinam, uma decide.

## Para quem já tem experiência
- Estar na lista é uma opção, e não uma promessa. Diga isso a quem pediu.
- Entrar e sair deve ser barato. Se apagar um item pede reunião, a lista só cresce.
- Uma segunda lista escondida, de dívida técnica ou de pedidos da diretoria, desmancha a ordem da primeira.
- Meça a idade dos itens. Uma lista com anos de fila é um depósito.

## Próximo passo
Ainda não sabe como ordenar? Veja [[priorizacao_de_produto|Priorização]].

Relacionado: [[demanda_de_trabalho|Demanda]] e [[tec_definition_of_ready|Definition of Ready]].
