---
id: escrita_dupla
tipo: antipadrao
source_hash: 0c9f33e0eaa5c2ae1b3e010a566205e8b6e1f5e885bf27b11ac8b26b0171d141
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
