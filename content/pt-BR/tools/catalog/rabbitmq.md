---
id: rabbitmq
tipo: ferramenta
nome: RabbitMQ
formasDeEntrega:
  - SOFTWARE
  - SERVICO
empresa: "[[broadcom|Broadcom]]"
aliases:
  - RabbitMQ
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[claim_check|Claim Check]]"
  - "[[competing_consumers|Competing Consumers]]"
  - "[[dead_letter_queue|Dead Letter Queue]]"
  - "[[inbox_idempotent_consumer|Inbox e Idempotent Consumer]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
  - "[[transactional_outbox|Transactional Outbox]]"
funcionalidades: []
casosDeUso:
  - "[[rastrear_entregas_e_frotas|Rastrear entregas e frotas em tempo real]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - cloud
  - self-hosted
  - linux
  - api
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - mensageria-streaming
destaques:
  - categoria: mensageria_streaming
    nivel: essencial
    criterio: não verificado
---
# RabbitMQ
## Informações Básicas
- **Tipos:** SOFTWARE, SERVICO
- **Empresa/Fabricante:** [[broadcom|Broadcom]]
- **Website:** https://www.rabbitmq.com
- **Categorias:** [[mensageria_streaming|Mensageria e streaming]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença MPL-2.0 e Apache-2.0 (arquivo de licença do repositório lido em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://github.com/rabbitmq/rabbitmq-server
## Descrição
Broker de mensagens open source com AMQP e filas flexíveis.
## Quando Utilizar
- Referência da faixa mais barata em [[mensageria_streaming|Mensageria e streaming]].
- Escolha quando o custo precisa ficar o mais baixo possível (gratuito ou código aberto).
### Quando NÃO utilizar
- Quando suporte dedicado, SLA ou recursos corporativos forem requisito.
## Compatibilidade e Plataformas
- **Plataformas:** cloud, self-hosted, linux, api
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[nats|NATS]]
- [[apache_kafka|Apache Kafka]]
- [[amazon_sqs|Amazon SQS]]
- [[google|Google]] [[publish_subscribe|Pub/Sub]]
- Redpanda
- [[confluent_cloud|Confluent Cloud]]
- [[amazon_msk|Amazon MSK (ferramenta)]]
- Azure Event Hubs
## Custo e Contratação
- Gratuito, licença MPL-2.0 e Apache-2.0 (arquivo de licença do repositório lido em 2026-11-21)
- **Fonte:** https://github.com/rabbitmq/rabbitmq-server
## Relacionamentos
- **Empresa:** [[broadcom|Broadcom]]
- **Categorias:** [[mensageria_streaming|Mensageria e streaming]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
