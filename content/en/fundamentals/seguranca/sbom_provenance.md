---
id: sbom_provenance
tipo: abordagem
source_hash: 2fea135f45491ef62047b06828965058bdda969cdd5474f2738c282e8a139f22
nome: SBOM and provenance
descricao: Inventory of the components of an artifact and evidence of how and where it was built.
exemplo: When a flaw is published, the team checks the inventories and knows in minutes which artifacts contain the component.
quando_usar:
  - To respond to vulnerabilities in direct and transitive dependencies.
  - To verify the origin of an artifact before deploying it.
quando_evitar:
  - Generating the inventory once and not updating it on every build.
---
# SBOM and provenance
## SBOM
Generate it on every build, store it next to the artifact and compare it with the vulnerability databases.

## Provenance
Record the origin of the code, the build process and the signature, and verify them before deploying. A signature proves origin, not the absence of flaws. Related: [[supply_chain_compromise|Supply chain compromise]].
