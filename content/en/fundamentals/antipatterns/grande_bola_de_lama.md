---
id: grande_bola_de_lama
tipo: antipadrao
source_hash: 40fbaa633335aeb6cf037e9c0d8d544f3f31be7b42e11a7b21c5d3ab2a919f02
nome: Big ball of mud
descricao: System with no recognizable structure, grown by patches, in which everything depends on everything.
exemplo: Fixing the discount changes the invoice, and nobody can explain the path between the two.
sintomas:
  - A fix in one place breaks another with no apparent relation
  - Only one or two people dare to touch it
  - Estimates for a simple change vary too much
  - Global or duplicated information everywhere
causas:
  - Throwaway code that went to production
  - Piecemeal growth, without stopping to tidy up
  - Deadline that always wins over structure
consequencias:
  - Each change costs more than the previous one
  - Defects come back
  - New people take long to get up to speed
saida:
  - Cover with tests the behavior of the part that changes most
  - Split one module at a time, starting there
  - Close the module boundary with a contract and a rule the build checks
  - Replace it in parts, without stopping the system for a full rewrite
---
# Big ball of mud

## The idea
A drawer where everything was thrown for years. To pull out **one** cable, they all come together.

```mermaid
flowchart TD
  D["Change the discount"]:::base --> N["The invoice breaks"]:::ruim
  D --> R["The report breaks"]:::ruim
  D --> L["Does login break?"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Nobody planned it this way. It was one patch at a time, each with a good reason. The way out is also **one part at a time**.

## For experienced readers
- Do not rewrite everything. The old system holds rules nobody remembers, and the business does not wait.
- Choose where to start by crossing what **changes most** with what **hurts most**. Mud nobody touches can stay.
- Tests that record the current behavior, even the odd parts, come before any cleanup.
- An import rule in the build holds the new boundary. A verbal agreement does not.
- The authors of the term point out that the style is common because it works for a while. Understanding the forces helps more than blaming someone.

## Next step
Going to replace it in parts? See [[strangler_fig|Strangler Fig]].
