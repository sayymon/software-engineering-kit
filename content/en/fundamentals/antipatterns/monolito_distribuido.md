---
id: monolito_distribuido
tipo: antipadrao
source_hash: 7c5d97a2b39c56083ae75ae9022f0a73359d8db3fa4db527a85cd2d2fe40889e
nome: Distributed monolith
descricao: "Several services that only work, change and ship together: it has the cost of distribution without the independence."
exemplo: To change the shipping calculation, three services are changed and released in the same window, in an agreed order.
sintomas:
  - A small change requires releasing several services together
  - One failing service takes the others down
  - The services share the same model library or the same database
  - Tests only pass with the whole environment up
causas:
  - Split by technical layer instead of by part of the business
  - Boundary decided before understanding the domain
  - Rush to leave a single system
consequencias:
  - Slower releases than in a single system
  - Cascading failures and hard diagnosis
  - More infrastructure to maintain with no gain in autonomy
saida:
  - Measure which services are always released together
  - Merge back the ones that always change together, as modules of one system
  - Redraw the boundary by the language of the business
  - Replace a synchronous call with an event where the answer can wait
---
# Distributed monolith

## The idea
The company split into three buildings, but nobody signs anything without the other two. Now there are **the costs of three buildings** and the same wait as before.

```mermaid
flowchart TD
  M["Change the shipping calculation"]:::base --> A["Service 1 changes"]:::ruim
  M --> B["Service 2 changes"]:::ruim
  M --> C["Service 3 changes"]:::ruim
  A --> P["They can only be released together"]:::ruim
  B --> P
  C --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

The test is simple: **can you release one alone, on a Tuesday afternoon, without telling anyone?**

## For experienced readers
- History tells the truth: list the services that changed together in the last three months.
- Merging them back is not a defeat. Modules in a single system cost less than a wrong boundary.
- A shared library with the business model ties everyone to the same version. Share utilities, not rules.
- A contract tested on both sides allows separate releases. Without it, the full environment becomes mandatory.

## Next step
Thinking of merging? See [[monolito_modular|Modular Monolith]].
