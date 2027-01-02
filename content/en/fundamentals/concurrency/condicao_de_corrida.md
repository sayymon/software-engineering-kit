---
id: condicao_de_corrida
tipo: abordagem
source_hash: d0806a30a1a3145607ff83513d1670b31dd863eed19b8d3fc932076c5a8ee0fa
nome: "Race condition"
descricao: "A defect in which the result depends on who arrives first, because two tasks touch the same thing without agreeing."
exemplo: "One ticket is left. Two requests read \"1\" at the same time, both sell, and two people hold the same seat."
quando_usar:
  - "When a defect shows up sometimes and vanishes when you try to repeat it"
  - "When writing code that reads a value, decides and then writes"
quando_evitar:
  - "As an explanation for every rare defect, before looking at the logs"
---
# Race condition

## The idea
Two people share an account with 100. Both check the balance, see 100 and withdraw 80. Neither was wrong alone. The problem lies **in the gap between looking and acting**.

```mermaid
flowchart TD
  A["Ana reads: 1 left"]:::base --> A2["Ana sells"]:::base
  B["Caio reads: 1 left"]:::base --> B2["Caio sells"]:::base
  A2 --> X["Two tickets sold, one existed"]:::ruim
  B2 --> X
  X --> S["Fix: check and sell in a single step"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Where it hides
- **Read, decide, write:** stock, balance, seats, single-use coupons.
- **Create if missing:** two accounts with the same email.
- **Add 1:** it looks like one step but it is three: read, add, write.
- **Double click:** the same person sends the same request twice.

## How to fix it, from simplest to heaviest
1. **Do not share.** Each piece of data has a single owner, or never changes.
2. **A single step.** Ask the database to "subtract 1 **if** there is still some" and see whether a row changed.
3. **Let the database refuse.** A unique rule stops the second account.
4. **Check the version when writing.** If someone changed it first, read again and redo.
5. **Lock.** Only one enters at a time. It works, but it creates a queue and may cause a [[deadlock|deadlock]].

## Common mistakes
- Adding a one-second wait to "solve" it. It only makes the defect rarer.
- Using a lock inside the program when there are two servers. Each has its own.
- Checking on the screen and not checking again when writing.
- Accepting "could not reproduce" as the end of the investigation.

## How to test
Fire the same request many times at once and check the total at the end: sold plus remaining must equal what there was at the start.

## For experienced readers
- It is also a security flaw: between checking permission and using the resource, someone may swap the resource.
- The language detector only reports a race that **happened** during the run. Run it under a load close to the real one.
- A memory access detector cannot see a business rule race in the database. That one needs the total test.
- The transaction isolation level decides what the database prevents for you. The default often allows a wrong "read, decide, write".

## Next step
Chose to use locks? First read [[deadlock|Deadlock]].

Related: [[concorrencia_e_paralelismo|Concurrency and parallelism]], [[modelagem_indices_e_transacoes|Transactions]] and [[inbox_idempotent_consumer|Idempotent consumer]].
