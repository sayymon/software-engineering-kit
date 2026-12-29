---
id: fail_secure
tipo: padrao
nome: Falhar fechado
descricao: Quando um controle falha ou não consegue decidir, o resultado é negar.
fonte_ids:
- owasp_fail_securely
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
- id: owasp_fail_securely
  tipo: artigo
  titulo: 'OWASP: Fail securely'
  link: https://owasp.org/www-community/Fail_securely
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
tradeoffs:
  - "Ganha: erro no controle não vira acesso indevido; paga: a função para quando o controle falha"
  - "Ganha: comportamento previsível na falha; paga: exige plano para os casos em que parar é perigoso"
sinais:
  compensa:
    - "O controle protege dado sensível, dinheiro ou permissão"
  nao_compensa:
    - "Bloquear coloca vidas em risco, como numa saída de emergência"
    - "A função é secundária e pode seguir com limite menor"
dataVerificacao: '2026-11-30'
tags:
- categoria:defesa
- seguranca
padroes:
- '[[broken_access_control|Falha de controle de acesso]]'
- '[[defense_in_depth|Defesa em profundidade]]'
- '[[security_logging_monitoring|Logging e monitoramento de segurança]]'
---
# Falhar fechado
## Problema
Exceções e indisponibilidades em autenticação ou autorização podem liberar acesso por omissão.

## Como aplicar
Negue por padrão, trate o erro sem expor detalhes, registre e alerte. Teste o caminho de falha.

## Trade-offs
- Ganha: erro não vira acesso; paga: indisponibilidade do controle afeta o serviço.
- Ganha: comportamento previsível; paga: necessidade de plano de contingência explícito.
