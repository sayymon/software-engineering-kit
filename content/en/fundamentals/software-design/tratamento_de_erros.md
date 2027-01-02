---
id: tratamento_de_erros
tipo: abordagem
source_hash: 8f9eea414217c8ae97659876f866a7beb4724bdeb8b3a364190df01b6884cca8
nome: "Error handling"
descricao: "Deciding, for each thing that can go wrong, who solves it, what the person sees and what gets recorded."
exemplo: "The card was declined: the screen says to try another. The database went down: the screen shows a fixed message with a code, and the detail goes to the log."
quando_usar:
  - "When writing any code that reads input, files, a database or the network"
  - "When the system fails silently or shows technical detail to users"
quando_evitar:
  - "As an excuse to check everything everywhere: that only spreads code that is hard to test"
---
# Error handling

## The idea
A fire alarm that rings quietly is worse than none. A good error **shows up early, in the right place and to the right person**.

```mermaid
flowchart TD
  E["Something went wrong"]:::foco --> Q{"Was it expected?"}:::foco
  Q -- "yes: card declined" --> U["Say how to fix it"]:::bom
  Q -- "no: the database is down" --> C["One central place handles it"]:::base
  C --> M["For the user: a fixed message and a code"]:::bom
  C --> L["For the team: the detail, in the log"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Three kinds of error
- **From the user:** an empty field, an impossible date. Explain what to fix, and show every problem at once.
- **From the outside world:** network, disk, another service. Sometimes it is worth retrying, with a limit. Then say so.
- **From the code itself:** a defect. Stop, record and fix. Carrying on spreads the damage.

## Rules that work
1. Check input at the edge of the system. Inside, trust what was already checked.
2. Fail early. A missing setting must prevent the start, not become a made-up value.
3. Catch only what you know how to solve. The rest goes up to one central place.
4. When failing halfway, undo what was left incomplete.
5. If the permission check fails with an error, deny access.

## What to never show
Stack traces, database queries, file paths and software versions help attackers. Show a message you wrote and a reference code. The log needs care too: no passwords or sensitive data in it.

## Common mistakes
- Catching the error and doing nothing. The problem reappears far away, with no clue.
- Logging the same error in every layer. One problem becomes ten lines.
- Saying "Something went wrong" when the person could fix it alone.
- Retrying without a limit. That finishes off a service that was already struggling.

## For experienced readers
- The best error is the one that stops existing. Deleting something already gone can be a success.
- Group errors by **how they will be handled**, not by where they were born. Fewer cases, each one better exercised.
- Error code almost never runs. Force the failures in tests, or the first time will be in production.
- The central handler does not see everything: background tasks, other threads and responses already started escape it.

## Next step
Network failure? See [[timeout|Timeout]] and [[retry_backoff_exponencial|Retry with backoff]].

Related: [[tec_degradacao_controlada|Graceful degradation]], [[design_de_api|API design]] and [[depuracao_sistematica|Systematic debugging]].
