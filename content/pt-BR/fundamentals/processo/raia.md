---
id: raia
tipo: abordagem
nome: "Raia"
glossario: true
aliases:
  - "lane"
  - "swimlane"
descricao: "Uma faixa do diagrama que reúne os passos de um mesmo assunto ou responsável, para ver quem faz o quê e onde o trabalho muda de mãos."
exemplo: "No diagrama de um defeito, os passos de reprodução ficam numa raia e os de correção em outra. A seta que cruza de uma para a outra mostra a passagem."
quando_usar:
  - "Ao desenhar um processo em que o trabalho passa por mais de um grupo"
  - "Ao procurar onde o trabalho para esperando outra pessoa"
quando_evitar:
  - "Em um fluxo curto feito por uma pessoa só"
status: publicado
fonte_ids:
  - omg_bpmn
  - camunda_modelos_legiveis
  - camunda_raias
fontes:
  - id: camunda_raias
    tipo: artigo
    titulo: "BPMN 2.0 Symbol Reference, Lanes"
    link: https://camunda.com/bpmn/reference/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Raia

## A ideia
O nome vem das raias de uma piscina: cada uma com o seu nadador. No diagrama, cada faixa mostra **de quem é** aquele passo.

```mermaid
flowchart TD
  subgraph A["Quem testa"]
    A1["Reproduz a falha"]:::base
    A2["Confere a correção"]:::bom
  end
  subgraph B["Quem programa"]
    B1["Corrige"]:::foco
  end
  A1 -- "troca de mãos" --> B1
  B1 -- "troca de mãos" --> A2
  style A fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  style B fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Cada faixa agrupa passos por responsável, por área ou por etapa. O critério deve ser um só no mesmo diagrama.

## Como ler
1. Ache o início e siga as setas.
2. Observe em que raia cada passo está.
3. Dê atenção às setas que mudam de raia: ali o trabalho troca de mãos, e é onde costuma esperar.

## Erros comuns
- Misturar critérios, com uma raia por pessoa e outra por etapa.
- Criar uma raia para cada passo, o que tira o sentido do agrupamento.

## Para quem já tem experiência
- Conte as trocas de mãos. Cada uma é uma fila em potencial, e reduzir uma ajuda mais do que acelerar um passo.
- Trabalho que vai e volta entre as mesmas duas raias pede gente junta, e não mais processo.
- Raias demais atrapalham a leitura. Às vezes, escrever o responsável no passo basta.
- Ordene as faixas por quem entra primeiro. As setas se cruzam menos.

## Próximo passo
Os fluxos do kit são desenhados em raias. Abra [[bug|Bug]] e siga as setas.

Relacionado: [[modelagem_de_processo|Diagrama de processo]] e [[tarefa_do_fluxo|Tarefa]].
