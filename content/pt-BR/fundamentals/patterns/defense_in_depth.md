---
id: defense_in_depth
tipo: padrao
nome: Defesa em profundidade
descricao: Camadas independentes de controle, para que a falha de uma não comprometa o sistema.
fonte_ids:
- owasp_secure_design
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
- id: owasp_secure_design
  tipo: artigo
  titulo: OWASP Secure Product Design
  link: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
tradeoffs:
  - "Ganha: a falha de um controle não expõe o sistema inteiro; paga: mais controles para configurar e manter"
  - "Ganha: mais chance de detectar o ataque no caminho; paga: investigação mais trabalhosa, com registros em vários pontos"
sinais:
  compensa:
    - "O sistema guarda dinheiro, dado pessoal ou segredo"
    - "Hoje um único controle separa a internet do dado"
  nao_compensa:
    - "As camadas repetem o mesmo controle no mesmo ponto"
    - "Ninguém acompanha os alertas das camadas que já existem"
dataVerificacao: '2026-11-30'
tags:
- categoria:defesa
- seguranca
padroes:
- '[[least_privilege|Menor privilégio]]'
- '[[input_validation|Validação de entradas]]'
- '[[security_logging_monitoring|Logging e monitoramento de segurança]]'
---
# Defesa em profundidade
## Problema
Qualquer controle isolado pode falhar, ser mal configurado ou ser contornado.

## Como aplicar
Combine prevenção na borda, na aplicação e nos dados com detecção e resposta. As camadas não devem depender do mesmo mecanismo.

## Trade-offs
- Ganha: contenção quando um controle falha; paga: mais componentes para operar e testar.
- Ganha: tempo para detectar; paga: risco de uma camada servir de desculpa para outra ficar fraca.
