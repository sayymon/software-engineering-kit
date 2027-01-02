---
id: graphrag
tipo: padrao
nome: GraphRAG
aliases:
  - Graph RAG
descricao: Extrai entidades e relações dos documentos para montar um grafo de conhecimento e resumos de comunidades, usados na recuperação para responder perguntas que dependem de conexões e de visão global.
fonte_ids:
  - arxiv_graphrag
  - msft_graphrag
exemplo: O pipeline monta um grafo de empresas e contratos e responde quais fornecedores concentram risco em vários contratos.
quando_usar:
  - Perguntas de síntese sobre um corpus inteiro
  - Domínios ricos em relações (pessoas, empresas, contratos, componentes)
  - Investigação e due diligence com múltiplos saltos entre fatos
quando_evitar:
  - Perguntas pontuais respondidas por um trecho
  - Corpora pequenos ou sem entidades claras, em que o custo de indexação não se paga
status: publicado
fontes:
  - id: arxiv_graphrag
    tipo: artigo
    titulo: "From Local to Global: A Graph RAG Approach to Query-Focused Summarization (Edge et al.)"
    link: https://arxiv.org/abs/2404.16130
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: msft_graphrag
    tipo: artigo
    titulo: GraphRAG (documentação Microsoft)
    link: https://microsoft.github.io/graphrag/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[vector_store|Vector store]]"
familia: ia
subfamilia: RAG
problema: O RAG por trechos isolados responde mal perguntas globais (temas, relações entre entidades) que atravessam muitos documentos.
tradeoffs:
  - "Ganha: respostas globais e relacionais; paga: indexação cara (chamadas de LLM para extrair o grafo)"
  - "Ganha: dá para seguir as relações até a origem; paga: grafo e resumos precisam de atualização ao mudar os documentos"
consequencias:
  - O custo de indexação cresce com o volume do corpus
  - Qualidade depende da extração de entidades
padroes:
  - "[[agentic_rag|Agentic RAG]]"
  - "[[busca_hibrida_reranking|Busca Híbrida e Reranking]]"
  - "[[rag|RAG (padrão)]]"
casosDeUso:
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
  - "[[contratos_e_documentos_juridicos|Contratos e documentos jurídicos]]"
  - "[[analise_de_documentos_e_imagens|Análise de documentos e imagens]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# GraphRAG
<!-- padrao:gen -->

## A ideia
Em vez de procurar trechos soltos, monte antes um mapa de quem se liga a quem. Aí dá para responder perguntas sobre o **conjunto**.

```mermaid
flowchart TD
  D["Contratos, e-mails e atas"]:::base --> G["Modelo extrai pessoas, empresas e ligações"]:::foco --> C["Agrupa o que é próximo e resume cada grupo"]:::foco --> R["Responde: quais são os riscos que se repetem?"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Qual pergunta você tem?
- **"Qual é o prazo do contrato 12?"** Está num trecho. Use [[rag|RAG]].
- **"Quais temas aparecem em todos os contratos?"** Nenhum trecho responde sozinho. Aqui o GraphRAG ajuda.
- **"Quantos contratos vencem em março?"** É uma conta. Use uma consulta ao banco.

## Erros comuns
- Adotar sem ter perguntas do segundo tipo. Montar o mapa custa muitas chamadas ao modelo.
- Não juntar nomes iguais. "Acme", "Acme S.A." e "a contratada" viram três empresas.
- Confiar em toda ligação. O modelo pode ter inventado; guarde o trecho de origem.
- Não planejar a atualização quando os documentos mudam.

## Para quem já tem experiência
- Se as relações já estão num banco, consulte-o. Não peça ao modelo que as redescubra.
- O resumo do grupo mistura documentos. Se cada pessoa vê uma parte, ele pode vazar o que ela não veria.
- Teste com uma amostra e calcule o custo do total antes de indexar tudo.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
