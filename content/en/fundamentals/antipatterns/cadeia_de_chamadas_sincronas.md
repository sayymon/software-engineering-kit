---
id: cadeia_de_chamadas_sincronas
tipo: antipadrao
source_hash: 08d6ccee065edc2101bcbe3c0d77e5655f176a625413b15d981d31923e1c4502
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
