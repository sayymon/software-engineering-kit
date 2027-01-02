---
id: operadores_e_expressoes
tipo: abordagem
source_hash: 938e01cea66e3b4534c30eb9b2748820152709c0a77dcd1f86d8b29a9db27636
nome: "Operators and expressions"
descricao: "The symbols that calculate, compare and combine values. An expression is any piece that, in the end, becomes a value."
exemplo: "age >= 18 and has_ticket becomes true or false, and that result decides whether the person gets in."
quando_usar:
  - "When writing a calculation, a comparison or a condition"
  - "When the result is strange, such as 0.30000000000000004"
quando_evitar:
  - "To put a whole rule on a single line: split it and name the parts"
---
# Operators and expressions

## The idea
A calculator has keys for math. A language has those and two more families: the ones that **ask** (is it greater? is it equal?) and the ones that **join answers** (this **and** that).

```mermaid
flowchart TD
  A["age is 20"]:::base --> C1{"age >= 18"}:::foco
  B["has a ticket"]:::base --> C2["true"]:::bom
  C1 --> V["true"]:::bom
  V --> E{"Are both true?"}:::foco
  C2 --> E
  E --> R["May enter"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The three families
- **Math:** `+` adds, `-` subtracts, `*` multiplies, `/` divides, `%` gives the remainder of a division.
- **Comparison:** `==` equal, `!=` different, `<`, `>`, `<=`, `>=`. The answer is always true or false.
- **Logic:** **and** requires both things, **or** accepts one of them, **not** inverts.

The remainder is more useful than it looks. `number % 2 == 0` tells whether it is even.

## One equals sign or two?
`=` **stores** a value. `==` **asks** whether they are equal. Swapping them is one of the oldest mistakes in the trade.

## What is calculated first
`2 + 3 * 4` gives 14, because multiplication comes first. In logic, **and** usually comes before **or**. Do not memorize it: **use parentheses**. They are free and help the reader.

## Why 0.1 + 0.2 is not 0.3
The computer stores numbers in base 2. There, 0.1 is like one third in ours: it never ends. It stores the closest it can, and the leftover shows: 0.30000000000000004.

For **money**, store cents as a whole number, or use a decimal type.

## Common mistakes
- `=` in place of `==`.
- `if age > 18 or 21`. The machine reads `(age > 18) or (21)`. Write the whole comparison on both sides.
- Forgetting that, in some languages, `7 / 2` between whole numbers gives 3.
- Dividing without thinking about zero.

## For experienced readers
- **and** and **or** usually stop as soon as the answer is settled. That is why `exists(x) and x.value > 0` is safe, and the order matters.
- Do not compare decimal numbers for equality. Check whether the difference is smaller than a margin.
- Whole numbers have a size. Past the limit, they may wrap around and turn negative, without warning.
- Negating a compound condition swaps the operator: not (A and B) is the same as (not A) or (not B).
- Name the condition: `may_enter`. The `if` line then reads like a sentence.

## Next step
Use true or false to choose a path: [[decisoes_e_repeticoes|Decisions and loops]].

Related: [[variaveis_e_tipos|Variables and types]] and [[logica_de_programacao|Programming logic]].
