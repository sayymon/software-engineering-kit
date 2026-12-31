---
id: owasp_top_10_2025
tipo: padrao
source_hash: 7e52611e8fc19874287b58069e0a183549d6df22f68d3993e2f3ffe09b2e3cd3
nome: OWASP Top 10
descricao: Official reference for the 2025 edition, used as a map of risks and not as an inventory of vulnerabilities.
---
# OWASP Top 10

Confirmed edition: **2025**. The official page is the primary source. The table is complete for this edition and uses the ids of the kit's defenses where there is a direct match. A mapping does not turn the item into malware or into an operational attack technique.

| Official id | Official title | Defense ids or reason |
| --- | --- | --- |
| A01:2025 | Broken Access Control | [[least_privilege|least_privilege]]; access control needs to be tested |
| A02:2025 | Security Misconfiguration | [[security_testing|security_testing]]; [[security_logging_monitoring|security_logging_monitoring]] |
| A03:2025 | Software Supply Chain Failures | [[dependency_supply_chain_security|dependency_supply_chain_security]] |
| A04:2025 | Cryptographic Failures | [[cryptography_at_rest_transit|cryptography_at_rest_transit]] |
| A05:2025 | Injection | [[input_validation|input_validation]] |
| A06:2025 | Insecure Design | [[threat_modeling|threat_modeling]] |
| A07:2025 | Authentication Failures | [[least_privilege|least_privilege]]; identity management depends on the context |
| A08:2025 | Software or Data Integrity Failures | [[dependency_supply_chain_security|dependency_supply_chain_security]] |
| A09:2025 | Security Logging and Alerting Failures | [[security_logging_monitoring|security_logging_monitoring]] |
| A10:2025 | Mishandling of Exceptional Conditions | empty; no single defense of the kit covers it |

The kit's selection of concepts is curated and not exhaustive. Use the [[seguranca|Security]] demand for triage, containment, fixing, testing and responsible disclosure.
