---
id: decisoes_e_repeticoes
tipo: abordagem
source_hash: 561c50755adbfd10c191e2da967c80a183cd3fc7e0835baa6c6235241d2d15af
nome: "Decisions and loops"
descricao: "How a program chooses a path (if, else) and how it repeats work (a loop) without you writing the same line a thousand times."
exemplo: "For each student, if the grade is 7 or more, show \"passed\"; otherwise, show \"retake\". It works for 3 students or 3 thousand."
quando_usar:
  - "When what to do depends on a condition"
  - "When the same thing applies to many items"
quando_evitar:
  - "To repeat by hand what the language already does, such as adding up or filtering a list"
---
# Decisions and loops

## The idea
A **decision** is a fork in the road: only one side is taken. A **loop** is walking around the block: you keep going **until something tells you to stop**.

```mermaid
flowchart TD
  I["Start"]:::base --> Q{"Any student left?"}:::foco
  Q -- "yes" --> N{"Grade 7 or more?"}:::foco
  N -- "yes" --> A["Passed"]:::bom
  N -- "no" --> R["Retake"]:::base
  A --> Q
  R --> Q
  Q -- "no" --> F["End"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Deciding
```text
if grade >= 7
  show "passed"
else if grade >= 5
  show "retake"
else
  show "failed"
```

The order matters: the first one that is true wins, and the others are not even looked at.

## Repeating
- **For each:** once per item in the list. The most common and the safest.
- **Count from 1 to 10:** when you know how many times.
- **While:** repeats until a condition changes. When you do **not** know how many times.

```text
attempts = 0
while wrong password and attempts < 3
  ask for password
  attempts = attempts + 1
```

Always check two things: **what makes it stop**, and **whether each turn gets closer to that**.

## Leaving early
- **Break:** I found what I was looking for, end the loop.
- **Continue:** this item does not matter, go to the next.

## Common mistakes
- **Infinite loop:** the condition never changes. The program freezes.
- **Off by one:** one turn too many, or too few. Remember that many languages count from zero.
- Changing the list while going through it.
- An `if` inside an `if` inside an `if`. Nobody can follow it.

## For experienced readers
- Handle what goes wrong first and leave. The main path stays without indentation.
- Many `else if` on the same value call for a table: value on one side, action on the other.
- A loop inside a loop multiplies. A thousand by a thousand is already a million. A [[tabela_hash|map]] often replaces the inner loop.
- A database query or network call inside a loop is the most common performance defect. Fetch everything at once.
- Prefer filter, transform and sum when the language offers them. They say **what** you want, not **how** to walk.

## Next step
Did the piece turn out useful? Give it a name: [[funcoes|Functions]].

Related: [[operadores_e_expressoes|Operators and expressions]], [[logica_de_programacao|Programming logic]] and [[analise_de_complexidade|Complexity analysis]].
