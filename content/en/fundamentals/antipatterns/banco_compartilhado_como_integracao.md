---
id: banco_compartilhado_como_integracao
tipo: antipadrao
source_hash: 41c068eb5d8ffc8322b10b7049cd83d9ccb92de4fcb5b980e7f51651652e3820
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
# Shared database as integration

## The idea
Three families share the same fridge. Nobody knows what belongs to whom, and moving a shelf takes a meeting. Here the fridge is the database: **the tables become the agreement between the systems**, and nobody agreed to it.

```mermaid
flowchart TD
  P["Orders"]:::base --> B["The same table"]:::ruim
  F["Finance"]:::base --> B
  E["Stock"]:::base --> B
  B --> Q["Renaming a column breaks the others"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

The way out is to give each piece of data **one owner**. The others ask the owner, or receive a copy.

## For experienced readers
- Start by closing the **writes**. Direct reads are a nuisance; direct writes corrupt data.
- The database access log shows who uses each table. Trust it, not the list people remember.
- A view with a contract is a good step: the table is free to change while the consumers migrate.
- One database split by modules of the **same** system, with one team, is not this problem.

## Next step
Going to split the data? See [[database_per_service|Database per Service]].
