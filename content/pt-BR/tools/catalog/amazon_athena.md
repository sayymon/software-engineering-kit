---
id: amazon_athena
tipo: ferramenta
nome: Amazon Athena
formasDeEntrega:
  - PLATAFORMA
  - SERVICO
empresa: "[[amazon_web_services|Amazon Web Services]]"
aliases:
  - Amazon Athena
categorias:
  - "[[warehouse_lakehouse|Data warehouse e lakehouse]]"
funcionalidades: []
casosDeUso:
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[analise_de_dados_e_bi|Análise de dados e BI]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
  - "[[conectar_planta_fornecedores_e_financas|Conectar planta, fornecedores e finanças ao ERP corporativo]]"
modelos: []
modeloContratacao:
  - subscription
plataformas:
  - cloud
  - web
  - cli
linguagens:
  - sql
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - precoUSD é a tarifa de TB escaneado, não um valor mensal
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - warehouse-lakehouse
destaques:
  - categoria: warehouse_lakehouse
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: analise_de_dados_e_bi
    variacao: bi-warehouse-consulta
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: sustentar_sistemas_financeiros_em_escala
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: engenharia_de_dados_e_etl
    variacao: etl-transformacao-sql
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: conectar_planta_fornecedores_e_financas
    variacao: supply-analitica-telemetria
    nivel: custo-beneficio
    criterio: não verificado
---
# Amazon Athena
## Informações Básicas
- **Tipos:** PLATAFORMA, SERVICO
- **Empresa/Fabricante:** [[amazon_web_services|Amazon Web Services]]
- **Website:** https://aws.amazon.com/athena/
- **Categorias:** [[warehouse_lakehouse|Data warehouse e lakehouse]]
- **Modelo de contratação:** subscription
- **Preço (USD):** US$ 5 por TB escaneado (plano On-demand, página oficial consultada em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://aws.amazon.com/athena/pricing/
## Descrição
SQL serverless sobre dados no S3, cobrado por consulta.
## Quando Utilizar
- Referência da faixa melhor custo-benefício em [[warehouse_lakehouse|Data warehouse e lakehouse]].
- Escolha para o melhor equilíbrio entre custo, capacidade e esforço de adoção.
### Quando NÃO utilizar
- Quando o orçamento precisa ser zero ou o requisito é o máximo de recursos corporativos.
## Compatibilidade e Plataformas
- **Plataformas:** cloud, web, cli
- **Linguagens:** sql
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- precoUSD é a tarifa de TB escaneado, não um valor mensal
## Alternativas
- [[clickhouse|ClickHouse]]
- DuckDB
- Trino
- [[motherduck|MotherDuck]]
- [[google_bigquery|Google BigQuery]]
- [[snowflake|Snowflake]]
- Databricks
- [[amazon_redshift|Amazon Redshift (ferramenta)]]
## Custo e Contratação
- US$ 5 por TB escaneado (plano On-demand, página oficial consultada em 2026-11-21)
- **Fonte:** https://aws.amazon.com/athena/pricing/
## Relacionamentos
- **Empresa:** [[amazon_web_services|Amazon Web Services]]
- **Categorias:** [[warehouse_lakehouse|Data warehouse e lakehouse]]
- **Nota anterior:** AWS Athena
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
