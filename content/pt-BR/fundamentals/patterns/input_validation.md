---
id: input_validation
tipo: padrao
nome: Validação de entradas
descricao: Verifica entradas conforme o contexto esperado antes de processá-las.
fonte_ids:
  - owasp_secure_coding
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: entrada malformada para na borda; paga: regras para manter junto com cada contrato"
  - "Ganha: menos caso estranho dentro da regra de negócio; paga: rejeição de entrada legítima quando a regra é estreita"
sinais:
  compensa:
    - "O dado vem de fora: usuário, arquivo, mensagem ou outro sistema"
    - "Erros de formato chegam até o banco"
  nao_compensa:
    - "A validação seria usada no lugar de consulta parametrizada ou de escape na saída"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[input_validation|Validação de entradas]]"
---
# Validação de entradas

Reduz injeção, parsing inseguro e dados fora do contrato. Valide no limite de confiança e codifique a saída no contexto. A validação não elimina falhas de lógica nem deve ser tratada como filtro universal.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
