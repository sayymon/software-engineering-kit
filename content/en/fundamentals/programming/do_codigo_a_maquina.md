---
id: do_codigo_a_maquina
tipo: abordagem
source_hash: 868e67d3077c0a11aaf2910ef76d1a36dc5065dae33b584c6c74c228c0385934
nome: "From code to machine"
descricao: "How the text you write becomes instructions the processor runs, and what changes between a compiled and an interpreted language."
exemplo: "You write \"total = price + shipping\". The processor receives: fetch this number, fetch that one, add, store."
quando_usar:
  - "When you want to understand why one program must be \"compiled\" and another does not"
  - "When choosing how to deliver a program: an executable, or the code plus whatever runs it"
quando_evitar:
  - "To decide which language is faster by the label alone: measure your case"
---
# From code to machine

## The idea
The processor only understands **numbers that are orders**. Someone has to translate. You can **translate the whole book beforehand** and deliver it ready (**compile**), or bring an **interpreter** who translates while you speak (**interpret**).

```mermaid
flowchart TD
  C["Your code, as text"]:::base --> Q{"When to translate?"}:::foco
  Q -- "before running" --> K["Compiler creates the executable"]:::base
  Q -- "while running" --> I["Interpreter reads and runs"]:::base
  K --> P["The processor runs the instructions"]:::bom
  I --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## What the processor does all day
Three steps, billions of times per second:

1. **Fetch** the next instruction from memory.
2. **Decode:** is it an addition? A comparison? A jump?
3. **Execute** it and go to the next.

An `if` becomes "compare and, if different, jump to that point". A loop becomes "jump back". That is all, very fast.

## How the text is understood
1. **Split the words:** `total`, `=`, `price`, `+`, `shipping`.
2. **Build the sentence:** it is an addition, and the result goes to `total`. This is where a **syntax error** appears.
3. **Check the meaning:** do these variables exist? Do the types match?
4. **Generate** the instructions, or run them directly.

## The three most common paths
- **Compiled:** C, C++, Rust and Go create an executable. It runs fast and needs nothing else, but it is for that kind of machine. Changed the code? Compile again.
- **Interpreted:** Python and Ruby run from the code. Testing is immediate. Whoever runs it needs the interpreter.
- **In between:** Java and C# compile to an intermediate code, **bytecode**, which a virtual machine runs on any system. While running, it translates the most used parts for the processor. This is called **JIT**.

The line between them is blurry: Python also creates bytecode inside. **Compiling or interpreting is a choice of whoever builds the tool, not of the language itself.**

## Common mistakes
- Thinking that it compiled, so it is right. The compiler checks the form, not your intention.
- "Interpreted is slow", without measuring. Most of the time the slow part is the database or the network.
- Compiling on your machine and being surprised that it does not run on the server, which has another processor.

## For experienced readers
- Compilation has stages: translating each file and then **linking** everything with the libraries. "Symbol not found" is a linking error, not a syntax one.
- JIT needs to warm up. Measure after a few seconds, and take it into account in processes that are born and die with each request.
- The compiler reorders and removes code without changing the result of one thread. Between threads, you must synchronize.
- Memory access often weighs more than the math. Data side by side beats scattered data.

## Next step
Now compare the families: [[linguagens_de_programacao|Types of language]].

Related: [[processo_e_memoria|Process and memory]], [[modelos_de_execucao|Execution models]], [[maquina_virtual_e_conteiner|Virtual machine and container]] and [[arte_de_codar|The art of coding]].
