---
id: neo4j
tipo: ferramenta
nome: Neo4j
formasDeEntrega:
  - SOFTWARE
  - PLATAFORMA
empresa: "[[neo4j_inc|Neo4j Inc]]"
aliases:
  - Neo4j
categorias:
  - "[[banco_grafos|Banco de grafos]]"
padroes:
  - "[[graphrag|GraphRAG]]"
estruturasDeDados:
  - "[[grafo|Grafo]]"
algoritmos:
  - "[[bfs|Busca em largura (BFS)]]"
  - "[[dijkstra|Algoritmo de Dijkstra]]"
funcionalidades: []
casosDeUso:
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[busca_semantica_em_acervos|Busca semântica em acervos]]"
modelos: []
modeloContratacao:
  - open-source
  - free
  - enterprise
plataformas:
  - linux
  - macos
  - windows
  - cli
  - self-hosted
  - cloud
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - dados-analytics
restricoes:
  - a edição Community é GPLv3; recursos de cluster e segurança avançada ficam na edição Enterprise (preço não verificado)
dataVerificacao: 2026-11-23
tags:
  - ferramenta
  - banco-grafos
destaques:
  - categoria: banco_grafos
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: banco_grafos
    nivel: essencial
    criterio: não verificado
---
# Neo4j
## Informações Básicas
- **Tipos:** SOFTWARE, PLATAFORMA
- **Empresa/Fabricante:** [[neo4j_inc|Neo4j Inc]]
- **Website:** https://neo4j.com/
- **Categorias:** [[banco_grafos|Banco de grafos]]
- **Modelo de contratação:** open-source, free, enterprise
- **Preço (USD):** Gratuito, licença GPL-3.0 (campo license da API do [[github|GitHub]], lido em 2026-11-23)
- **Data de verificação:** 2026-11-23
- **Fonte do preço:** https://github.com/neo4j/neo4j
## Descrição
[[banco_grafos|Banco de grafos]] mais usado, com a linguagem Cypher, índices vetoriais e ecossistema para [[graphrag|GraphRAG]].
## Quando Utilizar
- Dados com muitas relações (conhecimento, recomendação, fraude).
- [[graphrag|GraphRAG]]: recuperação sobre grafo de conhecimento.
### Quando NÃO utilizar
- Quando as consultas são tabulares e o relacional resolve.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli, self-hosted, cloud
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** dados-analytics
## Restrições e Especificações
- a edição Community é GPLv3; recursos de cluster e segurança avançada ficam na edição Enterprise (preço não verificado)
## Alternativas
- Memgraph
- ArangoDB
- Amazon Neptune
- JanusGraph
## Custo e Contratação
- Gratuito, licença GPL-3.0 (campo license da API do [[github|GitHub]], lido em 2026-11-23)
- **Fonte:** https://github.com/neo4j/neo4j
## Documentação
- https://neo4j.com/docs/
## Relacionamentos
- **Empresa:** [[neo4j_inc|Neo4j Inc]]
- **Categorias:** [[banco_grafos|Banco de grafos]]
- **Casos de uso:** [[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]], [[busca_semantica_em_acervos|Busca semântica em acervos]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
