---
id: amazon_sqs
tipo: ferramenta
nome: Amazon SQS
formasDeEntrega:
  - SOFTWARE
  - SERVICO
empresa: "[[amazon_web_services|Amazon Web Services]]"
aliases:
  - Amazon SQS
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[claim_check|Claim Check]]"
  - "[[competing_consumers|Competing Consumers]]"
  - "[[dead_letter_queue|Dead Letter Queue]]"
  - "[[inbox_idempotent_consumer|Inbox e Idempotent Consumer]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
  - "[[transactional_outbox|Transactional Outbox]]"
funcionalidades: []
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[rastrear_entregas_e_frotas|Rastrear entregas e frotas em tempo real]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
modelos: []
modeloContratacao:
  - subscription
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
  - preço não verificado nas páginas oficiais; confirme antes de contratar
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - mensageria-streaming
destaques:
  - categoria: mensageria_streaming
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: arquitetura_e_system_design
    variacao: arq-mensageria
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: engenharia_de_dados_e_etl
    variacao: etl-streaming-eventos
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: rastrear_entregas_e_frotas
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: tratar_eventos_e_telemetria_de_rede
    nivel: custo-beneficio
    criterio: não verificado
---
# Amazon SQS
## Informações Básicas
- **Tipos:** SOFTWARE, SERVICO
- **Empresa/Fabricante:** [[amazon_web_services|Amazon Web Services]]
- **Website:** https://aws.amazon.com/sqs/
- **Categorias:** [[mensageria_streaming|Mensageria e streaming]]
- **Modelo de contratação:** subscription
- **Preço (USD):** não verificado (página oficial: https://aws.amazon.com/sqs/pricing/)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** não verificado
## Descrição
Fila gerenciada da AWS com camada gratuita mensal.
## Quando Utilizar
- Referência da faixa melhor custo-benefício em [[mensageria_streaming|Mensageria e streaming]].
- Escolha para o melhor equilíbrio entre custo, capacidade e esforço de adoção.
### Quando NÃO utilizar
- Quando o orçamento precisa ser zero ou o requisito é o máximo de recursos corporativos.
## Compatibilidade e Plataformas
- **Plataformas:** cloud, self-hosted, linux, api
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- preço não verificado nas páginas oficiais; confirme antes de contratar
## Alternativas
- [[rabbitmq|RabbitMQ]]
- [[nats|NATS]]
- [[apache_kafka|Apache Kafka]]
- [[google|Google]] [[publish_subscribe|Pub/Sub]]
- Redpanda
- [[confluent_cloud|Confluent Cloud]]
- [[amazon_msk|Amazon MSK (ferramenta)]]
- Azure Event Hubs
## Custo e Contratação
- não verificado (página oficial: https://aws.amazon.com/sqs/pricing/)
- **Fonte:** não verificado
## Relacionamentos
- **Empresa:** [[amazon_web_services|Amazon Web Services]]
- **Categorias:** [[mensageria_streaming|Mensageria e streaming]]
- **Nota anterior:** AWS Simple Queue Service (SQS)
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[webhook_forjado|Webhook forjado ou repetido]]
- [[inbox_idempotent_consumer|Inbox e Idempotent Consumer]]
