---
id: owasp_llm_top_10_2026
tipo: padrao
nome: OWASP Top 10 for LLM Applications
descricao: Referência oficial da edição 2026, usada como mapa de riscos e não como inventário de vulnerabilidades.
fonte_ids:
  - owasp_llm_2026
status: rascunho
familia: distribuido-arquitetura
dataVerificacao: 2026-12-30
tags:
  - categoria:referencia_owasp
  - seguranca
padroes:
  - "[[threat_modeling|Modelagem de ameaças]]"
  - "[[security_testing|Testes de segurança]]"
  - "[[least_privilege|Menor privilégio]]"
notaCompleta:
  - "[[owasp_llm_top_10_2026|OWASP Top 10 for LLM Applications]]"
---
# OWASP Top 10 for LLM Applications

Edição confirmada: **2026**. A página oficial é a fonte primária. A matriz é completa para esta edição e usa IDs de defesas canônicas quando existe correspondência direta. A ordem mudou em relação à edição 2025, então o mesmo número pode apontar para outro risco. Um mapeamento não transforma o item em malware ou em uma técnica operacional de ataque.

| ID oficial | Título oficial | defesa_ids ou justificativa |
| --- | --- | --- |
| LLM01:2026 | Prompt Injection | [[input_validation|input_validation]]; [[least_privilege|least_privilege]] |
| LLM02:2026 | Sensitive Information Disclosure | [[least_privilege|least_privilege]]; [[security_logging_monitoring|security_logging_monitoring]] |
| LLM03:2026 | Excessive Agency | [[least_privilege|least_privilege]] |
| LLM04:2026 | Supply Chain | [[dependency_supply_chain_security|dependency_supply_chain_security]] |
| LLM05:2026 | Data and Model Poisoning | [[threat_modeling|threat_modeling]]; [[security_testing|security_testing]] |
| LLM06:2026 | Unbounded Consumption | [[security_logging_monitoring|security_logging_monitoring]] |
| LLM07:2026 | Misinformation | vazio; nenhuma defesa canônica direta no recorte |
| LLM08:2026 | Hidden Context Exposure | vazio; nenhuma defesa canônica direta no recorte |
| LLM09:2026 | Vector and Embedding Weaknesses | [[security_testing|security_testing]]; [[threat_modeling|threat_modeling]] |
| LLM10:2026 | Improper Output Handling | [[input_validation|input_validation]]; [[security_testing|security_testing]] |

A seleção de conceitos do Kit é curada e não exaustiva. Use a demanda [[seguranca|Segurança]] para triagem, contenção, correção, teste e divulgação responsável.
