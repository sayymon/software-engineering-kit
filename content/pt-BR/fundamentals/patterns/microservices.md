---
id: microservices
tipo: padrao
nome: Microservices
aliases:
  - Microsserviços
descricao: Estrutura a aplicação como um conjunto de serviços pequenos, autônomos e organizados em torno de capacidades de negócio, cada um com deploy e dados independentes.
fonte_ids:
  - fowler_microservices
  - book_richardson
  - fowler_monolith_first
  - fowler_trocas_microsservicos
exemplo: Pedidos, catálogo e pagamentos são serviços separados, cada um com repositório, pipeline e banco próprios.
quando_usar:
  - Várias equipes que precisam entregar de forma independente
  - Componentes com requisitos de escala e tecnologia muito diferentes
  - Domínios com fronteiras de negócio estáveis
quando_evitar:
  - Times pequenos ou domínios ainda em descoberta (comece em um monolito modular)
  - Organizações sem automação de deploy, observabilidade e cultura de operação
status: publicado
fontes:
  - id: fowler_trocas_microsservicos
    tipo: guia
    titulo: "Microservice Trade-Offs (Martin Fowler)"
    link: https://martinfowler.com/articles/microservice-trade-offs.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
  - "[[observabilidade_apm|Observabilidade e APM]]"
familia: distribuido-arquitetura
subfamilia: Estilo arquitetural
problema: Monolitos grandes limitam o deploy independente, a escala por componente e a autonomia dos times.
tradeoffs:
  - "Ganha: autonomia, escala e deploy independentes; paga: complexidade distribuída (rede, consistência, observabilidade)"
  - "Ganha: isolamento de falhas por serviço; paga: custo de infraestrutura e de coordenação entre times"
consequencias:
  - Exige DevOps, tracing distribuído e contratos de API versionados
  - Dados e transações entre serviços pedem Saga, Outbox e Database per Service
sinais:
  compensa:
    - "Um time espera outro para publicar, com frequência"
    - "Partes do sistema precisam de escala muito diferente"
    - "As fronteiras já estão estáveis há meses dentro do sistema atual"
    - "Há publicação automática e monitoramento prontos"
  nao_compensa:
    - "Um só time cuida de tudo"
    - "A fronteira entre as partes ainda muda"
    - "Publicar um serviço hoje ainda exige passos manuais"
padroes:
  - "[[api_gateway|API Gateway (padrão)]]"
  - "[[arquitetura_em_camadas|Arquitetura em Camadas]]"
  - "[[backend_for_frontend|Backend for Frontend]]"
  - "[[database_per_service|Database per Service]]"
  - "[[monolito_modular|Monolito Modular]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[service_mesh|Service Mesh]]"
  - "[[sidecar|Sidecar]]"
  - "[[strangler_fig|Strangler Fig]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[pipelines_de_ci_e_cd|Pipelines de CI e CD]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Microservices
<!-- padrao:gen -->

## A ideia
Em vez de um sistema só, vários pequenos. Cada um cuida de um assunto, tem os seus dados e é publicado sem esperar os outros.

```mermaid
flowchart TD
  L["Loja"]:::base --> P["Pedidos: time A"]:::foco
  L --> C["Catálogo: time B"]:::foco
  L --> G["Pagamentos: time C"]:::foco
  P --> DP[("Dados de Pedidos")]:::bom
  C --> DC[("Dados do Catálogo")]:::bom
  G --> DG[("Dados de Pagamentos")]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O que era uma chamada dentro do programa vira uma chamada pela rede, que pode demorar ou falhar.

## Você precisa disto?
Provavelmente não no começo. Quem relata sucesso quase sempre partiu de um sistema só, que cresceu e foi dividido. Comece por um [[monolito_modular|Monolito Modular]] e separe quando houver dor concreta:
- times esperam uns pelos outros para publicar;
- uma parte precisa de muito mais máquina que o resto;
- uma falha numa parte derruba tudo.

Antes do primeiro serviço, tenha publicação automática, monitoramento e alguém que atenda quando cair.

## Erros comuns
- Dividir antes de conhecer as fronteiras. Mover uma função entre serviços é bem mais difícil do que dentro de um sistema só.
- Banco em comum. Os serviços continuam presos uns aos outros. Veja [[database_per_service|Database per Service]].
- Serviços que só podem ser publicados juntos. É o [[monolito_distribuido|monolito distribuído]]: o custo dos dois mundos.
- Cadeia longa de chamadas. A demora soma, e uma falha no fim derruba o começo.
- Um serviço por tabela. O corte certo é por assunto do negócio.

## Para quem já tem experiência
- O ganho é sobretudo de organização: times publicam sem combinar. Com um time só, sobra o custo.
- Use [[bounded_context|contextos delimitados]] para achar o corte, e teste a fronteira dentro do monolito antes.
- Combine um mínimo comum: registro, rastreamento, segurança e versão de contrato.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Evita:** [[monolito_distribuido|Monolito distribuído]]
