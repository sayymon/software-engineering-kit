---
id: redis
tipo: ferramenta
nome: Redis
formasDeEntrega:
  - SOFTWARE
  - SERVICO
empresa: "[[redis_ltd|Redis Ltd]]"
aliases:
  - Redis
categorias:
  - "[[chave_valor_cache|Chave-valor e cache]]"
estruturasDeDados:
  - "[[bloom_filter|Bloom filter]]"
  - "[[skip_list|Skip list]]"
  - "[[tabela_hash|Tabela hash]]"
padroes:
  - "[[agent_memory|Agent Memory]]"
  - "[[cache_aside|Cache-aside]]"
  - "[[database_per_service|Database per Service]]"
  - "[[inbox_idempotent_consumer|Inbox e Idempotent Consumer]]"
  - "[[leader_election|Leader Election]]"
  - "[[rate_limiting|Rate Limiting]]"
  - "[[semantic_caching|Semantic Caching]]"
  - "[[sharding|Sharding]]"
funcionalidades: []
casosDeUso: []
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
  - chave-valor-cache
destaques:
  - categoria: chave_valor_cache
    nivel: essencial
    criterio: não verificado
---
# Redis (ferramenta)
## Informações Básicas
- **Tipos:** SOFTWARE, SERVICO
- **Empresa/Fabricante:** [[redis_ltd|Redis Ltd]]
- **Website:** https://redis.io
- **Categorias:** [[chave_valor_cache|Chave-valor e cache]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença AGPL-3.0 (arquivo de licença do repositório lido em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://github.com/redis/redis
## Descrição
Armazenamento em memória para cache, filas leves e estruturas de dados.
## Quando Utilizar
- Referência da faixa mais barata em [[chave_valor_cache|Chave-valor e cache]].
- Escolha quando o custo precisa ficar o mais baixo possível (gratuito ou código aberto).
### Quando NÃO utilizar
- Quando suporte dedicado, SLA ou recursos corporativos forem requisito.
## Compatibilidade e Plataformas
- **Plataformas:** cloud, self-hosted, linux, cli
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- Valkey
- DragonflyDB
- [[upstash|Upstash]]
- Redis Cloud
- Amazon ElastiCache
- [[amazon_dynamodb|Amazon DynamoDB (ferramenta)]]
- Azure Managed Redis
- Google Memorystore
## Custo e Contratação
- Gratuito, licença AGPL-3.0 (arquivo de licença do repositório lido em 2026-11-21)
- **Fonte:** https://github.com/redis/redis
## Relacionamentos
- **Empresa:** [[redis_ltd|Redis Ltd]]
- **Categorias:** [[chave_valor_cache|Chave-valor e cache]]
- **Nota anterior:** [[redis|Redis]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
