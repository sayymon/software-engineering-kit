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
status: rascunho
publico: false
fonte_ids:
  - gremlin_monolito_distribuido
  - dotnet_comunicacao
fontes:
  - id: gremlin_monolito_distribuido
    tipo: artigo
    titulo: "Is your microservice a distributed monolith? (Gremlin)"
    link: https://www.gremlin.com/blog/is-your-microservice-a-distributed-monolith
    status_revisao: revisada
    proxima_revisao: 2027-12-29
  - id: dotnet_comunicacao
    tipo: artigo
    titulo: "Communication in a microservice architecture (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - antipadrao
---
