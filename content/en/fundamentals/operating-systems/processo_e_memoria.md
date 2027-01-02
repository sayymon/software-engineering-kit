---
id: processo_e_memoria
tipo: abordagem
source_hash: 67f5e5760fe540301c0a6a2d7817b8201a27168605da34c3ea7f5f0445e9c791
nome: "Process and memory"
descricao: "What happens when a program runs: the system gives it its own memory and shares the processor among everyone."
exemplo: "Two open tabs are two processes. One freezes and is closed, and the other goes on as if nothing had happened."
quando_usar:
  - "When investigating a program that is slow, frozen or keeps eating memory"
  - "Before studying concurrency, containers or performance"
quando_evitar:
  - "As a reason to tune memory by hand before measuring"
---
# Process and memory

## The idea
A program on disk is a recipe in a book. A **process** is the recipe being made: it has a counter, open ingredients and a point where you stopped. Two people can make the same recipe, each at their own counter.

```mermaid
flowchart TD
  P["Program: a file sitting still"]:::base --> A["Process 1"]:::bom
  P --> B["Process 2"]:::bom
  A --> MA["Its own memory"]:::bom
  B --> MB["Its own memory"]:::bom
  A -. "cannot see" .-> MB
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

The operating system hands out the counters and decides **who uses the stove now**.

## What is in the memory of a process
- **Code:** the instructions of the program.
- **Stack:** what each running function is using. It goes away when the function ends. A function that calls itself forever overflows the stack.
- **Heap:** what must live longer than one function, such as a growing list. Someone has to free it: you or the language.

## The three states
1. **Running:** it is using the processor.
2. **Ready:** it wants to run and waits its turn.
3. **Blocked:** it waits for something outside, such as disk or network. It spends no processor.

The system switches between them so fast that everything seems to happen together.

## Process or thread?
A **thread** is one more person at the same counter. Starting is cheaper and talking is easy, but one can touch what the other is using. Separate processes do not disturb each other, so they have to send messages to talk.

## How to read the signs
| What you see | First suspect |
|---|---|
| Slow with high processor use | It is calculating too much |
| Slow with low processor use | It is waiting for disk, network or a lock |
| Memory that only goes up | Something is kept and never released |
| Gone without a message | The system ended it for lack of memory |

## Common mistakes
- Keeping everything in memory "to be fast", with no limit or eviction.
- Trusting data in the memory of a process after it restarts.
- Buying more processor for a program that only waits for the network.

## For experienced readers
- The address a program sees is virtual. The system translates it, and that is what keeps one process from reading another.
- Reserved memory is not memory in use. Look at the pages actually in physical memory before concluding there is a leak.
- Every switch between processes costs. The larger price is usually the cold cache, not the switch itself.
- On shutdown, handle the stop signal: stop accepting, finish what is in progress and exit.

## Next step
See how to isolate a whole program in [[maquina_virtual_e_conteiner|Virtual machine and container]].

Related: [[modelos_de_execucao|Execution models]], [[concorrencia_e_paralelismo|Concurrency and parallelism]] and [[tec_profiling_e_flame_graph|Profiling]].
