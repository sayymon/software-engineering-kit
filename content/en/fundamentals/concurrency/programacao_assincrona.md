---
id: programacao_assincrona
tipo: abordagem
source_hash: 2bd7eb76844c12f7eae5d8cd191bf55ad38955a1b1cfee05329aeff82a552376
nome: "Asynchronous programming"
descricao: "Starting something slow, moving on to other work and coming back when the answer arrives."
exemplo: "The page needs three queries of 200 ms. One after the other takes 600 ms. Asked together, it takes close to 200 ms."
quando_usar:
  - "When the program spends most of its time waiting for network, disk or database"
  - "When the screen freezes during a task"
quando_evitar:
  - "To speed up a heavy calculation: it still occupies the processor"
  - "In a simple script, where waiting bothers nobody"
---
# Asynchronous programming

## The idea
You order a coffee, get a number and go look for a table. When they call, you pick it up. Standing at the counter would be the **synchronous** way. The number is what many languages call a **promise**.

```mermaid
flowchart TD
  P["Ask the network for data"]:::base --> Q{"While the answer does not come"}:::foco
  Q -- "synchronous" --> E["Stands still, and the screen freezes"]:::ruim
  Q -- "asynchronous" --> O["Handles something else"]:::bom
  O --> R["The answer arrives: resumes where it stopped"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Nobody worked faster. They just stopped **wasting the wait**.

## The words
- **Await:** "pause this function until the answer, and let the others move".
- **Event loop:** the one that sees which answers arrived and calls the next in line.
- **Blocking:** keeping the loop busy with something slow. Everything stops.

## How to use it well
1. Find which waits depend on each other. Only those stay in sequence.
2. Start the independent ones together and wait for all.
3. Set a limit. A thousand requests at once bring down whoever answers.
4. Put a deadline on each wait.
5. Handle the error of each one. Decide whether one failure cancels the others.

## Common mistakes
- Waiting one by one, inside a loop, when they could go together.
- Forgetting to wait. The function ends, and the error vanishes without notice.
- Doing a heavy calculation, or reading a huge file, in the loop. One second there delays everyone by one second.
- Thinking a single loop has no [[condicao_de_corrida|race conditions]]. Between a wait and the return, another task may have changed the data.

## For experienced readers
- Measure the loop delay. It shows blocking before the average response time does.
- Input of unlimited size is a risk: a bad regular expression or a giant text stops every client.
- Heavy work goes to another process or thread, with a limited queue.
- Cancelling has to reach the end: if the person closed the page, stop the database query too.
- The style spreads: an asynchronous function asks its caller to be one too. Keep the core of the rules synchronous.

## Next step
Want to compare with the other ways? See [[modelos_de_execucao|Execution models]].

Related: [[concorrencia_e_paralelismo|Concurrency and parallelism]], [[timeout|Timeout]], [[backpressure|Backpressure]] and [[tratamento_de_erros|Error handling]].
