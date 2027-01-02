---
id: busca_hibrida_reranking
tipo: padrao
nome: Busca Híbrida e Reranking
aliases:
  - Hybrid Search
  - Reranking
descricao: Combina busca lexical (BM25) e vetorial, funde os resultados e reordena os melhores candidatos com um modelo reranker mais preciso antes de montar o contexto.
fonte_ids:
  - anthropic_recuperacao_contextual
  - azure_rrf
exemplo: A busca por palavra e a vetorial retornam 50 candidatos, a fusão por RRF os junta e o reranker devolve os 5 melhores.
quando_usar:
  - Bases com termos técnicos, SKUs, nomes próprios e códigos
  - RAG em que a precisão do top-k define a qualidade da resposta
  - Corpora grandes em que o recall inicial precisa de refinamento
quando_evitar:
  - Bases pequenas em que a busca vetorial simples já acerta
  - Cenários de latência muito baixa sem espaço para uma segunda etapa
status: publicado
fontes:
  - id: anthropic_recuperacao_contextual
    tipo: guia
    titulo: "Contextual Retrieval (Anthropic)"
    link: https://www.anthropic.com/research/contextual-retrieval
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_rrf
    tipo: guia
    titulo: "Hybrid search scoring with Reciprocal Rank Fusion (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[vector_store|Vector store]]"
  - "[[modelo_de_embedding|Modelo de embedding]]"
  - "[[reranking|Reranking]]"
familia: ia
subfamilia: RAG
problema: A busca só vetorial erra termos exatos, siglas e códigos, e a ordem dos resultados nem sempre coloca o trecho mais útil no topo.
tradeoffs:
  - "Ganha: maior recall e precisão no topo; paga: latência e custo do reranker"
  - "Ganha: robustez a termos exatos; paga: dois índices e fusão (RRF) para ajustar"
consequencias:
  - Medir recall@k e MRR antes e depois evita complexidade sem retorno
  - O número de candidatos para o reranker equilibra qualidade e demora, e precisa ser medido
padroes:
  - "[[agentic_rag|Agentic RAG]]"
  - "[[graphrag|GraphRAG]]"
  - "[[rag|RAG (padrão)]]"
casosDeUso:
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[busca_semantica_em_acervos|Busca semântica em acervos]]"
  - "[[prototipacao_de_rag|Prototipação de RAG]]"
  - "[[geracao_de_embeddings_para_busca|Geração de embeddings para busca]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Busca Híbrida e Reranking
<!-- padrao:gen -->

## A ideia
Duas buscas são melhores que uma. Uma acha a **palavra exata**, como um código; a outra acha o **sentido**, mesmo com outras palavras. Depois, um modelo relê os candidatos e põe os melhores na frente.

```mermaid
flowchart TD
  P["Pergunta: erro TS-999 ao pagar"]:::base --> L["Por palavra: acha TS-999"]:::foco
  P --> V["Por sentido: acha falha no pagamento"]:::foco
  L --> F["Junta as duas listas"]:::base
  V --> F
  F --> R["Relê e reordena os candidatos"]:::foco --> T["Os melhores vão para o modelo"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Em que ordem adotar
1. Meça a busca que você tem: em quantas perguntas o trecho certo aparece?
2. Acrescente a busca por palavra. É barata e resolve códigos, siglas e nomes.
3. Acrescente a releitura se o trecho certo **aparece**, mas longe do topo.

A releitura só reordena. Se o trecho não veio na primeira busca, ela não o encontra.

## Erros comuns
- Somar as notas das duas buscas. Elas usam escalas diferentes. Junte pela **posição** em cada lista, como faz o método RRF.
- Mandar poucos candidatos para a releitura. Mandar demais também custa tempo.
- Não tratar acentos e variações da língua na busca por palavra.
- Adotar tudo de uma vez e não saber o que ajudou.

## Para quem já tem experiência
- Num teste publicado em 2024, somar busca por palavra e releitura a trechos com contexto reduziu as falhas de busca de 5,7% para 1,9%. Os seus números serão outros: meça.
- Aplique as permissões nas duas buscas, e antes da junção.
- Dê peso diferente às listas só se a medição mostrar ganho.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
