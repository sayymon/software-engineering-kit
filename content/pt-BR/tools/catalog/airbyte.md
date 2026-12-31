---
id: airbyte
tipo: ferramenta
nome: Airbyte
formasDeEntrega:
  - SOFTWARE
  - PLATAFORMA
empresa: "[[airbyte_inc|Airbyte]]"
aliases:
  - Airbyte
website: https://airbyte.com
categorias:
  - "[[ingestao_integracao_dados|Ingestão e integração de dados]]"
funcionalidades: []
casosDeUso: []
modelos: []
modeloContratacao:
  - free
  - subscription
plataformas:
  - linux
  - self-hosted
  - cloud
  - api
linguagens:
  - agnostica
porte:
  - media
  - grande
segmentos:
  - geral
  - dados-analytics
restricoes:
  - o núcleo usa Elastic License 2.0, que não é licença open source aprovada
  - o serviço gerenciado tem preço e política próprios
dataVerificacao: 2026-12-02
licenca:
  - Elastic-2.0
tags:
  - ferramenta
  - dados
  - elt
destaques:
  - categoria: ingestao_integracao_dados
    nivel: custo-beneficio
    criterio: conectores de ELT com execução local, licença Elastic-2.0 lida em 2026-12-02
---
# Airbyte
## Informações Básicas
- **Tipos:** SOFTWARE, PLATAFORMA
- **Empresa/Fabricante:** [[airbyte_inc|Airbyte]]
- **Website:** https://airbyte.com
- **Categorias:** [[ingestao_integracao_dados|Ingestão e integração de dados]]
- **Modelo de contratação:** free, subscription
- **Preço (USD):** núcleo gratuito, Elastic-2.0; serviço gerenciado à parte
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/airbytehq/airbyte
## Descrição
Plataforma de movimentação de dados com conectores para extrair de API, banco e arquivo e carregar em warehouse, lago ou destino de IA.
## Quando Utilizar
- ELT com muitos conectores e destino padronizado
- Pipeline que precisa de execução local e controle de dado
- Migração de dados entre fontes heterogêneas
### Quando NÃO utilizar
- Cópia simples e pontual que um script resolve
- Quando a política interna não aceita licença source-available
## Compatibilidade e Plataformas
- **Plataformas:** linux, self-hosted, cloud, api
- **Linguagens:** agnostica
- **Porte:** media, grande
- **Segmentos:** geral, dados-analytics
## Restrições e Especificações
- Elastic License 2.0 restringe oferecer o software como serviço gerenciado
- Conector precisa de dono, versão e teste de schema
- Carga cheia e incremental exigem estratégia de watermark
## Alternativas
- [[dbt_core|dbt Core]]
- Apache Airflow
## Custo e Contratação
- Núcleo gratuito, licença Elastic-2.0, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/airbytehq/airbyte
## Relacionamentos
- **Empresa:** [[airbyte_inc|Airbyte]]
- **Categorias:** [[ingestao_integracao_dados|Ingestão e integração de dados]]
