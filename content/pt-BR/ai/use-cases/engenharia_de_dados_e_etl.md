---
id: engenharia_de_dados_e_etl
tipo: caso-de-uso
nome: Engenharia de dados e ETL
aliases: []
descricao: Coletar, transformar e carregar dados com pipelines confiáveis e observáveis.
funcionalidadesNecessarias:
  - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[web_scraping_funcionalidade|Web scraping]]"
  - "[[integracao_de_apis|Integração de APIs]]"
categorias:
  - "[[filas_jobs_background|Filas e jobs em background]]"
  - "[[web_scraping|Ferramentas de web scraping]]"
  - "[[warehouse_lakehouse|Data warehouse e lakehouse]]"
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[validacao_schemas|Validação e schemas]]"
  - "[[captura_mudancas_event_store|Captura de mudanças (CDC)]]"
  - "[[event_store|Event store]]"
  - "[[orquestracao_pipelines_dados|Orquestração de pipelines de dados]]"
  - "[[ingestao_integracao_dados|Ingestão e integração de dados]]"
  - "[[transformacao_dados|Transformação de dados]]"
  - "[[processamento_distribuido_dados|Processamento distribuído de dados]]"
  - "[[qualidade_observabilidade_dados|Qualidade e observabilidade de dados]]"
  - "[[catalogo_metadados_linhagem|Catálogo, metadados e linhagem]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: lock-in
porte:
  - pequena
  - media
  - grande
segmentos:
  - dados-analytics
  - software-saas
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dados_e_analytics|Dados e analytics]]"
variacoes:
  - id: etl-orquestracao
    nome: Orquestração de pipelines
    descricao: Dependências, agendas e reexecução.
    funcionalidades:
      - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou TypeScript com agendador
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de pipelines
        fonte: editorial
      - chave: Etapa do pipeline
        valor: Agenda, dependência e reexecução
        fonte: editorial
  - id: etl-extracao-web-api
    nome: Extração de web e APIs
    descricao: Coleta de fontes externas com limites e retentativas.
    funcionalidades:
      - "[[web_scraping_funcionalidade|Web scraping]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com cliente HTTP e navegador
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de fontes externas
        fonte: editorial
      - chave: Etapa do pipeline
        valor: Coleta com limites e retentativas
        fonte: editorial
  - id: etl-transformacao-sql
    nome: Transformação em SQL
    descricao: Modelos testados e versionados no warehouse.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: SQL select com Jinja e YAML no dbt
        fonte: https://docs.getdbt.com/docs/introduction
      - chave: Escala típica
        valor: Centenas de modelos no warehouse
        fonte: editorial
      - chave: Etapa do pipeline
        valor: Modelagem testada e versionada
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: etl-streaming-eventos
    nome: Streaming de eventos
    descricao: Processamento contínuo de eventos.
    funcionalidades:
      - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Java, Kotlin ou Go com cliente de broker
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de eventos por segundo
        fonte: editorial
      - chave: Etapa do pipeline
        valor: Processamento contínuo
        fonte: editorial
  - id: etl-qualidade-dados
    nome: Qualidade de dados
    descricao: Testes de esquema e anomalias.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Biblioteca de validação de esquema
        fonte: editorial
      - chave: Escala típica
        valor: Todas as cargas de entrada
        fonte: editorial
      - chave: Etapa do pipeline
        valor: Testes de esquema e detecção de anomalia
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Engenharia de dados e ETL
## Descrição
Coletar, transformar e carregar dados com pipelines confiáveis e observáveis.
## Quando aplicar
- Pipeline diário de dados
- Streaming de eventos
## Funcionalidades necessárias
- [[orquestracao_de_fluxos|Orquestração de fluxos]] - Encadeamento de passos, ramificações e retentativas em fluxos controlados.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[web_scraping_funcionalidade|Web scraping]] - Coleta e estruturação de conteúdo de páginas web.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Pipelines e formatos de armazenamento prendem a equipe ao ecossistema escolhido.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[dados_e_analytics|Dados e analytics]]
