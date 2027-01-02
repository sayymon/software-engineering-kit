---
id: agentic_rag
tipo: padrao
nome: Agentic RAG
aliases:
  - RAG agêntico
descricao: Um agente decide quando e o que recuperar, reformula consultas, escolhe fontes, avalia a qualidade dos resultados e repete a busca até ter evidência suficiente.
fonte_ids:
  - arxiv_agentic_rag
  - arxiv_selfrag
  - anthropic_agents
exemplo: O agente reformula a pergunta, busca em dois índices, nota que falta o dado de preços e faz uma terceira busca antes de responder.
quando_usar:
  - Perguntas multi-hop que exigem várias buscas
  - Várias fontes (documentos, SQL, web) com seleção dinâmica
  - Respostas que precisam validar a própria evidência
quando_evitar:
  - Perguntas simples em que o RAG direto basta
  - Cenários com orçamento de latência e custo apertado
status: publicado
fontes:
  - id: arxiv_agentic_rag
    tipo: artigo
    titulo: "Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG (Singh et al.)"
    link: https://arxiv.org/abs/2501.09136
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: arxiv_selfrag
    tipo: artigo
    titulo: "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection (Asai et al.)"
    link: https://arxiv.org/abs/2310.11511
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: RAG
problema: O RAG de um único passo falha em perguntas compostas, ambíguas ou que exigem fontes diferentes, pois recupera uma vez e responde com o que veio.
tradeoffs:
  - "Ganha: cobertura e precisão em perguntas complexas; paga: mais chamadas de LLM, latência e custo imprevisível"
  - "Ganha: autocorreção da recuperação; paga: comportamento menos determinístico e mais difícil de testar"
consequencias:
  - Limite de passos e orçamento de tokens evita loops
  - Avaliação precisa medir o caminho do agente, não só a resposta final
padroes:
  - "[[busca_hibrida_reranking|Busca Híbrida e Reranking]]"
  - "[[graphrag|GraphRAG]]"
  - "[[rag|RAG (padrão)]]"
  - "[[react_agente|ReAct (padrão)]]"
  - "[[reflection|Reflection]]"
  - "[[tool_use|Tool Use (padrão)]]"
casosDeUso:
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Agentic RAG
<!-- padrao:gen -->

## A ideia
No [[rag|RAG]] comum, a busca acontece uma vez. Aqui, um agente pesquisa como uma pessoa faria: lê o que veio, percebe o que falta e procura de novo.

```mermaid
flowchart TD
  P["Qual fornecedor subiu mais o preço este ano?"]:::base --> B["Escolhe onde e o que buscar"]:::foco --> L{"Já tenho tudo?"}:::foco
  L -- "falta o preço do ano passado" --> B
  L -- "sim" --> R["Responde com as fontes"]:::bom
  L -- "limite de buscas" --> N["Diz o que não achou"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Você precisa disto?
Olhe as perguntas que o RAG comum erra:
- **O trecho existia e não veio:** melhore a busca primeiro. Veja [[busca_hibrida_reranking|Busca Híbrida e Reranking]].
- **A pergunta precisa de duas ou mais buscas, ou de fontes diferentes:** este padrão ajuda.

## Erros comuns
- Usar para toda pergunta. Mande as simples ao RAG comum, com [[routing_llm|Routing]].
- Não limitar o número de buscas.
- Repetir a mesma busca com outras palavras. Mostre ao agente o que ele já tentou.
- Responder com meia evidência sem dizer o que faltou.

## Para quem já tem experiência
- Avalie o caminho, e não só o fim: quantas buscas, quais fontes, quantas inúteis.
- Consulta a banco escrita pelo modelo roda com usuário só de leitura, limite de tempo e as permissões da pessoa.
- Cada resultado lido pode trazer instruções escondidas, e aqui o agente lê muito mais.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
