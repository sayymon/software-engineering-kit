---
id: como_escolher_isolamento_de_clientes
tipo: abordagem
source_hash: 54c6bac4d2ad20ff18a96435a866edb26d7e4be34d1bd4aa16b7b5e4096de49a
nome: "How to choose customer isolation"
descricao: "A guide to deciding what customers share and what belongs to each one: application, database or the whole environment."
exemplo: "Two hundred small stores share application and database. The large chain, which requires its own terms and audits, has a database of its own."
quando_usar:
  - "When designing a product that will serve several companies"
  - "When a large customer asks for a separate environment"
quando_evitar:
  - "In a system used by a single company: there are no customers to separate"
---
# How to choose customer isolation

## The idea
It is not "together" or "apart". It is **a ladder**, and each step isolates more and costs more. Start on the lowest one that meets what you promised, and keep the way up ready.

```mermaid
flowchart TD
  Q{"Does a law or contract require a separate environment?"}:::foco
  Q -- "yes" --> D["Everything dedicated"]:::base
  Q -- "no" --> R{"Must you restore or measure each customer apart?"}:::foco
  R -- "yes" --> B["Shared application, one database per customer"]:::base
  R -- "no" --> P["Everything shared, with the customer on every row"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The steps
1. **Everything shared:** the same database, and each row says whose it is. The cheapest, and the one that most depends on you making no mistakes.
2. **One database per customer:** the application is the same, the data is separate. Restoring one customer becomes easy, and changing the structure of hundreds of databases requires automation.
3. **Everything dedicated:** a full copy for each one. That is [[single_tenancy|Single-tenancy]].

You **can mix them**: most customers on the first step, and a few large ones on the third.

## Questions for the meeting
- How many customers will we have in two years: ten or ten thousand?
- What do the law and the contracts require **in writing**?
- How much does the smallest customer pay per month? Their step must fit in that.
- If a customer deletes everything by accident, how do we bring back only their data?
- Who takes care of this in the middle of the night?

## Step by step
1. Separate requirement from preference. "We want dedicated" often means "we want guarantees".
2. Choose the default step, for the majority.
3. Put the customer's identification on everything from the start: row, file, queue, cache and log.
4. Keep in one place the map of which customer is in which environment.
5. Rehearse moving a customer between steps. Without the rehearsal, the way out does not exist.

## Common mistakes
- Giving a dedicated environment to the first customer who asked, and repeating it with everyone.
- Sharing everything without testing whether one customer can see another.
- Separating the database and forgetting search, reports and files.
- Deciding on technique alone. Price and contract decide too.

## For experienced readers
- Decide per part of the system, not for all of it. Sensitive data on one step, the catalog on another.
- A row access rule in the database itself is a second barrier. Check that the application's account does not bypass it.
- A customer identifier in the key of everything is what makes the future move cheap.
- Give the dedicated step its own price and terms. It is another product for whoever operates it.
- When the shared step grows too large, split it into groups: [[cell_based_architecture|cells]].

## Next step
Staying on the shared step? Read [[multi_tenancy|Multi-tenancy]] before writing the first table.

Related: [[single_tenancy|Single-tenancy]], [[sharding|Sharding]], [[broken_access_control|Broken access control]] and [[backup_e_restauracao|Backup and restore]].
