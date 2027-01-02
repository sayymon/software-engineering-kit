---
id: logica_de_programacao
tipo: abordagem
source_hash: 5b0c3745f024197f0965e599c3aae52fddbeb77117729c08efd374e6a3dc0ce1
nome: "Programming logic"
descricao: "Turning a problem into small steps, in the right order, that any person or machine can follow without guessing anything."
exemplo: "To find the cheapest product: keep the first price, go through all of them and replace the one kept whenever a lower one appears."
quando_usar:
  - "Before writing any code"
  - "When you know the language and still get stuck in front of the problem"
quando_evitar:
  - "To plan everything down to the last detail: write the steps, test and adjust"
---
# Programming logic

## The idea
Assembling furniture takes three kinds of instruction: **do this and then that**, **if a screw is left over, check**, and **repeat for the four legs**. Every program, from the simplest to the largest, is made of these three.

```mermaid
flowchart TD
  S["Sequence: one step after another"]:::base --> D{"Decision: is the condition true?"}:::foco
  D -- "yes" --> A["Does one thing"]:::base
  D -- "no" --> B["Does another"]:::base
  A --> R{"Repetition: any items left?"}:::foco
  B --> R
  R -- "yes" --> D
  R -- "no" --> F["End"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## How to go from the problem to the steps
1. **Repeat the problem in your own words.** Could not? Information is missing.
2. **Input and output.** What do I receive? What must I deliver?
3. **Solve one case by hand.** With real numbers, on paper.
4. **Notice what you did.** Everything your hand did is a step.
5. **Write the steps in plain English.** This is called pseudocode.
6. **Test with annoying cases:** no items, only one, equal values.

## A complete example
Problem: find the lowest price in a list.

```text
lowest = first price in the list
for each price in the list
  if price < lowest
    lowest = price
show lowest
```

Now follow it with your finger, for the list 30, 12, 25:

| Price | Is it lower? | `lowest` |
|---|---|---|
| 30 | no | 30 |
| 12 | yes | 12 |
| 25 | no | 12 |

This table is called a **trace table**. It is the cheapest way to find a mistake.

What if the list is empty? There is no first price. You have just found a defect before it existed.

## Common mistakes
- Opening the editor before knowing the steps.
- Vague steps: "process the data". Process how?
- Forgetting the empty, the zero and the last.
- Trying to solve everything at once. Solve a smaller version of the problem and grow.

## For experienced readers
- Say what is always true at each turn: "`lowest` is the lowest of those I have seen". That sentence proves the loop and finds edge errors.
- Stuck? Change how the data is represented. With the right structure, half of the decisions vanish.
- Separate what decides from what acts. A rule without access to database or screen is easy to test.
- Only once it is right ask whether it is fast: [[analise_de_complexidade|Complexity analysis]].

## Next step
The steps need to keep information: [[variaveis_e_tipos|Variables and types]].

Related: [[arte_de_codar|The art of coding]], [[decisoes_e_repeticoes|Decisions and loops]] and [[busca_linear|Linear search]].
