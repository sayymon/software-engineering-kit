---
id: ddd_estrategico
tipo: abordagem
source_hash: 206c66e5cc617847864d5fc72fa37d84cb0dc27dce851cb044a4766a34ee648b
nome: Strategic DDD
descricao: Splits a large business into parts with their own model and language, decides where to invest in each and draws how they talk.
exemplo: In a store, Promotions is the core and stays with the in-house team; Payments is generic and is subscribed to; Orders and Promotions each have their own meaning of customer.
quando_usar:
  - System that more than one team changes, or that will be split
  - Same word with a different meaning in different areas
  - Decision to build, buy or subscribe for each part of the business
quando_evitar:
  - Small product, with one team and a single vocabulary
  - Domain still unknown, whose boundary will change every week
---
