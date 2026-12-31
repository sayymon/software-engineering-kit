---
id: debezium
tipo: ferramenta
nome: Debezium
formasDeEntrega:
  - BIBLIOTECA
  - PLATAFORMA
empresa: "[[red_hat|Red Hat]]"
aliases:
  - Debezium
categorias:
  - "[[captura_mudancas_event_store|Captura de mudanças e event store]]"
  - "[[mensageria_streaming|Mensageria e streaming]]"
padroes:
  - "[[change_data_capture|Change Data Capture]]"
  - "[[strangler_fig|Strangler Fig]]"
  - "[[transactional_outbox|Transactional Outbox]]"
funcionalidades: []
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - linux
  - macos
  - windows
  - cli
  - self-hosted
linguagens:
  - java
  - kotlin
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - dados-analytics
  - software-saas
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-22
tags:
  - ferramenta
  - gateway
  - cdc
destaques:
  - categoria: captura_mudancas_event_store
    nivel: essencial
    criterio: não verificado
---
# Debezium
## Informações Básicas
- **Tipos:** BIBLIOTECA, PLATAFORMA
- **Empresa/Fabricante:** [[red_hat|Red Hat]]
- **Website:** https://debezium.io
- **Categorias:** [[captura_mudancas_event_store|Captura de mudanças e event store]], [[mensageria_streaming|Mensageria e streaming]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença Apache-2.0 (campo license da API do [[github|GitHub]], lido em 2026-11-22)
- **Data de verificação:** 2026-11-22
- **Fonte do preço:** https://github.com/debezium/debezium
## Descrição
Captura de mudanças (CDC) do log dos bancos de dados para o [[apache_kafka|Apache Kafka]]. Base prática do [[transactional_outbox|Transactional Outbox]] e da replicação de dados entre serviços.
## Quando Utilizar
- Referência da faixa mais barata em [[captura_mudancas_event_store|Captura de mudanças e event store]].
### Quando NÃO utilizar
- Quando uma opção mais simples da mesma categoria já resolve o problema.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli, self-hosted
- **Linguagens:** java, kotlin
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** dados-analytics, software-saas
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- Kafka Connect
- Striim
- Airbyte
## Custo e Contratação
- Gratuito, licença Apache-2.0 (campo license da API do [[github|GitHub]], lido em 2026-11-22)
- **Fonte:** https://github.com/debezium/debezium
## Relacionamentos
- **Empresa:** [[red_hat|Red Hat]]
- **Categorias:** [[captura_mudancas_event_store|Captura de mudanças e event store]], [[mensageria_streaming|Mensageria e streaming]]
- **Casos de uso:** [[arquitetura_e_system_design|Arquitetura e system design]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
