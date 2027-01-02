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
status: publicado
fonte_ids:
  - omg_bpmn
  - bpmn_primer
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Decisão

## A ideia
Uma bifurcação na estrada, com uma placa que faz **uma pergunta**. A resposta escolhe o caminho.

```mermaid
flowchart TD
  T["Rodar os testes"]:::base --> D{"Os testes passaram?"}:::foco
  D -- "sim" --> R["Segue para a revisão"]:::bom
  D -- "não" --> C["Volta para a correção"]:::ruim
  C --> T
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Nos diagramas, ela aparece como um losango, e cada saída leva o nome de uma resposta.

## Uma boa decisão
- Faz uma pergunta que se responde com um fato, e não com opinião.
- Tem uma saída para cada resposta possível.
- Diz quem responde.

## Gate
Gate é uma decisão usada como portão: o trabalho só passa quando a condição é cumprida. A palavra também nomeia limites de outro tipo, como um teto de orçamento que elimina opções acima dele.

## Para quem já tem experiência
- Decisão automática é ótima para fato, como teste e limite. Para risco aceito, alguém assina.
- Todo portão tem custo de espera. Meça quanto tempo o trabalho fica parado nele e quantas vezes ele reprovou.
- Um portão que nunca reprova é cerimônia. Um que reprova sempre mostra problema bem antes dele.
- Combine o que acontece quando ninguém responde no prazo.

## Próximo passo
Escrevendo a pergunta? Veja [[variavel_do_fluxo|Variável do fluxo]].

Relacionado: [[raia|Raia]] e [[tarefa_do_fluxo|Tarefa]].
