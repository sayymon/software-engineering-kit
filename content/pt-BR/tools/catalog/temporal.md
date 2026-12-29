---
id: temporal
tipo: ferramenta
nome: Temporal
formasDeEntrega:
  - BIBLIOTECA
  - PLATAFORMA
empresa: "[[temporal_technologies|Temporal Technologies]]"
aliases:
  - Temporal
categorias:
  - "[[filas_jobs_background|Filas e jobs em background]]"
  - "[[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]"
padroes:
  - "[[command|Command]]"
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[parallelization_llm|Parallelization]]"
  - "[[retry_backoff_exponencial|Retry com Backoff Exponencial]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[state|State]]"
  - "[[transactional_outbox|Transactional Outbox]]"
funcionalidades: []
casosDeUso:
  - "[[rastrear_entregas_e_frotas|Rastrear entregas e frotas em tempo real]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[automacao_no_code_de_fluxos|Automação no-code de fluxos]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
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
  - go
  - java
  - csharp
  - php
  - python
  - ruby
  - rust
  - typescript
  - javascript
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
licenca:
  - MIT
tags:
  - ferramenta
  - filas-jobs-background
destaques:
  - categoria: filas_jobs_background
    nivel: qualidade-maxima
    criterio: não verificado
  - categoria: orquestracao_workflows_sagas
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: orquestracao_workflows_sagas
    nivel: essencial
    criterio: não verificado
  - casoDeUso: automacao_no_code_de_fluxos
    variacao: nocode-autohospedado
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: engenharia_de_dados_e_etl
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: integracao_de_apis_e_webhooks
    variacao: api-webhooks-recebimento
    nivel: qualidade-maxima
    criterio: não verificado
---
# Temporal
## Informações Básicas
- **Tipos:** BIBLIOTECA, PLATAFORMA
- **Empresa/Fabricante:** [[temporal_technologies|Temporal Technologies]]
- **Website:** https://temporal.io
- **Categorias:** [[filas_jobs_background|Filas e jobs em background]], [[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença MIT (arquivo de licença do repositório lido em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://github.com/temporalio/temporal
## Descrição
Orquestração de workflows duráveis com retries e estado.
## Quando Utilizar
- Referência da faixa qualidade máxima em [[filas_jobs_background|Filas e jobs em background]].
- Escolha quando a qualidade, a escala ou o suporte máximos justificam o custo.
### Quando NÃO utilizar
- Quando o orçamento é restrito e as faixas mais baratas já resolvem o problema.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli, self-hosted
- **Linguagens:** go, java, csharp, php, python, ruby, rust, typescript, javascript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[bullmq|BullMQ]]
- Celery
- RQ
- [[inngest|Inngest]]
- Trigger.dev
- Dramatiq
- Apache Airflow
- Prefect
## Custo e Contratação
- Gratuito, licença MIT (arquivo de licença do repositório lido em 2026-11-21)
- **Fonte:** https://github.com/temporalio/temporal
## Relacionamentos
- **Empresa:** [[temporal_technologies|Temporal Technologies]]
- **Categorias:** [[filas_jobs_background|Filas e jobs em background]], [[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
