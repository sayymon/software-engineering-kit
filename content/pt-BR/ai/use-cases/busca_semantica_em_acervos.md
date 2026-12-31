---
id: busca_semantica_em_acervos
tipo: caso-de-uso
nome: Busca semântica em acervos
aliases:
  - busca-semantica
descricao: Encontrar documentos e trechos por significado em acervos grandes.
funcionalidadesNecessarias:
  - "[[busca_semantica|Busca semântica]]"
  - "[[geracao_de_embeddings|Geração de embeddings]]"
categorias:
  - "[[vector_store|Vector store]]"
  - "[[rag_categoria|Ferramentas de RAG]]"
criteriosDesempate:
  - lock-in
  - custo
  - privacidade-de-dados
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[pesquisa_e_conhecimento|Pesquisa e conhecimento]]"
variacoes:
  - id: busca-acervo-documentos
    nome: Acervo de documentos corporativos
    descricao: Busca por significado em PDFs, manuais e políticas.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[geracao_de_embeddings|Geração de embeddings]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: SQL com extensão pgvector no Postgres 13 ou superior
        fonte: https://github.com/pgvector/pgvector
      - chave: Escala típica
        valor: Milhões de trechos
        fonte: editorial
      - chave: Fonte dos documentos
        valor: PDFs, manuais e políticas
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: busca-catalogo-produtos
    nome: Catálogo de produtos
    descricao: Busca por intenção do cliente sobre descrição e atributos.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[geracao_de_embeddings|Geração de embeddings]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Mecanismo de busca com vetores e filtros
        fonte: editorial
      - chave: Escala típica
        valor: Milhões de produtos
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Descrição e atributos de itens
        fonte: editorial
  - id: busca-base-codigo
    nome: Base de código
    descricao: Busca por funcionalidade em repositórios grandes.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[geracao_de_embeddings|Geração de embeddings]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Indexador de código com símbolos
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de repositórios
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Código-fonte e histórico de commits
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Busca semântica em acervos
## Descrição
Encontrar documentos e trechos por significado em acervos grandes.
## Quando aplicar
- Acervos de documentos e notas
- Descoberta por similaridade
## Funcionalidades necessárias
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
- [[geracao_de_embeddings|Geração de embeddings]] - Conversão de texto ou outras mídias em vetores numéricos que representam significado.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Vetores gerados por um modelo ficam presos a ele, e armazenar em formato aberto permite reindexar com outro fornecedor.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[pesquisa_e_conhecimento|Pesquisa e conhecimento]]
