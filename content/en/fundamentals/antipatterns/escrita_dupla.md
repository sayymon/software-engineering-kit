---
id: escrita_dupla
tipo: antipadrao
source_hash: 38588b4c4bd8f5acf4bee586473e5d18c79184b2e5933b755f63f0197b10a401
nome: Dual write without an outbox
descricao: Writing to the database and publishing the event in two steps, with no guarantee that both happen.
exemplo: The order is saved, the service goes down before publishing, and stock never hears about the sale.
sintomas:
  - Record in the database without the matching event, or the other way around
  - Job that compares two systems every night to fix differences
  - Difference that only shows up on the day of an outage or a release
causas:
  - Treating the database and the messaging as a single transaction
  - Publishing the event at the end of the code, outside the transaction
consequencias:
  - Systems that disagree about the same fact
  - Lost event with no error or alert
saida:
  - Write the event to a table, in the same transaction as the data
  - Publish from that table or from the change log of the database
  - Prepare the consumer to receive the same event more than once
---
# Dual write without an outbox

## The idea
You write the sale in the notebook and shout to the stockroom. If someone calls you **between the two**, the notebook says sold and the stockroom never heard.

```mermaid
flowchart TD
  S["Saves the order to the database"]:::base --> X["The service goes down here"]:::ruim
  X -. "never happens" .-> E["Publishes the event"]:::base
  S2["Saves the order and the notice together"]:::bom --> P["Another process publishes the notice, and repeats if needed"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

The way out is to write the notice **in the same transaction** as the order.

## For experienced readers
- Swapping the order does not help. Publishing first and failing to save announces a sale that does not exist.
- Catching the error does not help either. The crash gives the code no chance.
- The event can now go out twice. Consumers must be ready before you turn it on.
- It applies to any pair: database and email, database and search, database and a third-party API.
- Measure the age of the oldest unpublished notice. It gives away a stopped process.

## Next step
The full solution is in [[transactional_outbox|Transactional Outbox]].
