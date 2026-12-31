---
id: prototipacao_de_rag
tipo: caso-de-uso
nome: Prototipação de RAG
aliases:
  - prototipacao-rag
descricao: Montar rapidamente um protótipo de RAG para validar uma ideia.
funcionalidadesNecessarias:
  - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
  - "[[geracao_de_embeddings|Geração de embeddings]]"
  - "[[busca_semantica|Busca semântica]]"
categorias:
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[vector_store|Vector store]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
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
  - id: proto-rag-notebook
    nome: Protótipo em notebook
    descricao: Prova de conceito com poucos documentos em um dia.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[geracao_de_embeddings|Geração de embeddings]]"
    parametros:
      - chave: Ambiente de execução
        valor: Notebook hospedado
        fonte: editorial
      - chave: Escala típica
        valor: Poucos documentos em um dia
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Arquivos enviados à mão
        fonte: editorial
  - id: proto-rag-local
    nome: Protótipo local com vetor leve
    descricao: Índice em ChromaDB ou pgvector na máquina do time.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[busca_semantica|Busca semântica]]"
      - "[[execucao_local|Execução local]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Máquina do time com pgvector no Postgres 13 ou superior ou ChromaDB
        fonte: https://github.com/pgvector/pgvector
      - chave: Escala típica
        valor: Centenas de documentos
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Pasta de arquivos do time
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: proto-rag-avaliado
    nome: Protótipo com avaliação
    descricao: Conjunto de perguntas de referência para medir acerto.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Suíte de avaliação ao lado do protótipo
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de perguntas de referência
        fonte: editorial
      - chave: Fonte dos documentos
        valor: Documentos com respostas conhecidas
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Prototipação de RAG
## Descrição
Montar rapidamente um protótipo de RAG para validar uma ideia.
## Quando aplicar
- Provas de conceito
- Demonstrações para stakeholders
## Funcionalidades necessárias
- [[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]] - Combinação de recuperação de documentos com geração, para respostas baseadas em dados próprios.
- [[geracao_de_embeddings|Geração de embeddings]] - Conversão de texto ou outras mídias em vetores numéricos que representam significado.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Protótipos são descartáveis, então o menor esforço e gasto para validar a ideia manda.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
