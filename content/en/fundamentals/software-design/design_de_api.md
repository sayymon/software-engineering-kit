---
id: design_de_api
tipo: abordagem
source_hash: 9f024a70cd246fc13ef7b748267dcdea1304cdfb9312e8118444838e70bb759c
nome: "API design"
descricao: "Designing what one program may ask of another, so that it is easy to use correctly and can grow without breaking current users."
exemplo: "The API gains a \"coupon\" field in the response: nobody breaks. If the \"total\" field became \"total_amount\", everyone who reads \"total\" would break."
quando_usar:
  - "Before writing the code of an API, even an internal one"
  - "When changing an API someone already uses"
quando_evitar:
  - "For a function used only inside the same module, which you can change freely"
---
# API design

## The idea
An API is the restaurant menu. Whoever orders does not enter the kitchen. You can replace the stove whenever you like, but **changing the menu affects everyone who already knows how to order**.

```mermaid
flowchart TD
  M["I want to change the API"]:::foco --> Q{"Do current users keep working without touching anything?"}:::foco
  Q -- "yes: a new, optional field" --> A["It can go in"]:::bom
  Q -- "no: remove, rename, require" --> V["New version, notice and deadline"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Design before coding
1. Write what the user wants to do, in that person's words: "see my orders".
2. Name the things, in the plural: `/orders`, `/orders/42`. The method already states the action.
3. Write one example request, one response and two errors.
4. Show it to someone who will use it. Changing now takes a minute.
5. Only then write the code.

## What to decide at the start
- **Pages:** a list that grows is born split into pages. Splitting later breaks whoever expected everything.
- **Errors:** a single format, with a fixed type for the program and a text for the person.
- **Repetition:** what happens if the same request arrives twice?
- **Slow work:** if it takes long, answer "received" and give an address to follow it.
- **Access:** who may see order 42? Check on every request, not only at the entrance.

## What breaks users
- Removing or renaming a field.
- Changing the type or the format of a value.
- Requiring a field that used to be optional.
- Changing the meaning without changing the name. This is the worst, because nothing warns anyone.

## Common mistakes
- Copying the database tables. Users get tied to your internal design.
- Asking for ten calls to build one screen.
- Returning the internal error, with server details.
- Creating version 2 too early. You now maintain two.

## For experienced readers
- People depend even on what you did not promise, such as the order of a list. Document what is not guaranteed.
- A new value in a closed list, such as a status, can also break users. Say from the start that others may appear.
- Test the contract automatically and compare it with the previous version before publishing.
- Measure who still uses what you want to remove. Without that number, the deadline is a guess.

## Next step
Ready to build? Follow the guide [[criar_api|How to create an API]].

Related: [[http_e_rest|HTTP and REST]], [[tec_contract_testing|Contract testing]], [[inbox_idempotent_consumer|Idempotent consumer]] and [[tratamento_de_erros|Error handling]].
