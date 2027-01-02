---
id: deadlock
tipo: abordagem
source_hash: ea02286fd8b192a99e22a0797002cc4dc7a7b2104b0d5ffbb1f1b7505b11b4f6
nome: "Deadlock"
descricao: "Two tasks stop forever because each holds what the other is waiting for."
exemplo: "One transfer locks account A and asks for B. Another, at the same moment, locks B and asks for A. Both stand still."
quando_usar:
  - "When the system freezes with no error and no processor use"
  - "When writing code that needs two locks at once"
quando_evitar:
  - "When the wait ends by itself after a while: that is a queue, not a deadlock"
---
# Deadlock

## The idea
In a narrow corridor, two people meet. Each waits for the other to step back. Nobody is wrong, and **nobody moves**.

```mermaid
flowchart TD
  T1["Transfer 1 holds account A"]:::foco -- "waits for" --> B["Account B"]:::ruim
  B -- "is held by" --> T2["Transfer 2 holds account B"]:::foco
  T2 -- "waits for" --> A["Account A"]:::ruim
  A -- "is held by" --> T1
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

The simplest way out: **everyone takes them in the same order**. If both started with account A, the second would only wait its turn.

## The four conditions
A deadlock only exists if all four are true. Break one and it cannot happen.

| Condition | How to break it |
|---|---|
| Only one uses it at a time | Avoid the lock: data that never changes, single-step operations |
| Holds one and waits for another | Take everything at once, or nothing |
| Nobody can take it by force | Wait with a deadline; when it expires, release all and restart |
| The wait forms a circle | Always take them in the same order |

## What to do
1. Define an order, such as the lowest account number first, and write it in the code.
2. Hold the lock for the shortest time possible. Never during a network call.
3. Put a deadline on every wait.
4. If the database reports a deadlock, redo the whole transaction, with a limit of attempts.

## How to find it
- In the database: it notices the circle, cancels one of the transactions and records which they were.
- In the program: ask for a list of what each thread is waiting for. The circle shows up there.

## Common mistakes
- Increasing the waiting time. The circle is still there, and the complaint only takes longer.
- Redoing only the last command after the error. The whole transaction was undone.
- Calling someone else's code while holding the lock. It may ask for another lock.

## For experienced readers
- In the database, it is born without any explicit lock: two updates of the same rows in different orders are enough. Sort the rows before a batch update.
- Do not count on which transaction will be cancelled. All of them must know how to retry.
- Try, release and try again can become a **livelock**: both step back together forever. Add a random wait.
- Connection pools lock up too: if each task holds one and asks for a second, a full pool never moves.

## Next step
Can you avoid the lock? See the options in [[condicao_de_corrida|Race condition]].

Related: [[concorrencia_e_paralelismo|Concurrency and parallelism]], [[modelagem_indices_e_transacoes|Transactions]], [[timeout|Timeout]] and [[retry_backoff_exponencial|Retry with backoff]].
