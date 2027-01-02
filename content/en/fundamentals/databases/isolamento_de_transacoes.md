---
id: isolamento_de_transacoes
tipo: abordagem
source_hash: c7478aae1d0aabb1e1c5dc0f028e9f92610feec78825e5c23e08b14965079c94
nome: "Transaction isolation"
descricao: "How much a transaction sees of what others are doing at the same time, and which mistakes the database prevents for you."
exemplo: "The rule requires someone on call. Ana and Caio leave at the same time: each transaction sees the other still on call, both pass, and nobody is left."
quando_usar:
  - "When two people can change the same data at the same time"
  - "When a report needs numbers that agree with each other"
quando_evitar:
  - "To make up for a transaction that waits for the network or a person: shorten it first"
---
# Transaction isolation

## The idea
Several people edit the same spreadsheet. Would you rather see each change **right away**, or work on a **photo** taken when you started? The isolation level is that choice, and the stronger it is, the more the database may say "redo it".

```mermaid
flowchart TD
  A["Ana asks: is anyone else on call?"]:::base --> A2["Yes, Caio. Ana leaves."]:::base
  B["Caio asks: is anyone else on call?"]:::base --> B2["Yes, Ana. Caio leaves."]:::base
  A2 --> X["Nobody on call"]:::ruim
  B2 --> X
  X --> S["At the serializable level, one is refused and redone"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## The levels, from weakest to strongest
1. **Read uncommitted:** may see what the other has not even confirmed. Almost never what you want.
2. **Read committed:** each query sees what was already confirmed. It is the default in many databases. Two queries in a row may give different answers.
3. **Repeatable read:** what you already read does not change until the end. In some databases, it is a photo from the start.
4. **Serializable:** the result is as if everyone had gone one at a time.

## How to choose
- **Changing a single row:** the default is enough, if the change is one step: "subtract 1 if there is any".
- **A report with several queries:** use the photo, so the totals agree.
- **A rule that depends on several rows:** on-call duty, limit per customer, time slots. Use serializable, or lock the rows the rule depends on.

## If the database refuses
At the stronger levels a refusal is normal, not a defect. Redo the **whole** transaction, from the first read, with a limit of attempts.

## Common mistakes
- Thinking that opening a transaction already prevents every mistake.
- Reading the balance, calculating in the application and writing the result.
- Redoing only the last command.
- Sending email inside the transaction. If it is redone, the email goes out twice.

## For experienced readers
- The name of the level does not guarantee the same behavior in two databases. Read what yours really prevents.
- The on-call case gets past the photo: each transaction writes a different row, and neither sees a conflict.
- Serializable only protects if every transaction involved uses it.
- A long transaction holds old versions and makes the database grow. Watch the oldest open one.
- A database constraint, such as a unique value or a range without overlap, is often simpler than raising the level.

## Next step
Want to see the same problem outside the database? Open [[condicao_de_corrida|Race condition]].

Related: [[modelagem_indices_e_transacoes|Modeling, indexes and transactions]], [[deadlock|Deadlock]] and [[transactional_outbox|Transactional outbox]].
