---
id: modelos_de_execucao
tipo: abordagem
source_hash: 6fe23fea677c35312625ef4ba159962a8bb4670341a4d0e2602f680705e2a17f
nome: "Execution models"
descricao: "The ways a program can handle many tasks: processes, threads, an event loop, light threads and actors."
exemplo: "A chat with ten thousand connections, almost always idle, asks for an event loop or light threads. One heavy thread per connection would run out of memory."
quando_usar:
  - "When choosing the technology of a service that serves many people"
  - "To understand why a server stops answering with processor to spare"
quando_evitar:
  - "As a reason to change languages before measuring where the wait is"
---
# Execution models

## The idea
A restaurant can have one waiter per table, or one waiter who moves among them all. The first is simple and expensive. The second achieves a lot, **as long as nobody holds them in a long conversation**.

```mermaid
flowchart TD
  Q{"What does the task do most?"}:::foco
  Q -- "calculates" --> P["One worker per core"]:::bom
  Q -- "waits" --> E{"How many at once?"}:::foco
  E -- "dozens" --> T["Thread pool"]:::bom
  E -- "thousands" --> L["Event loop or light threads"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The five models
- **Processes:** good for isolation: one falls, the others stay. Watch out: more memory, talks by message.
- **Thread pool:** good for simple code, dozens of tasks. Watch out: shared memory; the pool can run out.
- **Event loop:** good for thousands of waits. Watch out: one long task stops everything.
- **Light threads:** good for thousands of waits, with simple code. Watch out: they do not speed up heavy calculation.
- **Actors:** good for many small, independent states. Watch out: following the path of a message is hard.

A **light thread** is created by the language, not the system. When it waits, it frees the real thread for another.

An **actor** has data of its own and an inbox. The others only send messages.

## How to choose
1. Measure: does the task calculate or wait?
2. Count how many happen at once, at the peak.
3. Prefer the natural model of the language the team already uses.
4. Limit what may stay in the queue.
5. Test with the peak load before deciding.

## Common mistakes
- Creating a new thread per request, without a limit.
- Using light threads for heavy calculation and expecting a miracle.
- Having a thousand free tasks and ten database connections. The queue only moved.
- Mixing models without knowing which piece runs in which.

## For experienced readers
- The average number in progress is the arrival rate times the time each one takes: 200 per second, at 0.5 seconds each, give 100. Use it to size the pool.
- One loop uses one core. To use them all, run several, and shared state becomes a problem again.
- Do not pool light threads for reuse. Limit the scarce resource, not the thread.
- An actor inbox without a limit is a memory leak waiting for the peak.

## Next step
Many waits? Start with [[programacao_assincrona|Asynchronous programming]].

Related: [[processo_e_memoria|Process and memory]], [[teoria_de_filas|Queueing theory]], [[bulkhead|Bulkhead]] and [[concorrencia_e_paralelismo|Concurrency and parallelism]].
