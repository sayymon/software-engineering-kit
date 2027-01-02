---
id: indices_de_banco
tipo: abordagem
source_hash: 7ec546bb1d4cfa52fc4669a1c7a06ac3a6d9764c03958cc5e87ef89fe05d66ae
nome: "Database indexes"
descricao: "A separate sorted list that lets the database find rows without reading the whole table, in exchange for more work on each write."
exemplo: "Looking up one customer's orders read a million rows. With an index by customer, it reads only that customer's twenty."
quando_usar:
  - "When a query filters or sorts a large table and returns few rows"
  - "When joining two tables became slow"
quando_evitar:
  - "On a small table, which the database reads whole in an instant"
  - "On a column that almost always has the same value"
---
# Database indexes

## The idea
To find "stack" in a book without an index, you read the whole book. With the index at the back, you go straight to the page. The price: **each new page forces someone to update the index**.

```mermaid
flowchart TD
  C["Find Ana's orders"]:::base --> Q{"Is there an index by customer?"}:::foco
  Q -- "no" --> T["Reads the whole table"]:::ruim
  Q -- "yes" --> I["Finds Ana in the sorted list"]:::bom
  I --> L["Reads only Ana's rows"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## The order of the columns
An index by **last name and first name** works like a phone book:

- Searching by last name: fast.
- Searching by last name and first name: fast.
- Searching only by first name: the list does not help, because first names are scattered.

So the question is not only "which columns", but **"in which order"**.

## Step by step
1. Take the slow query that runs most often.
2. Ask the database for its plan and see whether it reads the whole table.
3. Create an index that starts with the columns compared with "equals". Then add the one used for a range or for sorting.
4. Look at the plan again, with a volume close to the real one.
5. Write down which query that index serves. One day someone will want to delete it.

## Why the database ignored my index
- The query returns a good part of the table. Reading everything is cheaper.
- The filter changes the column, such as lowercasing the email. Create the index on that same expression.
- The search starts with anything: "ends with smith". The list is sorted by the beginning.
- The requested column is not the first in the index.
- The database statistics are old.

## Common mistakes
- One index per column. Every write now updates all of them.
- Testing with a hundred rows and concluding it is fast.
- Having one index by customer and another by customer and date. The second almost always serves both.
- Creating the index in production at peak time, locking the table.

## For experienced readers
- An index that already has every requested column avoids the trip to the table. It is powerful, and it grows fast.
- An index over only the rows that matter, such as "open", stays small and cheap.
- A foreign key does not get an index by itself in every database. Check before deleting a customer takes minutes.
- A random key spreads writes across the whole tree. One that grows over time always writes near the end.
- Look at real usage and remove the ones nobody queries. First check the replicas and the month-end reports.

## Next step
Want to see the structure inside? Open [[b_tree|B-tree]].

Related: [[modelagem_indices_e_transacoes|Modeling, indexes and transactions]], [[consultas_sql|SQL queries]] and [[analise_de_complexidade|Complexity analysis]].
