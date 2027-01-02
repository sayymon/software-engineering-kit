---
id: saga_sem_idempotencia
tipo: antipadrao
source_hash: 393ccf20b422e6ec346314d23b6c0d867b1d59956a0ec959c25afe753bc3e219
nome: Saga without idempotency
descricao: Steps and compensations of a saga that, when repeated, produce the effect twice.
exemplo: The refund message arrives twice after an outage, and the customer gets the money back twice.
sintomas:
  - Double charge, refund or reservation after a failure
  - The team avoids resending the message for fear of the effect
  - Frequent manual fixes of balance or stock
causas:
  - Assuming that the message arrives only once
  - Treating the compensation as a rare case, with no test
consequencias:
  - Wrong data that only shows up in reconciliation
  - The saga gets stuck halfway, because nobody trusts repeating the step
saida:
  - Give each step an identifier that stays the same on repetition
  - Record the processed identifier in the same transaction as the effect
  - Design the compensation as a command that can be repeated
  - Test the repetition of each step and each compensation
---
# Saga without idempotency

## The idea
You press the elevator button ten times, and it comes **once**. With money it is not always so: a repeated refund notice can pay **twice**.

```mermaid
flowchart TD
  M["Arrives: refund order 101"]:::base --> Q{"Was this refund already made?"}:::foco
  Q -- "nobody checks" --> D["Pays again"]:::ruim
  Q -- "yes" --> I["Answers ok and does nothing"]:::bom
  Q -- "no" --> F["Refunds and records it, together"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A saga is a sequence of steps with an **undo** for each one. Since messages repeat, both must withstand repetition.

## For experienced readers
- The identifier is created by whoever **starts** the saga and does not change on a retry. Generated on each attempt, it is useless.
- Recording and doing must happen together. If the effect is outside your database, send the same identifier to whoever executes it.
- The compensation may arrive **before** the step it undoes. Record that the step is no longer valid.
- Not everything can be undone: a sent email does not come back. Leave those steps for last.
- In the test, repeat each message on purpose and check the balance.

## Next step
How to record what was already handled is in [[inbox_idempotent_consumer|Idempotency]].
