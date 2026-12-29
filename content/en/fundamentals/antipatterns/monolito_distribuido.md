---
id: monolito_distribuido
tipo: antipadrao
source_hash: 56ebd2e50aa1a31b34ee07d2ffd882d961d7b4bb945df1300d55bd7a78e13af9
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
