---
id: owasp_mobile_top_10_2024
tipo: padrao
nome: OWASP Mobile Top 10
descricao: Referência oficial da edição 2024, usada como mapa de riscos e não como inventário de vulnerabilidades.
fonte_ids:
  - owasp_mobile_2024
status: rascunho
publico: false
familia: distribuido-arquitetura
dataVerificacao: 2026-11-28
tags:
  - categoria:referencia_owasp
  - seguranca
padroes:
  - "[[threat_modeling|Modelagem de ameaças]]"
  - "[[security_testing|Testes de segurança]]"
  - "[[least_privilege|Menor privilégio]]"
notaCompleta:
  - "[[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]"
---
# OWASP Mobile Top 10

Edição confirmada: **2024**. A página oficial é a fonte primária. A matriz é completa para esta edição e usa IDs de defesas canônicas quando existe correspondência direta. Um mapeamento não transforma o item em malware ou em uma técnica operacional de ataque.

| ID oficial | Título oficial | defesa_ids ou justificativa |
| --- | --- | --- |
| M1:2024 | Improper Credential Usage | [[secrets_management|secrets_management]]; [[least_privilege|least_privilege]] |
| M2:2024 | Inadequate Supply Chain Security | [[dependency_supply_chain_security|dependency_supply_chain_security]] |
| M3:2024 | Insecure Authentication/Authorization | [[least_privilege|least_privilege]] |
| M4:2024 | Insufficient Input/Output Validation | [[input_validation|input_validation]] |
| M5:2024 | Insecure Communication | [[cryptography_at_rest_transit|cryptography_at_rest_transit]] |
| M6:2024 | Inadequate Privacy Controls | vazio; nenhuma defesa canônica direta no recorte |
| M7:2024 | Insufficient Binary Protections | vazio; nenhuma defesa canônica direta no recorte |
| M8:2024 | Security Misconfiguration | [[security_testing|security_testing]] |
| M9:2024 | Insecure Data Storage | [[cryptography_at_rest_transit|cryptography_at_rest_transit]] |
| M10:2024 | Insufficient Cryptography | [[cryptography_at_rest_transit|cryptography_at_rest_transit]] |

A seleção de conceitos do Kit é curada e não exaustiva. Use a demanda [[seguranca|Segurança]] para triagem, contenção, correção, teste e divulgação responsável.
