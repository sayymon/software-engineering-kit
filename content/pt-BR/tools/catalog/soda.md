---
id: soda
tipo: ferramenta
nome: Soda
formasDeEntrega:
  - BIBLIOTECA
  - PLATAFORMA
empresa: "[[soda_data|Soda Data]]"
aliases:
  - Soda Core
  - Soda Cloud
website: https://www.soda.io
categorias:
  - "[[qualidade_observabilidade_dados|Qualidade e observabilidade de dados]]"
funcionalidades: []
casosDeUso: []
modelos: []
modeloContratacao:
  - free
  - subscription
plataformas:
  - cli
  - api
  - cloud
linguagens:
  - python
  - sql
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
  - qualidade
destaques:
  - categoria: qualidade_observabilidade_dados
    nivel: custo-beneficio
    criterio: contrato e qualidade de dados, licença Elastic-2.0 lida em 2026-12-02
---
# Soda
## Informações Básicas
- **Tipos:** BIBLIOTECA, PLATAFORMA
- **Empresa/Fabricante:** [[soda_data|Soda Data]]
- **Website:** https://www.soda.io
- **Categorias:** [[qualidade_observabilidade_dados|Qualidade e observabilidade de dados]]
- **Modelo de contratação:** free, subscription
- **Preço (USD):** núcleo gratuito, Elastic-2.0; serviço gerenciado à parte
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/sodadata/soda-core
## Descrição
Motor de contrato e qualidade de dados que executa verificações declarativas em tabelas e falha o pipeline quando o dado sai do esperado.
## Quando Utilizar
- Verificação de qualidade antes de publicar tabela
- Contrato de dados com teste executável
- Monitoramento de dado crítico para decisão
### Quando NÃO utilizar
- Como substituto de dono e de contrato de dados
- Quando a política interna não aceita licença source-available
## Compatibilidade e Plataformas
- **Plataformas:** cli, api, cloud
- **Linguagens:** python, sql
- **Porte:** media, grande
- **Segmentos:** geral, dados-analytics
## Restrições e Especificações
- Elastic License 2.0 permite uso e modificação, mas restringe oferecer o software como serviço gerenciado
- Verificação sem dono e sem alerta vira ruído
- Custo e limite do serviço gerenciado são definidos à parte
## Alternativas
- Great Expectations
- [[dbt_core|dbt Core]]
## Custo e Contratação
- Núcleo gratuito, licença Elastic-2.0, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/sodadata/soda-core
## Relacionamentos
- **Empresa:** [[soda_data|Soda Data]]
- **Categorias:** [[qualidade_observabilidade_dados|Qualidade e observabilidade de dados]]
