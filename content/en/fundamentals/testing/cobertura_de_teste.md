---
id: cobertura_de_teste
tipo: abordagem
source_hash: feb92ef7934533345f1a610b802138b9ee2f5e5e521f133de624d8c679ca003d
nome: "Test coverage"
descricao: "The part of the code the tests made run. It shows for certain what nobody tested, but does not say whether the rest was tested well."
exemplo: "The report shows 92%. The missing 8% is precisely the payment refund, and nobody had noticed."
quando_usar:
  - "To find important parts that no test reaches"
  - "When reviewing a change: were the new lines exercised?"
quando_evitar:
  - "As a target for people or teams: the number rises without quality rising"
  - "To prove that the system has no defects"
---
# Test coverage

## The idea
A map shows **which streets the patrol went through**. An unmarked street is certain: nobody looked. A marked street only says someone passed by, **not that they looked carefully**.

```mermaid
flowchart TD
  L["A line of code"]:::base --> Q{"Did any test go through it?"}:::foco
  Q -- "no" --> X["Certain: nobody tested it"]:::ruim
  Q -- "yes" --> C{"Did the test check the result?"}:::foco
  C -- "no" --> F["Counts as covered, and proves nothing"]:::ruim
  C -- "yes" --> B["Covered and tested"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## What is measured
- **Line:** the line ran at least once.
- **Branch:** each "if" was tested with yes **and** with no. It says more than lines.

Example: "if the purchase is over 200, shipping is zero". One test with 250 covers every line. The case of 100 was never tested, and only branch coverage shows it.

## Step by step
1. Run the report and **ignore the number** for now.
2. Look at what is unmarked. Sort by risk: money, permissions, data that may be lost.
3. Write tests for the three parts that scare you most.
4. In code review, look at the coverage **of the lines that changed**.
5. Keep it from falling. It is more useful than demanding a high number at once.

## What is a good number?
There is no right number. A well-known reference calls 60% acceptable, 75% good and 90% exemplary. Below half is a sign of trouble. Near 100%, be suspicious: someone may be writing tests for the number.

## Common mistakes
- A test with no check at all, just to paint the line.
- Demanding 80% from everyone on Monday. The team tests what is easy, not what is risky.
- Excluding the difficult file from the report.
- Comparing teams by percentage.

## For experienced readers
- To know whether the tests **catch** defects, use mutation: change the code on purpose and see whether anyone complains. Start only with the changed lines, because it is expensive.
- Add unit and integration coverage together. Apart, both mislead.
- Legacy code: demand it from new lines and let the rest rise with use.
- A line that is never covered nor used should perhaps be deleted.
- Two signs are worth more than the percentage: few defects escape to production, and nobody is afraid to change the code.

## Next step
Put your tests to the test with [[tec_mutation_testing|Mutation testing]].

Related: [[niveis_de_teste|Test levels]], [[dubles_de_teste|Test doubles]], [[teoria_de_testes|Testing theory]] and [[tec_risk_based_testing|Risk-based testing]].
