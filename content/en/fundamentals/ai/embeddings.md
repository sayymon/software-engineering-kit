---
id: embeddings
tipo: abordagem
source_hash: f94e01698832a72c8068a774561359b6141de21320445bbf3ac30b9d7e22ee69
nome: "Embeddings"
descricao: "A list of numbers that represents the meaning of a text, image or product, so that the machine can measure how alike two things are."
exemplo: "Someone searching for \"cancel subscription\" finds the article \"How to end my plan\", even without a single word in common."
quando_usar:
  - "Searching by meaning, not only by the exact word"
  - "Recommending similar items, grouping texts or finding duplicates"
  - "Choosing the passages a language model will receive"
quando_evitar:
  - "Searching for a code, a proper name or an exact number: word search gets it right more often"
  - "A rule that must be explained: \"they were close\" is a weak explanation"
---
# Embeddings

## The idea
A map. On a map of cities, close means **close by road**. On a map of meanings, close means **alike**. The embedding is the **address** of each text on that map.

```mermaid
flowchart TD
  P["Question: cancel subscription"]:::foco --> E["Becomes an address on the map"]:::base
  D["Help articles, already with an address"]:::base --> C["Looks for the closest neighbors"]:::foco
  E --> C
  C --> R["How to end my plan"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A paper map has two directions. Here there are **hundreds or thousands**, and nobody can say what each one means alone. What matters is the distance.

## Step by step of a search by meaning
1. **Cut** the documents into passages that make sense on their own.
2. **Calculate** the embedding of each passage, once, and store it with the text.
3. A question arrives: calculate its embedding **with the same model**.
4. **Search** for the closest passages.
5. Apply permissions: may this person see this document?
6. Show them, or hand them to a model to answer: [[rag|RAG]].

## How "close" is measured
The most common measure is **cosine similarity**: it compares the direction of two lists of numbers. The higher, the more alike.

There is no magic score. 0.8 may be great in one model and weak in another. **Find your threshold with real examples.**

## Common mistakes
- Comparing embeddings from different models. They are different maps, and the distance means nothing.
- Huge passages that mix five subjects in a single address.
- Thinking that alike is equal. "I want to cancel" and "I do not want to cancel" may be quite close.
- Always returning something. The closest may be far away: accept "nothing found".
- Forgetting to update the embedding when the text changes.

## For experienced readers
- Combine word search and meaning search, and rerank at the end. Each covers the other's failure: [[busca_hibrida_reranking|Hybrid search and reranking]].
- With a few thousand items, compare with all of them. An approximate index is faster and misses some neighbors: measure recall against exact search.
- A permission filter applied after the search may leave the list empty. Filter inside it.
- Changing models is a migration: recalculate everything in parallel, compare and only then switch. Keep the model version next to each vector.
- The vector carries information from the original text. Give it the same protection, and delete both together.

## Next step
Use the passages found to answer: [[rag|RAG]].

Related: [[modelo_de_linguagem|How a language model works]], [[semantic_caching|Semantic Caching]] and [[avaliacao_e_deriva|Model evaluation and drift]].
