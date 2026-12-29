---
id: owasp_top_10_2025
tipo: padrao
nome: OWASP Top 10
glossario: true
descricao: Referência oficial da edição 2025, usada como mapa de riscos e não como inventário de vulnerabilidades.
fonte_ids:
  - owasp_top_10_2025
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
  - id: owasp_top_10_2025
    tipo: artigo
    titulo: OWASP Top 10 (edição 2025)
    link: https://owasp.org/projects/top-ten/
    status_revisao: revisada
    proxima_revisao: 2027-11-28
dataVerificacao: 2026-11-28
tags:
  - categoria:referencia_owasp
  - seguranca
padroes:
  - "[[threat_modeling|Modelagem de ameaças]]"
  - "[[security_testing|Testes de segurança]]"
  - "[[least_privilege|Menor privilégio]]"
notaCompleta:
  - "[[owasp_top_10_2025|OWASP Top 10]]"
---
# OWASP Top 10

Edição confirmada: **2025**. A página oficial é a fonte primária. A matriz é completa para esta edição e usa IDs de defesas canônicas quando existe correspondência direta. Um mapeamento não transforma o item em malware ou em uma técnica operacional de ataque.

| ID oficial | Título oficial | defesa_ids ou justificativa |
| --- | --- | --- |
| A01:2025 | Broken Access Control | [[least_privilege|least_privilege]]; controle de acesso precisa ser testado |
| A02:2025 | Security Misconfiguration | [[security_testing|security_testing]]; [[security_logging_monitoring|security_logging_monitoring]] |
| A03:2025 | Software Supply Chain Failures | [[dependency_supply_chain_security|dependency_supply_chain_security]] |
| A04:2025 | Cryptographic Failures | [[cryptography_at_rest_transit|cryptography_at_rest_transit]] |
| A05:2025 | Injection | [[input_validation|input_validation]] |
| A06:2025 | Insecure Design | [[threat_modeling|threat_modeling]] |
| A07:2025 | Authentication Failures | [[least_privilege|least_privilege]]; gestão de identidade é contextual |
| A08:2025 | Software or Data Integrity Failures | [[dependency_supply_chain_security|dependency_supply_chain_security]] |
| A09:2025 | Security Logging and Alerting Failures | [[security_logging_monitoring|security_logging_monitoring]] |
| A10:2025 | Mishandling of Exceptional Conditions | vazio; nenhuma defesa canônica única no recorte |

A seleção de conceitos do Kit é curada e não exaustiva. Use a demanda [[seguranca|Segurança]] para triagem, contenção, correção, teste e divulgação responsável.
