---
id: cadeia_de_chamadas_sincronas
tipo: antipadrao
source_hash: c0e850ed50a9f3271870f35b97f818aa18d20a8d70c4915b3a09a428ca453188
nome: Synchronous call chain
descricao: A request only finishes after several services call each other in a row, each one waiting for the next.
exemplo: The checkout page calls orders, which calls pricing, which calls promotions, which calls customers. If customers is slow, nobody buys.
sintomas:
  - Response time is the sum of several services
  - The slowness of a distant service shows up on the user screen
  - Call retries multiply the load during a failure
causas:
  - Each service fetches the data it needs on the spot
  - Boundary that separated parts that always work together
consequencias:
  - The availability of the whole is lower than that of each service
  - Cascading failure
  - No service works on its own
saida:
  - Draw the chain and mark what needs an answer right away
  - Keep a local copy of data that changes little
  - Move to an event what can happen later
  - Limit the wait and isolate failure in what stays synchronous
---
# Synchronous call chain

## The idea
A line of people passing a bucket. If **one** stops, nobody gets water.

```mermaid
flowchart TD
  T["Checkout screen"]:::base --> P["Orders"]:::base --> R["Price"]:::base --> C["Customers, slow"]:::ruim
  C -. "everyone waits" .-> T
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Four services in a row, each up 99.9% of the time, are together up about 99.6%. The longer the line, the worse it gets.

## For experienced readers
- At each arrow, ask: does the person need this answer **now** to go on?
- Calling in parallel shortens the wait, but not the dependency. If one is down, something is still missing.
- Retries at each level multiply: three attempts at three levels are up to 27 calls at the last one.
- The total deadline starts at the screen and shrinks at each step. The same deadline everywhere leaves services working for someone who already gave up.
- If two services always answer together, they may be a single one.

## Next step
Can part of it happen later? See [[arquitetura_orientada_a_eventos|Event-Driven Architecture]].
