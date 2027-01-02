---
id: demanda_de_trabalho
tipo: abordagem
nome: "Demanda"
glossario: true
aliases:
  - "fluxo de demanda"
descricao: "Um pedido de trabalho com começo, fim e resultado esperado, como criar uma função, corrigir um defeito ou responder a uma falha."
exemplo: "O time recebe três pedidos na semana: uma função nova, um defeito e uma troca de versão. São três demandas de tipos diferentes, e cada uma segue um caminho próprio."
quando_usar:
  - "Ao receber um pedido e precisar decidir por onde começar"
  - "Ao explicar por que um defeito não segue os mesmos passos de uma função nova"
quando_evitar:
  - "Para uma ação de minutos que cabe em uma linha da lista de tarefas"
status: publicado
fonte_ids:
  - aa_backlog
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Demanda

## A ideia
Um pedido de trabalho com começo, fim e resultado esperado. **O tipo do pedido diz por onde começar.**

```mermaid
flowchart TD
  P["Chega um pedido"]:::base --> T{"De que tipo?"}:::foco
  T -- "quero algo novo" --> F["Comece pelo problema de quem usa"]:::bom
  T -- "algo está errado" --> B["Comece por reproduzir o erro"]:::bom
  T -- "parou tudo agora" --> I["Comece por conter o estrago"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Tratar todos do mesmo jeito gasta tempo em passos que não ajudam.

## O que uma demanda precisa ter
- **Problema:** o que acontece hoje e para quem.
- **Resultado esperado:** como saber que terminou.
- **Tipo:** função nova, defeito, incidente, migração e outros.
- **Dono:** quem responde pela decisão de fazer ou não.

## Não confunda
Demanda é o pedido inteiro. [[tarefa_do_fluxo|Tarefa]] é um passo dentro dela.

## Para quem já tem experiência
- O tipo pode mudar no meio. Um defeito que era pedido de melhoria troca de caminho, e isso não é erro de ninguém.
- Limite quantas demandas andam juntas. Começar mais uma costuma atrasar todas.
- Deixe um caminho curto para o que é pequeno. Se trocar um texto pede o fluxo inteiro, as pessoas fogem dele.
- Acompanhe a mistura: muito defeito e pouca função nova conta uma história sobre a qualidade.

## Próximo passo
- Algo novo: [[feature|Feature]].
- Algo errado: [[bug|Bug]].
- Parou agora: [[incidente|Incidente]].
- Não sei qual é: [[bug_incidente_ou_melhoria|Bug, incidente ou pedido de melhoria]].

Relacionado: [[backlog|Backlog]] e [[requisito|Requisito]].
