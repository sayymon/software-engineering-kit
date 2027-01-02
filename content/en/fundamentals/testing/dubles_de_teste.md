---
id: dubles_de_teste
tipo: abordagem
source_hash: d2621f36d9530db680b5cb31f4d3c75f8d80c8c665e1c424a17a3f6d99a0cd2d
nome: "Test doubles"
descricao: "Pieces that take the place of the real ones during a test, so that no real card is charged and nothing depends on the internet."
exemplo: "To test \"card declined\", nobody needs a card without credit: the payment double answers \"declined\"."
quando_usar:
  - "When the real part is slow, paid, unstable or dangerous to use in a test"
  - "To provoke rare situations, such as a service being down"
quando_evitar:
  - "When the real part is fast and predictable: use the real one"
  - "To replace the very rule you want to test"
---
# Test doubles

## The idea
In a film's dangerous scene, in comes the **stunt double**: similar enough for the camera, and no risk to the actor. In a test, it takes the place of the payment, the email or the clock. But **if everyone on set is a double, there is no film**.

```mermaid
flowchart TD
  T["Test"]:::base --> R["The rule you want to prove: always the real one"]:::foco
  R --> Q{"Is the part it uses fast and predictable?"}:::foco
  Q -- "yes" --> V["Use the real one"]:::bom
  Q -- "no" --> D["Use a double"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The types, from simplest to most demanding
- **Dummy:** only fills the place. Nobody uses it.
- **Stub:** returns a ready answer. "Say the card was declined."
- **Fake:** really works, in a simple way. A database that lives in memory.
- **Spy:** answers and writes down what was asked of it.
- **Mock:** already knows which calls it should receive, and complains if they differ.

Day to day, many people call all of them "mocks". Knowing the difference helps you choose.

## Step by step
1. Try with the real part first.
2. Not possible? Look for a ready-made **fake**, preferably built by whoever maintains the part.
3. None available? Use a **stub** with only the answer the test needs.
4. Check the **result**: the order became "not paid". Avoid checking only that a function was called.
5. Check the call only when it **is** the result: "the email was sent once".
6. Keep at least one test with the real part, to know whether the double still resembles it.

## Common mistakes
- A double that answers something the real service never would. The test passes, and production breaks.
- Repeating every step of the code in the test. Any tidying breaks everything.
- A double that returns another double, which returns another. It is a sign of parts glued too tightly.
- Waiting for the real clock. Replace the clock.

## For experienced readers
- Do not double a third-party library directly. Create a thin layer of your own, and replace that layer.
- Run the same list of tests against the fake and against the real part. That is what keeps them alike.
- Check a query by what it returns. Check a command by the state it left. Mocks remain for what can only be seen from outside.
- Difficulty in replacing a part is a warning about the design: it should come in from outside, not be created inside.

## Next step
The tests exist. Do they reach what matters? See [[cobertura_de_teste|Test coverage]].

Related: [[niveis_de_teste|Test levels]], [[acoplamento_e_coesao|Coupling and cohesion]], [[teoria_de_testes|Testing theory]] and [[tec_contract_testing|Contract testing]].
