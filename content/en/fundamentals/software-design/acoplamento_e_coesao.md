---
id: acoplamento_e_coesao
tipo: abordagem
source_hash: 32b557880dd4cf14d324b2c10b1c7651f8123d4672340bd659efdb54092b0625
nome: "Coupling and cohesion"
descricao: "Two questions that tell whether code is well divided: does changing one part force a change in another? Does what sits together change together?"
exemplo: "The shipping rule lives in the screen, the server and the report. Changing the minimum takes three edits, and forgetting one leaves the report wrong."
quando_usar:
  - "When deciding where new code should live"
  - "When a small change touches many files"
quando_evitar:
  - "As a goal of zero coupling: parts that never talk do not form a system"
---
# Coupling and cohesion

## The idea
In a good kitchen, the spices sit near the stove and the glasses near the table. Each thing lives **next to what it is used with**. That is cohesion. Coupling is a string between two cupboards: pull one and the other comes along.

```mermaid
flowchart TD
  P["Request: change the shipping minimum"]:::foco --> A{"Where does the rule live?"}:::foco
  A -- "in three places" --> R["Three edits, and one is forgotten"]:::ruim
  A -- "in one place" --> B["One edit, one test"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

The aim is **high cohesion and low coupling**: what changes together lives together, and the rest talks little.

## How to recognize it
- **High coupling:** to change A, you have to open B.
- **Low cohesion:** the file is called "utilities" and holds dates, taxes and email sending.
- **The hidden case:** the same rule copied in two places. Nothing in the code links the copies, but changing one forces a change in the other.

## Forms of coupling, from lightest to heaviest
1. Calling a function and passing only the data it needs.
2. Passing a whole object to use one field.
3. Passing a flag that changes what the other part does inside.
4. Reading or changing the other part's internal data directly.

## How to improve
1. Take the latest changes and see which files always change together.
2. Bring what changes for the same reason into the same place.
3. Separate what changes for different reasons.
4. Make the dependency point one way. A cycle between two parts sends the change back to where it started.

## Common mistakes
- Trying to remove all coupling. Parts that work together have to talk.
- Merging two pieces only because they look alike. If they change for different reasons, the merge becomes a new string.
- Creating a layer that only forwards the call. The string is still there, only longer.

## For experienced readers
- Start with the large modules. Uncontrolled coupling at the top costs more than inside a class.
- Version history shows the real coupling: files that enter the same change together, even with no import between them.
- Between services, also look for coupling in time (both must be up) and in data (both read the same table).
- An interface in the middle only helps if it changes less than what it hides.

## Next step
Want to know where to cut? See [[modularidade|Modularity]].

Related: [[principios_de_design|Design principles]], [[banco_compartilhado_como_integracao|Shared database as integration]] and [[monolito_distribuido|Distributed monolith]].
