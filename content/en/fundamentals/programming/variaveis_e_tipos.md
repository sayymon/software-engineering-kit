---
id: variaveis_e_tipos
tipo: abordagem
source_hash: 28ce5dedf387788e42bd869f304656104e9105e7d9cb3340b9a7d9f94c6ff5cb
nome: "Variables and types"
descricao: "A variable is a name for a value the program keeps. The type says what that value is and what can be done with it."
exemplo: "\"2\" + \"2\" gives \"22\", and 2 + 2 gives 4. The symbol is the same, and the type changes everything."
quando_usar:
  - "Whenever the program needs to remember something"
  - "When a calculation comes out wrong or a type error appears"
quando_evitar:
  - "To store what can be calculated on the spot: two places with the same data end up disagreeing"
---
# Variables and types

## The idea
A box with a **label**. The label is the **name**, what is inside is the **value**, and the shape of the box is the **type**: juice does not fit in an egg carton.

```mermaid
flowchart TD
  N["Name: age"]:::base --> V["Value: 30"]:::foco
  V --> T{"Type: number"}:::foco
  T -- "add 1" --> B["31"]:::bom
  T -- "make uppercase" --> X["Makes no sense"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## The types found in almost every language
- **Whole number:** 30. For counting.
- **Decimal number:** 19.90. For measuring.
- **Text:** "Ana". Always in quotes.
- **True or false:** paid, or not paid. It is called a **boolean**.
- **Empty:** has no value yet. Often called **null**.
- **List:** several values in order.
- **Record:** several named values, like a customer card.

## The equals sign is misleading
```text
age = 30
age = age + 1
```

In mathematics, the second line would be absurd. Here, `=` means **"store"**: take the value of age, add 1 and store it back. Now age is 31.

## Variable and constant
A variable may change. A **constant** does not change after it is created. Start with the constant and switch only when needed: fewer things changing means fewer things to follow.

## Who checks the type, and when
- **Static typing:** before running. The error shows up while you write.
- **Dynamic typing:** while running. Writing is faster, and the error shows up when that line runs.

## Common mistakes
- Names such as `x`, `data2` and `temp`. Write `days_overdue`.
- Adding a number that came from a form without converting it. It arrived as text.
- Using something empty as if it had a value.
- Storing phone numbers or postal codes as numbers. The zeros on the left vanish. If you do no math with it, it is text.

## For experienced readers
- Assigning a list may copy only the **reference**. Two variables now point to the same list, and changing one changes the "other".
- "Static" and "strong" are different things. One says **when** it checks, and the other **how much** it converts without telling you.
- Give its own type to whatever has rules: money, email, identifier. Swapping one for another becomes an error, not a surprise.
- Represent absence explicitly, instead of using zero or empty text as a secret code.

## Next step
With the values stored, do something with them: [[operadores_e_expressoes|Operators and expressions]].

Related: [[logica_de_programacao|Programming logic]], [[processo_e_memoria|Process and memory]] and [[linguagens_de_programacao|Types of language]].
