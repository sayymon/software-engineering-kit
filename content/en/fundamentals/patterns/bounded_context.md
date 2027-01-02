---
id: bounded_context
tipo: padrao
source_hash: 113b70b01465dcc00e37943240f355110e03d1ea5c7ceab1c9c43e1a6aad0526
nome: Bounded context
descricao: Explicit boundary inside which a model and its language hold, with an owner and a contract for whoever is outside.
exemplo: In Support, customer is who opened the ticket; in Billing, it is who pays the invoice. Each context has its own Customer class, linked by the same identifier.
quando_usar:
  - The same word has different rules in different areas
  - More than one team changes the same model
  - Getting ready to split a system into modules or services
quando_evitar:
  - One team, one vocabulary and few rules
  - Split made only to have more services
problema: "A single model for the whole business piles up exceptions: each area pulls the concept to its side, and every change becomes a negotiation."
sinais:
  compensa:
    - Two teams change the same class or table for different reasons
    - The team asks "which customer?" or "which order?" in conversations
    - The same record has fields that only one of the areas fills in
  nao_compensa:
    - Every rule change crosses both sides of the boundary
    - Business people do not recognize the split
    - One side has to call the other to answer almost anything
---
