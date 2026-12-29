---
id: saga_sem_idempotencia
tipo: antipadrao
source_hash: da290364db4001569a46f47164b2d4bde73e3d2c6a987d7cd0dd197acbe0a1e3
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
