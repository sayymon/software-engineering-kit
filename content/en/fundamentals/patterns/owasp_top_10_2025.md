---
id: owasp_top_10_2025
tipo: padrao
source_hash: a120d6377a1f122616a2650208361d867449f729453700db3a129b8dea83abc7
nome: OWASP Top 10
descricao: The ten most critical groups of risk in web applications, in the 2025 edition, with the defense for each one and where to start.
exemplo: When creating the route that shows an order, the team checks the list, sees that it touches access control, and writes a test in which another account tries to open the same order.
problema: The most common security failures repeat across systems, and the team does not know which ones to start with.
quando_usar:
  - When learning web application security and choosing what to study first.
  - When reviewing a new feature and asking which risks it touches.
  - When agreeing with the team on a common language to talk about failures.
quando_evitar:
  - As proof that the system is secure; for that, use a verification standard with testable requirements.
  - As the only reference for an API, a mobile app or a language model, which have their own lists.
tradeoffs:
  - "Ganha: a short starting point the market knows; paga: it covers only the most common risks, not all of them"
  - "Ganha: a common language across teams; paga: each item is broad and needs to become a concrete test"
---
# OWASP Top 10
It is the list of the ten most critical groups of risk in web applications, kept by OWASP with data and community input. This note follows the **2025** edition.

## The minimum to get started
- It is an **awareness document**: use it to learn and to prioritize. Going through it does not prove that the system is secure.
- Each item is a **group of failures**, not a single failure.
- If you are starting out, study in this order: **A01** (access control), **A05** (injection) and **A07** (authentication). They are easy to reproduce in a small project.
- To verify a system with rigor, use a verification standard with testable requirements. OWASP's own is called ASVS.

## The ten risks
| Code | Risk | In one sentence | Where to start defending |
|---|---|---|---|
| A01 | Broken Access Control | People do or see what they should not | Deny by default and check who owns the record: [[least_privilege|Least privilege]] |
| A02 | Security Misconfiguration | Default password, leftover feature, detailed error on screen | Repeatable configuration and [[security_testing|Security testing]] |
| A03 | Software Supply Chain Failures | The problem comes from a third-party dependency or tool | [[dependency_supply_chain_security|Dependency and supply chain security]] |
| A04 | Cryptographic Failures | Sensitive data with no protection or a weak one | [[cryptography_at_rest_transit|Encryption in transit and at rest]] |
| A05 | Injection | What the person typed becomes a command | Parameterized query: [[injection|Injection]]. [[input_validation|Input validation]] helps, but is not enough |
| A06 | Insecure Design | The flaw is in the idea, not in the code | [[threat_modeling|Threat modeling]] |
| A07 | Authentication Failures | Someone passes as another person | Second factor, limited attempts and sessions that end properly: [[authentication_failure|Authentication failure]] |
| A08 | Software or Data Integrity Failures | Code or data accepted without checking its origin and integrity | [[sbom_provenance|SBOM and provenance]] |
| A09 | Security Logging and Alerting Failures | The attack happens and nobody notices | [[security_logging_monitoring|Security logging and monitoring]] |
| A10 | Mishandling of Exceptional Conditions | The error leaves the system in a dangerous state | [[fail_secure|Fail closed]] and roll back the whole transaction |

## How to use it with the team
1. For each new feature, ask which of the ten groups it touches.
2. Turn the answer into an acceptance criterion and a test.
3. When you find a failure, look for the same pattern in the rest of the system.
4. Read it again when a new edition comes out: groups change position, name and scope.

## Common mistakes
- Treating the list as a compliance checklist and stopping there.
- Assuming the order applies to your system. It comes from general data, and your risk may be another.
- Fixing injection only by filtering characters.
- Testing against the list once, before launch.

## Practice
In a project of yours, test A01: sign in with one account, copy the address of one of its records and open it with another account. Then test A05: type an apostrophe in a search. A database error on screen is a sign of a query built from text. Do this only on a system that is yours or with permission.

To handle a failure you found, follow the [[seguranca|Security]] demand, from triage to responsible disclosure.

See also: [[owasp_api_security_top_10_2023|OWASP API Security Top 10]], for those who only offer an API, and [[owasp_llm_top_10_2026]], for those who use language models.
