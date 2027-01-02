---
id: niveis_de_teste
tipo: abordagem
source_hash: dcd8d8a0a0b1d08fad01161ea4dec57305289cca1fd9b93c945ff3f4df3512bd
nome: "Test levels"
descricao: "How much of the system each test puts to work: one rule, a few parts together or the person's whole journey."
exemplo: "The shipping calculation has twenty unit tests, saving the order has three integration tests, and the complete purchase has one end-to-end test."
quando_usar:
  - "When deciding where to test a new rule"
  - "When the suite became slow, or fails without anyone knowing why"
quando_evitar:
  - "To argue about names: agree in the team on what each level may use and move on"
---
# Test levels

## The idea
Before delivering a car, the factory tests **the part** on the bench, **the assembled engine** and, at last, **the car on the track**. If the part fails on the bench, you know right away which one it is. If the car stops on the track, it may be anything.

```mermaid
flowchart BT
  U["Unit: one rule"]:::bom --> I["Integration: real parts together"]:::base
  I --> E["End to end: the person's journey"]:::foco
  E -. "failed here? create a test down there" .-> U
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

The higher you go, **the more confidence and the more cost**. So, many at the bottom and few at the top.

## Side by side
- **Unit:** runs in milliseconds and points to the line. It does not see whether the parts fit.
- **Integration:** uses the real database or queue. It catches a wrong query, a swapped type and a forgotten setting.
- **Contract:** checks that whoever calls an API and whoever answers still agree, without starting both together.
- **End to end:** acts like the person. It proves that everything is connected, but it is slow and fails for unrelated reasons.

## Where to test each thing
1. Write what may go wrong, in one sentence.
2. Ask: **what is the lowest level where this error shows up?** Test it there.
3. Is it a calculation or a decision? Unit.
4. Is it a query, a write or a message format? Integration.
5. Is it a journey that stops the business when it stops? One end-to-end test for it.
6. Did a test at the top find the error while none at the bottom failed? Write the one at the bottom.

A well-known starting point is 70% unit, 20% integration and 10% end to end. It is a first guess, not a target.

## Common mistakes
- **Ice cream cone:** almost everything end to end. The suite takes an hour, and nobody trusts it.
- **Hourglass:** many unit tests, many end-to-end tests, and nothing in between. The parts work, and the joint does not.
- Testing the twenty discount combinations by clicking on the screen.
- Tests that depend on the order, or on data left by the previous one.

## For experienced readers
- "Unit" and "integration" change meaning from team to team. Define them by what the test **may use**: network, disk, another process, how much time.
- A service that is almost only database and messages needs more integration than unit tests. The shape follows the risk, not the drawing.
- With a 0.1% false failure rate per test and 10 thousand runs a day, that is 10 pointless investigations a day. Stability is worth more than quantity.
- End-to-end tests across several teams block everyone's delivery. Replace them with contracts whenever you can.

## Next step
To test one part alone, you replace the others: [[dubles_de_teste|Test doubles]].

Related: [[teoria_de_testes|Testing theory]], [[tec_piramide_de_testes|Test pyramid]], [[tec_testing_trophy|Testing trophy]] and [[tec_contract_testing|Contract testing]].
