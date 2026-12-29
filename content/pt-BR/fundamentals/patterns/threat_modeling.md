---
id: threat_modeling
tipo: padrao
nome: Modelagem de ameaças
descricao: Identifica ativos, limites de confiança, ameaças e controles antes e durante a evolução do sistema.
fonte_ids:
  - nist_ssdf
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: risco discutido antes de o código existir; paga: horas de pessoas experientes"
  - "Ganha: controles escolhidos pelo risco real; paga: o modelo envelhece e precisa ser revisto"
sinais:
  compensa:
    - "A mudança cria entrada nova, integração ou dado sensível"
    - "A arquitetura mudou desde a última análise"
  nao_compensa:
    - "Ajuste visual ou texto, sem novo fluxo de dado"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[threat_modeling|Modelagem de ameaças]]"
---
# Modelagem de ameaças

Reduz falhas de desenho ao orientar decisões de arquitetura e testes. Atualize o modelo quando a superfície mudar. É uma prática de identificação e prevenção, não uma garantia de ausência de risco.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
