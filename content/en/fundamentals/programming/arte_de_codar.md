---
id: arte_de_codar
tipo: abordagem
source_hash: 9225ea6b1bf1d8034eeb6890659ff4c76c4e6c4b208d212472e5b1d5fee4d564
nome: "The art of coding"
descricao: "Programming is understanding a problem, building a step by step without ambiguity and writing it in a language the computer runs. This is the map to begin."
exemplo: "\"Warn whoever has an overdue bill\" becomes: for each bill, if it is past due and unpaid, send a notice."
quando_usar:
  - "If you have never programmed, or learned by copying and want to understand the basics"
  - "When reviewing code written by AI: you must be able to read it to know whether it is right"
quando_evitar:
  - "As a list to memorize: pick a small problem of your own and come back when you get stuck"
---
# The art of coding

## The idea
You are explaining a recipe to someone who has **never cooked and obeys to the letter**. "Salt to taste" will not do. Programming is that: thinking until the recipe leaves no doubt, and only then writing it. **The hard part is thinking, not typing.**

```mermaid
flowchart TD
  P["Problem, in words"]:::base --> A["Algorithm: the step by step"]:::foco
  A --> C["Code: the step by step in a language"]:::base
  C --> M["The computer runs it"]:::base
  M --> Q{"Is the result what you expected?"}:::foco
  Q -- "yes" --> B["Solved"]:::bom
  Q -- "no" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The six pieces of any language
The words change, and the pieces are the same. In study order:

1. [[logica_de_programacao|Logic]]: breaking the problem into steps.
2. [[variaveis_e_tipos|Variables and types]]: keeping information under a name.
3. [[operadores_e_expressoes|Operators]]: calculating and comparing.
4. [[decisoes_e_repeticoes|Decisions and loops]]: choosing a path, or repeating.
5. [[funcoes|Functions]]: naming a piece and using it again.
6. Collections: lists and maps, to keep many items. See [[tabela_hash|Hash table]].

## The pieces together
An example in plain English, which belongs to no language:

```text
function total_overdue(bills)
  total = 0
  for each bill in bills
    if bill.past_due and not bill.paid
      total = total + bill.amount
  return total
```

Try reading it aloud. If it made sense, you have just read code.

## After the pieces
- How text becomes action in the machine: [[do_codigo_a_maquina|From code to machine]].
- Why there are so many languages: [[linguagens_de_programacao|Types of language]].
- What runs on the page: [[linguagens_do_navegador|Browser languages]].
- What runs in a sensor or a motor: [[programacao_embarcada|Embedded programming]].

## Where to start today
1. Pick a ten-minute problem, such as splitting a dinner bill.
2. Write the steps in plain English.
3. Do it on paper, with real numbers.
4. Move it to a language. **Any of them will do for learning to think.**
5. Run it, break it, read the error and fix it.

## Common mistakes
- Changing languages every week. The second is easy once the first is firm.
- Starting with the framework, without the pieces. When something fails, you cannot tell whose fault it is.
- Accepting AI code without being able to explain each line.
- Thinking good programmers do not make mistakes. They do, and they find them fast.

## For experienced readers
- Code is read many more times than it is written. A good name and a short function pay more than cleverness.
- Write the example of input and output first. It shows what you have not understood yet, and it is already the test.
- With AI writing, what remains for you is the part that was always the most expensive: saying what is right and checking it.

## Start with logic
The first piece is [[logica_de_programacao|Programming logic]].

Related: [[depuracao_sistematica|Systematic debugging]], [[teoria_de_testes|Testing theory]] and [[principios_de_design|Software design principles]].
