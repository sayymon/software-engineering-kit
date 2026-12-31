---
id: owasp_api_security_top_10_2023
tipo: padrao
nome: OWASP API Security Top 10
descricao: Referência oficial da edição 2023, usada como mapa de riscos e não como inventário de vulnerabilidades.
fonte_ids:
  - owasp_api_2023
status: rascunho
familia: distribuido-arquitetura
fontes:
  - id: owasp_api_2023
    tipo: artigo
    titulo: OWASP API Security Top 10 (edição 2023)
    link: https://api-security.owasp.org/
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
  - "[[owasp_api_security_top_10_2023|OWASP API Security Top 10]]"
---
# OWASP API Security Top 10

Edição confirmada: **2023**. A página oficial é a fonte primária. A matriz é completa para esta edição e usa IDs de defesas canônicas quando existe correspondência direta. Um mapeamento não transforma o item em malware ou em uma técnica operacional de ataque.

| ID oficial | Título oficial | defesa_ids ou justificativa |
| --- | --- | --- |
| API1:2023 | Broken Object Level Authorization | [[least_privilege|least_privilege]] |
| API2:2023 | Broken Authentication | vazio; autenticação e autorização são controles distintos e não há defesa canônica direta no recorte |
| API3:2023 | Broken Object Property Level Authorization | [[least_privilege|least_privilege]] |
| API4:2023 | Unrestricted Resource Consumption | vazio; nenhuma defesa canônica única no recorte |
| API5:2023 | Broken Function Level Authorization | [[least_privilege|least_privilege]] |
| API6:2023 | Unrestricted Access to Sensitive Business Flows | [[threat_modeling|threat_modeling]]; [[security_testing|security_testing]] |
| API7:2023 | Server Side Request Forgery | [[input_validation|input_validation]] |
| API8:2023 | Security Misconfiguration | [[security_testing|security_testing]] |
| API9:2023 | Improper Inventory Management | [[dependency_supply_chain_security|dependency_supply_chain_security]]; [[security_logging_monitoring|security_logging_monitoring]] |
| API10:2023 | Unsafe Consumption of APIs | [[input_validation|input_validation]]; [[dependency_supply_chain_security|dependency_supply_chain_security]] |

A seleção de conceitos do Kit é curada e não exaustiva. Use a demanda [[seguranca|Segurança]] para triagem, contenção, correção, teste e divulgação responsável.
