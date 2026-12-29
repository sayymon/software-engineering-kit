---
id: security_misconfiguration
tipo: padrao
nome: Configuração insegura
descricao: Configuração padrão, permissiva ou inconsistente amplia a superfície de ataque.
fonte_ids:
  - owasp_top10
status: rascunho
publico: false
familia: distribuido-arquitetura
dataVerificacao: 2026-11-28
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
  - "[[owasp_api_security_top_10_2023|OWASP API Security Top 10]]"
  - "[[owasp_mobile_top_10_2024|OWASP Mobile Top 10]]"
notaCompleta:
  - "[[security_misconfiguration|Configuração insegura]]"
---
# Configuração insegura

Padronize configuração segura, valide em pipeline, remova recursos desnecessários e monitore drift. A configuração deve ser revisável e específica por ambiente.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
