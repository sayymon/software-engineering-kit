---
id: conceito_de_divida_tecnica
tipo: abordagem
source_hash: 817d5eb00bdfb05f39bf1993cdf732c99ccb876b45af0aa42aa0ab4649fb8596
nome: "What technical debt is"
descricao: "The extra effort each change costs because the code, today, does not have the shape it should have."
exemplo: "A new field in the sign-up form would take 3 days and takes 5, because the rule is scattered. The 2 extra days are the interest."
quando_usar:
  - "To explain to people who do not code why a simple change takes long"
  - "To decide what to fix first"
quando_evitar:
  - "As a name for any code someone dislikes"
  - "To ask for months of rework without saying what gets faster"
---
# What technical debt is

## The idea
Taking a shortcut to ship today is like buying on credit. You receive now and pay later. Owing is not the problem: the problem is **paying interest every month without noticing**.

```mermaid
flowchart TD
  A["Shortcut to ship today"]:::foco --> J["Interest: every change here gets slower"]:::ruim
  J --> Q{"Does this part change a lot?"}:::foco
  Q -- "it does" --> P["Pay little by little, on each visit"]:::bom
  Q -- "almost never" --> D["Write it down and leave it alone"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## The math
A change would take 3 days and takes 5. Cleaning up costs 4 days.

| Similar changes ahead | Without cleaning | Cleaning first |
|---|---|---|
| 1 | 5 days | 7 days |
| 2 | 10 days | 10 days |
| 3 | 15 days | 13 days |

In real life these numbers are guesses. The math is for the conversation, not for proof.

## Where it comes from
- **On purpose and with care:** the team knows about the shortcut, writes it down and has a plan.
- **On purpose and without care:** "we have no time to do it right". It usually gets expensive soon.
- **By accident and without care:** nobody knew a better way.
- **By accident, even with care:** only after a while did the team see how it should have been. It happens to every good team.

## What to do
1. Write the debt down: where it is, what it delays and when it is worth paying.
2. Match it with what changes a lot. That is where interest is charged.
3. Pay a piece along with the next task that goes through there.
4. Leave alone the ugly part that nobody touches.

## Common mistakes
- Using the name for everything. A defect is a defect, and a missing feature is a request.
- Keeping a list of hundreds of items that nobody reads.
- Promising "we will pay later" with no date or owner.
- Proposing to rewrite everything. The new system is also born with debt.

## For experienced readers
- Talk about interest, not ugliness: "every price change takes two extra days" convinces; "the code is bad" does not.
- Match how often code changes with how hard it is to touch. The top of that list is short and is almost all that matters.
- Interest is charged per change, not over time. Here the comparison with money breaks down.
- Risk is another bill. An unsupported dependency or a security flaw can be expensive even in code nobody changes.

## Next step
Already have a debt to pay? Follow the [[divida_tecnica|Technical debt]] flow.

Related: [[refatoracao|Refactoring]], [[grande_bola_de_lama|Big ball of mud]] and [[principios_de_design|Design principles]].
