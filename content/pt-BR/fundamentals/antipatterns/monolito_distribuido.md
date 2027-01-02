---
id: monolito_distribuido
tipo: antipadrao
nome: "Monolito distribuído"
descricao: "Vários serviços que só funcionam, mudam e são publicados juntos: tem o custo da distribuição sem a independência."
exemplo: "Para mudar o cálculo do frete, três serviços são alterados e publicados na mesma janela, em ordem combinada."
sintomas:
  - "Uma mudança pequena exige publicar vários serviços juntos"
  - "A falha de um serviço derruba os outros"
  - "Os serviços dividem a mesma biblioteca de modelo ou o mesmo banco"
  - "O teste só passa com o ambiente inteiro no ar"
causas:
  - "Divisão por camada técnica, e não por parte do negócio"
  - "Fronteira decidida antes de entender o domínio"
  - "Pressa para sair de um sistema único"
consequencias:
  - "Publicação mais lenta do que num sistema único"
  - "Falhas em cascata e diagnóstico difícil"
  - "Mais infraestrutura para manter sem ganho de autonomia"
saida:
  - "Medir quais serviços são sempre publicados juntos"
  - "Juntar de novo os que mudam sempre juntos, em módulos de um sistema só"
  - "Redesenhar a fronteira pela linguagem do negócio"
  - "Trocar chamada síncrona por evento onde a resposta pode esperar"
corrigidoPor:
  - "[[bounded_context|Contexto delimitado]]"
  - "[[monolito_modular|Monolito Modular]]"
  - "[[database_per_service|Database per Service]]"
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
status: publicado
fonte_ids:
  - gremlin_monolito_distribuido
  - dotnet_comunicacao
fontes:
  - id: gremlin_monolito_distribuido
    tipo: artigo
    titulo: "Is your microservice a distributed monolith? (Gremlin)"
    link: https://www.gremlin.com/blog/is-your-microservice-a-distributed-monolith
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: dotnet_comunicacao
    tipo: artigo
    titulo: "Communication in a microservice architecture (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - antipadrao
---
# Monolito distribuído

## A ideia
A empresa se dividiu em três prédios, mas ninguém assina nada sem os outros dois. Agora há **os custos de três prédios** e a mesma espera de antes.

```mermaid
flowchart TD
  M["Mudar o cálculo do frete"]:::base --> A["Serviço 1 muda"]:::ruim
  M --> B["Serviço 2 muda"]:::ruim
  M --> C["Serviço 3 muda"]:::ruim
  A --> P["Só dá para publicar os três juntos"]:::ruim
  B --> P
  C --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O teste é simples: **dá para publicar um sozinho, numa terça à tarde, sem avisar ninguém?**

## Para quem já tem experiência
- O histórico mostra a verdade: liste os serviços que mudaram juntos nos últimos três meses.
- Juntar de novo não é derrota. Módulos num sistema só custam menos do que uma fronteira errada.
- Biblioteca compartilhada com o modelo de negócio prende todos à mesma versão. Compartilhe utilidade, e não regra.
- Contrato testado dos dois lados permite publicar separado. Sem ele, o ambiente completo vira obrigação.

## Próximo passo
Pensando em juntar? Veja [[monolito_modular|Monolito Modular]].
