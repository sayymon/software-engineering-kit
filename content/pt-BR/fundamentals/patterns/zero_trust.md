---
id: zero_trust
tipo: padrao
nome: Confiança zero
descricao: 'Nenhum acesso é confiável pela posição na rede: cada requisição é autenticada, autorizada e registrada.'
fonte_ids:
- nist_zero_trust
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
- id: nist_zero_trust
  tipo: artigo
  titulo: NIST SP 800-207 Zero Trust Architecture
  link: https://csrc.nist.gov/pubs/sp/800/207/final
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
tradeoffs:
  - "Ganha: estar na rede interna deixa de dar acesso; paga: identidade e verificação em toda chamada"
  - "Ganha: trabalho remoto e nuvem seguem a mesma regra; paga: migração longa e sistemas antigos sem suporte"
sinais:
  compensa:
    - "Pessoas e serviços acessam de fora da rede da empresa"
    - "Um invasor na rede interna alcançaria quase tudo"
  nao_compensa:
    - "Ainda não há identidade central nem segundo fator"
    - "Não existe inventário dos sistemas e de quem os usa"
dataVerificacao: '2026-11-30'
tags:
- categoria:defesa
- seguranca
padroes:
- '[[least_privilege|Menor privilégio]]'
- '[[authentication_failure|Falha de autenticação]]'
- '[[security_logging_monitoring|Logging e monitoramento de segurança]]'
---
# Confiança zero
## Problema
Perímetro de rede não contém quem já entrou nem protege serviços acessados de fora.

## Como aplicar
Identifique pessoas, dispositivos e serviços; autorize por recurso e contexto; use credenciais curtas; registre as decisões.

## Trade-offs
- Ganha: movimentação lateral mais difícil; paga: gestão de identidade de serviço e dependência dela.
- Ganha: decisão por recurso; paga: latência e complexidade de políticas.
