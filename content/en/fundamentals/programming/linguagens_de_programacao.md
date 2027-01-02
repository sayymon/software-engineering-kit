---
id: linguagens_de_programacao
tipo: abordagem
source_hash: 8ea08a247c604aa3bb76e01a16e300273dec51f9f0344bab67ced374ac599819
nome: "Types of programming language"
descricao: "What changes from one language to another: the writing, how much it hides from the machine, when it checks types and what it is good for."
exemplo: "To open a file, one language asks for a single line. Another asks you to reserve memory, check the error and close it at the end."
quando_usar:
  - "When choosing your first language, or the one for a new project"
  - "When two people argue about which language is better"
quando_evitar:
  - "To change the language of a working system only because another one appeared"
---
# Types of programming language

## The idea
Automatic or manual car? The **automatic** takes care of the gears for you. The **manual** gives more control and demands more attention. Both get there. A **high-level** language is the automatic. A **low-level** one, the manual.

```mermaid
flowchart TD
  A["High level: close to people"]:::bom --> M["Takes care of memory for you"]:::base
  M --> S["Systems: you control memory"]:::base
  S --> B["Assembly: one line per instruction"]:::base
  B --> C["Machine code: only numbers"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

High level does not mean better. It means **farther from the machine**.

## Syntax and meaning
- **Syntax** is the grammar: where braces, colons and indentation go. An error here keeps the program from running.
- **Semantics** is the meaning. "The sofa drank Tuesday" has perfect grammar and says nothing. Code is the same, and the machine does not warn you.

Learning another language is, for the most part, changing the syntax. The [[arte_de_codar|pieces]] you already have.

## The differences that matter
- **Level:** C and Rust let you command memory. Python, JavaScript and Java take care of it.
- **Types:** checked before running (Java, Go, Rust, TypeScript) or during (Python, JavaScript, Ruby).
- **Execution:** [[do_codigo_a_maquina|compiled, interpreted or in between]].
- **Way of organizing:** by steps, by objects that join data and action, or by functions that transform data. Most accept more than one.

## What each family is usually for
- **Web page:** JavaScript and TypeScript.
- **Data and AI:** Python. SQL to ask the database.
- **Business systems and APIs:** Java, C#, Go, Python, JavaScript, PHP.
- **Mobile app:** Kotlin, Swift, Dart.
- **Operating system, game engine, small device:** C, C++, Rust.

## How to choose
1. **Where will it run?** Often this already decides.
2. What does the team know?
3. Is there a mature library for what you need?
4. Can you hire for it and maintain it?
5. Is performance really the limit? Measure first.

**Is it your first?** Choose Python or JavaScript, see a result on the same day and stay with it for a few months.

## Common mistakes
- Choosing by fashion or by the list of the most used.
- Thinking HTML and CSS are programming languages. One describes the content, and the other the looks. They are essential, and they are something else.
- Writing one language with the accent of another. Read good code from people who already use it.

## For experienced readers
- What you adopt is the ecosystem: packages, debugging tools, compile time and release pace.
- Automatic memory collection trades your work for pauses and more consumption. Rust trades it for rules checked at compile time.
- Each extra language in the team is another pipeline, another set of security alerts and another on-call.
- With AI writing, types checked before running gain value: they are a review that never gets tired.

## Next step
See the most visible case: [[linguagens_do_navegador|Browser languages]].

Related: [[variaveis_e_tipos|Variables and types]], [[programacao_embarcada|Embedded programming]] and [[consultas_sql|SQL queries]].
