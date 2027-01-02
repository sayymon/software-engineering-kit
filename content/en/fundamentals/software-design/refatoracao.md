---
id: refatoracao
tipo: abordagem
source_hash: b037de6c07f3d573eb093586295f97b9fdc3e4aa6d3e64e84f579881c889b4b2
nome: "Refactoring"
descricao: "Changing the shape of the code inside, in small steps, without changing what it does for whoever uses it."
exemplo: "Before creating the shipping coupon, the person moves the discount calculation into a function. The tests stay the same. Only then does the coupon go in."
quando_usar:
  - "When the next change would be easier if the code had another shape"
  - "When you needed time to understand a piece of code"
quando_evitar:
  - "Without tests that show whether something broke; write the tests first"
  - "In code that nobody needs to change"
---
# Refactoring

## The idea
Refactoring is tidying the kitchen before cooking. Dinner is the same, but now you can find the pan. If the dish changed, it was not refactoring.

```mermaid
flowchart TD
  V["Tests passing"]:::bom --> P["One small step"]:::foco
  P --> Q{"Still passing?"}:::foco
  Q -- "yes" --> S["Save and go to the next"]:::bom
  S --> P
  Q -- "no" --> D["Undo the step"]:::ruim
  D --> V
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

The secret is to wear **one hat at a time**: either you change the shape or you change what the code does. Never both together.

## Where to start
1. Pick the piece your next task will touch.
2. Make sure it has tests. If not, write a few about what it does today.
3. Take one step: rename, extract a function, move it near whoever uses it.
4. Run the tests and save.
5. Stop when the task becomes easy.

## Signs that it is worth it
They are clues, not proof. Look deeper before touching anything.
- The function does not fit on the screen.
- The same piece appears in three places.
- A comment explains what a better name would say alone.
- A small change asks for edits in many files.

## Common mistakes
- Mixing refactoring and a feature in the same review. Nobody can check it.
- Starting with a big overhaul. It stays out for weeks and collides with everyone's work.
- Refactoring with a failing test. You will not know what broke.
- Tidying, out of taste, code that works and that nobody touches.

## For experienced readers
- Small improvements on each visit add up where it matters most: in the parts that change a lot.
- Keep planned refactorings few. When they become a phase, it is almost always a sign that daily care stopped.
- To replace something large, keep the new and the old side by side and migrate one use at a time, always shipping.
- Changing a public contract is not refactoring, because someone outside notices. Treat it as a contract change.
- With an AI agent, first ask for tests of the current behavior and then for one step at a time.

## Next step
No tests yet? Start with [[escrever_testes|How to write tests]].

Related: [[conceito_de_divida_tecnica|Technical debt]], [[strangler_fig|Strangler Fig]] and [[acoplamento_e_coesao|Coupling and cohesion]].
