---
id: tipos_de_banco_de_dados
tipo: abordagem
source_hash: 561e06296b90ba605044f27cadb4dce5658264664d001d6159e64ff6fa2518a2
nome: "Types of database"
descricao: "The families of databases and the kind of question each answers well: relational, document, key-value, graph, time series and search."
exemplo: "A store keeps orders in a relational database, browsing sessions in a key-value one, and product search in a text index."
quando_usar:
  - "When starting a system and choosing where to keep the data"
  - "When an important query became slow or hard to write"
quando_evitar:
  - "To switch databases out of fashion: changing later is expensive, and an index may solve it"
---
# Types of database

## The idea
You keep clothes on hangers, spices in jars and photos in an album. There is no best piece of furniture: there is **what fits the way you will look for things**. Databases are the same.

```mermaid
flowchart TD
  Q{"How will you look for the data?"}:::foco
  Q -- "in many ways, or I do not know yet" --> R["Relational"]:::bom
  Q -- "in a single way" --> E{"Which one?"}:::foco
  E -- "by key" --> K["Key-value"]:::base
  E -- "by words" --> B["Search"]:::base
  E -- "by links" --> G["Graph"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

When in doubt, **start with relational**. It accepts questions you have not imagined yet.

## The families
- **Relational:** tables linked to each other, with rules the database enforces. Orders, payments, accounts.
- **Document:** each record is a complete card, and cards may differ. A catalog of varied products.
- **Key-value:** give the key, get the value, very fast. Sessions, cache, counters.
- **Column family:** heavy writing, spread over many machines. You must know the queries first.
- **Graph:** the link matters more than the item. Who knows whom, fraud detection.
- **Time series:** timed measurements that only pile up. Sensors, metrics.
- **Search:** finds similar words and sorts by relevance.
- **Vector:** finds what has a similar meaning. Used with AI models.
- **Analytical:** adds up millions of rows for a report. See [[linha_e_coluna|Row and column]].

## How to choose
1. Write the five most important queries in plain language.
2. Mark what cannot go wrong, such as balance and stock. That calls for transactions.
3. Estimate today's volume and the volume two years from now.
4. See whether the database the team already runs is enough. Many relational ones also store documents, text and vectors.
5. Only then think about one more.

## Common mistakes
- Choosing for the volume you dream of, not the one you have.
- Thinking "schemaless" means no rules. The rules just left the database and moved into the code.
- Using the search index as the only copy of the data.
- One database per novelty. Each needs backups, updates and someone who understands it.

## For experienced readers
- The cost of a second database is keeping both in agreement. Define which one is the source of truth and how the other is rebuilt from scratch.
- With documents, design for the query. If the main query changes, the design changes.
- "Non-relational" does not mean "no transactions". Read how far they reach: one record, one partition or everything.
- Before switching, try in this order: query, index, cache and read replica.

## Next step
Going with relational? Continue to [[modelagem_indices_e_transacoes|Modeling, indexes and transactions]].

Related: [[storage_engines|Storage engines]], [[cache_aside|Cache-aside]], [[sharding|Sharding]] and [[database_per_service|Database per service]].
