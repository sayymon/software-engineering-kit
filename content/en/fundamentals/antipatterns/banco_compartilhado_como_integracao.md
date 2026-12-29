---
id: banco_compartilhado_como_integracao
tipo: antipadrao
source_hash: f4d108ef628a1cc167fe6c44aad553528ece719f1e76d7e56e0af56513302a7e
nome: Shared database as integration
descricao: Several systems read and write the same tables, and the schema becomes the contract between them.
exemplo: The finance report reads the orders table directly. Renaming a column breaks the monthly closing.
sintomas:
  - Nobody knows who uses a column before changing it
  - A heavy query from one system slows another down
  - The same rule is written in more than one system
causas:
  - It is the fastest way to integrate on day one
  - No interface for the data the other side needs
consequencias:
  - A schema change depends on agreeing with everyone
  - One system interferes with the operation of the other
  - Business rule bypassed by direct writes
saida:
  - Map who reads and who writes each table
  - Choose an owner for each piece of data and close writing for the others
  - Offer an interface, event or read copy to consumers
  - Remove direct accesses one by one, with a deadline
---
