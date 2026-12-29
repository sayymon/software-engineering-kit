---
id: grande_bola_de_lama
tipo: antipadrao
source_hash: f955992554d13d59bbd486a2aaf8c5c6f1fdd6e4ed7a44c977b93c411767f412
nome: Big ball of mud
descricao: System with no recognizable structure, grown by patches, in which everything depends on everything.
exemplo: Fixing the discount changes the invoice, and nobody can explain the path between the two.
sintomas:
  - A fix in one place breaks another with no apparent relation
  - Only one or two people dare to touch it
  - Estimates for a simple change vary too much
  - Global or duplicated information everywhere
causas:
  - Throwaway code that went to production
  - Piecemeal growth, without stopping to tidy up
  - Deadline that always wins over structure
consequencias:
  - Each change costs more than the previous one
  - Defects come back
  - New people take long to get up to speed
saida:
  - Cover with tests the behavior of the part that changes most
  - Split one module at a time, starting there
  - Close the module boundary with a contract and a rule the build checks
  - Replace it in parts, without stopping the system for a full rewrite
---
