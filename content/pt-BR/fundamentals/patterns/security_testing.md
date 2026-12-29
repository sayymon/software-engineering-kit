---
id: security_testing
tipo: padrao
nome: Testes de segurança
descricao: Verifica controles e regressões com testes proporcionais ao risco e à superfície.
fonte_ids:
  - owasp_asvs
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: falha encontrada antes de publicar; paga: tempo no pipeline e triagem de falso positivo"
  - "Ganha: cobertura contínua de erro conhecido; paga: não substitui revisão nem teste por pessoa"
sinais:
  compensa:
    - "O código publica com frequência"
    - "A mesma falha já voltou depois de corrigida"
  nao_compensa:
    - "Os achados atuais não são tratados: mais uma varredura só aumenta a fila"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[security_testing|Testes de segurança]]"
---
# Testes de segurança

Encontra falhas de implementação e configuração antes ou depois da entrega. Combine testes automatizados e revisão especializada, com autorização e ambiente controlado. Testes não provam segurança absoluta.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.
