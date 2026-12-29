---
id: least_privilege
tipo: padrao
nome: Menor privilégio
descricao: Limita cada identidade, serviço e processo ao acesso necessário.
fonte_ids:
  - nist_ssdf
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: conta tomada causa menos dano; paga: pedidos de acesso e revisão frequentes"
  - "Ganha: fica claro quem pode o quê; paga: trabalho para descobrir o acesso mínimo de cada serviço"
sinais:
  compensa:
    - "Contas de serviço têm permissão de administrador"
    - "Quem mudou de função continua com o acesso antigo"
  nao_compensa:
    - "A restrição para o trabalho e não há caminho rápido para pedir acesso"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[least_privilege|Menor privilégio]]"
---
# Menor privilégio

Reduz impacto de credenciais comprometidas e movimentação lateral. Combine autorização explícita, revisão periódica e separação de funções. É prevenção e contenção, não substitui autenticação, monitoramento ou resposta.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
