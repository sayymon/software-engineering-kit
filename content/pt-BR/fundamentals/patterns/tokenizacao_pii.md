---
id: tokenizacao_pii
tipo: padrao
nome: Tokenização de dados pessoais
descricao: Substitui o dado sensível por um identificador sem significado, com o original guardado em um serviço restrito.
fonte_ids:
- owasp_privacy
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: a maioria dos sistemas deixa de guardar o dado real; paga: um cofre essencial para operar"
  - "Ganha: escopo menor de auditoria; paga: consulta ao cofre quando o dado real é preciso"
sinais:
  compensa:
    - "O mesmo dado sensível está copiado em vários sistemas"
    - "Relatórios usam o dado só como identificador"
  nao_compensa:
    - "Um único sistema guarda e usa o dado"
dataVerificacao: '2026-11-30'
tags:
- categoria:defesa
- seguranca
padroes:
- '[[cryptography_at_rest_transit|Criptografia em trânsito e repouso]]'
- '[[least_privilege|Menor privilégio]]'
- '[[secrets_management|Gestão de segredos]]'
---
# Tokenização de dados pessoais
## Problema
Dados pessoais se espalham por bancos, filas, registros e ambientes de teste.

## Como aplicar
Troque o valor na entrada, restrinja e audite quem pode reverter e mantenha o original fora de registros.

## Trade-offs
- Ganha: menos sistemas com o dado real; paga: um serviço crítico a mais.
- Ganha: vazamento menos danoso; paga: buscas e integrações mais difíceis.

As outras formas de proteger e o descarte estão em [[privacidade_no_ciclo_de_vida_do_dado|Privacidade no ciclo de vida do dado]].
