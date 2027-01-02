---
id: modularidade
tipo: abordagem
source_hash: 290b28131c756fc3d5f10baf3c03bd26d56f699f0ba6413d9d64aca9d5111674
nome: "Modularity"
descricao: "Splitting the system into parts that each hide one decision, so that decision can change without touching the rest."
exemplo: "Only the payment module knows who the provider is. Changing providers changes that module, and the rest of the store does not notice."
quando_usar:
  - "When starting a system or a large part of it"
  - "When two people cannot work without bumping into each other"
quando_evitar:
  - "In a short script, read in full in a minute"
---
# Modularity

## The idea
The wall socket does not tell you whether the power comes from a plant or a solar panel. You only know the holes. A good module is like that: it **shows little and hides a decision that may change**.

```mermaid
flowchart TD
  L["Cart"]:::base --> I["Charge this amount"]:::bom
  A["Subscription"]:::base --> I
  I --> S["Hidden: which provider, retries, error format"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

To split, do not ask "what are steps 1, 2 and 3?". Ask **"what may change?"** and give each answer a module.

## Step by step
1. List the decisions that are hard or may change: provider, file format, pricing rule, way of storing.
2. Create one part for each. Only that part knows the decision.
3. Write what others may ask of that part, without saying how it does it.
4. Test the split: imagine the decision changing. If another part must change too, something leaked.

## Why not split by the order of the steps
"Read, calculate, write" looks natural. But all three parts must know the data format, and changing the format touches all three. The order in which things happen is rarely a good boundary.

## Signs that the boundary works
- You can explain the part in one sentence, without "and also".
- You can test it without starting the whole system.
- Whoever uses it never had to open its code.

## Common mistakes
- Creating many tiny parts. Each one charges the price of being learned.
- Letting the decision escape through the interface, such as an error that carries the name of the database.
- Thinking a module must be a separate service. A folder with one clear entrance is already a module.

## For experienced readers
- Compare the size of the interface with what it hides. A large interface with little inside is cost without return.
- Clean modules and layered dependencies are different qualities. You can have one without the other, so check both.
- Make the boundary verifiable: an automatic rule that rejects a forbidden import is worth more than a drawing.
- Split into services only after the boundary has proven itself inside one program. Changing your mind there is cheap.

## Next step
Want to see this in a whole system? Go to [[monolito_modular|Modular monolith]].

Related: [[acoplamento_e_coesao|Coupling and cohesion]], [[bounded_context|Bounded context]] and [[arquitetura_hexagonal|Hexagonal architecture]].
