---
id: trem_de_entregas
tipo: abordagem
nome: "Trem de entregas"
glossario: true
aliases:
  - "ART"
  - "agile release train"
descricao: "Um conjunto de times que planeja, integra e entrega junto, no mesmo ritmo, porque trabalha no mesmo produto ou solução."
exemplo: "Cinco times que dependem uns dos outros planejam juntos a cada dez semanas e mostram o resultado integrado no mesmo dia."
quando_usar:
  - "Quando vários times dependem uns dos outros para entregar"
  - "Quando a integração no fim sempre atrasa"
quando_evitar:
  - "Com um ou dois times, que se acertam conversando"
  - "Quando os times conseguem entregar sem depender uns dos outros"
status: publicado
fonte_ids:
  - atlassian_safe
fontes:
  - id: atlassian_safe
    tipo: artigo
    titulo: "What is SAFe? (Atlassian)"
    link: https://www.atlassian.com/agile/agile-at-scale/what-is-safe
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
  - escala
---
# Trem de entregas

## A ideia
O trem **parte na hora marcada**. O que ficou pronto embarca; o que não ficou espera o próximo. Vários times combinam o mesmo horário porque entregam a mesma viagem.

```mermaid
flowchart TD
  P["Planejam juntos"]:::foco --> A["Time A"]:::base
  P --> B["Time B"]:::base
  P --> C["Time C"]:::base
  A --> I["Integram sempre"]:::foco
  B --> I
  C --> I
  I --> M["Mostram o resultado junto"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que os times compartilham
- O mesmo calendário de planejamento e de demonstração.
- Uma lista comum de prioridades.
- Alguém que cuida das dependências e dos impedimentos entre os times.

## Antes de criar um
Tente reduzir as dependências. Times que entregam sozinhos precisam de menos coordenação.

## Não confunda
O trem de entregas é o conjunto de times. [[tec_release_train|Release train]] é a técnica de publicar em data fixa, que um time sozinho também pode usar.

## Para quem já tem experiência
- O trem trata o sintoma. A causa é a dependência, e cada uma retirada deixa um time sair do trem.
- Integrar só no fim do ciclo é ter vários trens e uma batida marcada.
- Data fixa com escopo fixo não é trem, é prazo. O que dá para ajustar é o que embarca.
- Separe o ritmo de planejar do de publicar. Planejar junto a cada dez semanas não impede publicar todo dia.

## Próximo passo
Vários times e um resultado só? Siga a demanda [[programa|Programa]].

Relacionado: [[backlog|Backlog]] e [[rito|Rito]].
