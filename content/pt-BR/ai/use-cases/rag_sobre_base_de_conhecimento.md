---
id: rag_sobre_base_de_conhecimento
tipo: caso-de-uso
nome: RAG sobre base de conhecimento
aliases:
  - rag-base-conhecimento
descricao: Responder perguntas com base em documentos e dados próprios, com fontes.
funcionalidadesNecessarias:
  - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
  - "[[geracao_de_embeddings|Geração de embeddings]]"
  - "[[busca_semantica|Busca semântica]]"
  - "[[contexto_longo|Contexto longo]]"
categorias:
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[vector_store|Vector store]]"
  - "[[banco_grafos|Banco de grafos]]"
criteriosDesempate:
  - privacidade-de-dados
  - custo
  - lock-in
criterioPadrao: privacidade-de-dados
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
macro: "[[ia_aplicada_e_agentes|IA aplicada e agentes]]"
variacoes:
  - id: rag-suporte-faq
    nome: Suporte e FAQ
    descricao: Respostas com citação sobre manuais e artigos de ajuda.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[busca_semantica|Busca semântica]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou TypeScript com orquestrador de RAG
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de artigos de ajuda
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Manuais e FAQ públicos
        fonte: editorial
  - id: rag-documentacao-interna
    nome: Documentação interna
    descricao: Perguntas sobre wikis, políticas e processos da empresa.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[geracao_de_embeddings|Geração de embeddings]]"
      - "[[contexto_longo|Contexto longo]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou TypeScript com conectores de wiki
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de milhares de páginas
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Wikis, políticas e processos internos
        fonte: editorial
  - id: rag-juridico-compliance
    nome: Jurídico e conformidade
    descricao: Respostas sobre normas e contratos com trecho de origem.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[busca_semantica|Busca semântica]]"
      - "[[contexto_longo|Contexto longo]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com reranqueamento e citação de trecho
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de contratos e normas
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Contratos e legislação com versões
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# RAG sobre base de conhecimento
## Descrição
Responder perguntas com base em documentos e dados próprios, com fontes.
## Quando aplicar
- Bases internas e documentação
- Suporte com conhecimento proprietário
## Funcionalidades necessárias
- [[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]] - Combinação de recuperação de documentos com geração, para respostas baseadas em dados próprios.
- [[geracao_de_embeddings|Geração de embeddings]] - Conversão de texto ou outras mídias em vetores numéricos que representam significado.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. A base de conhecimento costuma ser interna, então o local de armazenamento e processamento define a arquitetura.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
