---
id: postgresql
tipo: ferramenta
nome: PostgreSQL
formasDeEntrega:
  - SOFTWARE
  - SERVICO
empresa: "[[postgresql_global_development_group|PostgreSQL Global Development Group]]"
aliases:
  - PostgreSQL
categorias:
  - "[[banco_relacional|Banco relacional]]"
padroes:
  - "[[cache_aside|Cache-aside]]"
  - "[[cqrs|CQRS]]"
  - "[[database_per_service|Database per Service]]"
  - "[[event_sourcing|Event Sourcing]]"
  - "[[inbox_idempotent_consumer|Inbox e Idempotent Consumer]]"
  - "[[sharding|Sharding]]"
  - "[[transactional_outbox|Transactional Outbox]]"
estruturasDeDados:
  - "[[b_tree|B-tree]]"
funcionalidades: []
casosDeUso:
  - "[[lancar_produto_saas_com_pouca_equipe|Lançar um produto SaaS com pouca equipe]]"
  - "[[operar_produto_financeiro|Operar um produto financeiro com dados consistentes e identidade segura]]"
  - "[[hospedar_sistemas_de_saude_com_seguranca|Hospedar sistemas de saúde com segurança e indicadores]]"
  - "[[prover_servicos_digitais_publicos|Prover serviços digitais públicos com software aberto]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - cloud
  - self-hosted
  - linux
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
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - banco-relacional
destaques:
  - categoria: banco_relacional
    nivel: essencial
    criterio: não verificado
---
# PostgreSQL
## Informações Básicas
- **Tipos:** SOFTWARE, SERVICO
- **Empresa/Fabricante:** [[postgresql_global_development_group|PostgreSQL Global Development Group]]
- **Website:** https://www.postgresql.org
- **Categorias:** [[banco_relacional|Banco relacional]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença PostgreSQL License (arquivo de licença do repositório lido em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://github.com/postgres/postgres
## Descrição
[[banco_relacional|Banco relacional]] open source, extensível, referência de mercado para dados transacionais.
## Quando Utilizar
- Referência da faixa mais barata em [[banco_relacional|Banco relacional]].
- Escolha quando o custo precisa ficar o mais baixo possível (gratuito ou código aberto).
### Quando NÃO utilizar
- Quando suporte dedicado, SLA ou recursos corporativos forem requisito.
## Compatibilidade e Plataformas
- **Plataformas:** cloud, self-hosted, linux, cli
- **Linguagens:** sql
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- MariaDB
- SQLite
- [[neon|Neon]]
- PlanetScale
- CockroachDB
- [[amazon_aurora|Amazon Aurora (ferramenta)]]
- Google Cloud Spanner
- Azure SQL Database
## Custo e Contratação
- Gratuito, licença PostgreSQL License (arquivo de licença do repositório lido em 2026-11-21)
- **Fonte:** https://github.com/postgres/postgres
## Relacionamentos
- **Empresa:** [[postgresql_global_development_group|PostgreSQL Global Development Group]]
- **Categorias:** [[banco_relacional|Banco relacional]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
