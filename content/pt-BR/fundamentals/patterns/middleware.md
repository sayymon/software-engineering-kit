---
id: middleware
tipo: padrao
nome: Middleware
aliases:
  - Middleware HTTP
  - Intermediário de requisição
descricao: Componente que intercepta, transforma, permite ou encaminha uma requisição dentro de um pipeline antes ou depois do tratador principal.
fonte_ids:
  - middleware_md
exemplo: Um pipeline executa middleware de rastreamento, autenticação e autorização antes de encaminhar a requisição ao controller.
quando_usar:
  - Aplicar preocupações transversais em pontos consistentes do pipeline
  - Integrar autenticação, autorização, observabilidade e validação à entrada de uma aplicação
  - Encadear etapas que podem interromper ou encaminhar uma requisição
quando_evitar:
  - Colocar regra de negócio específica em uma camada transversal
  - Esconder a política de autorização em uma cadeia difícil de observar ou testar
status: rascunho
fontes:
  - id: middleware_md
    tipo: artigo
    titulo: Middleware
    link: https://developer.mozilla.org/en-US/docs/Glossary/Middleware
    status_revisao: revisada
    proxima_revisao: 2027-11-22
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: gof
subfamilia: Comportamental
problema: Preocupações transversais precisam ser aplicadas de forma consistente sem duplicar a mesma lógica em cada endpoint.
tradeoffs:
  - "Ganha: composição e reaproveitamento no pipeline; paga: ordem e efeitos implícitos podem dificultar o diagnóstico"
  - "Ganha: ponto central de enforcement; paga: uma falha ou configuração incorreta pode afetar muitas rotas"
consequencias:
  - A ordem dos middlewares faz parte do contrato e deve ser testada
  - Middleware aplica uma decisão de política, mas não define sozinho RBAC, ABAC ou ACL
padroes:
  - "[[chain_of_responsibility|Chain of Responsibility]]"
  - "[[rbac|RBAC]]"
  - "[[abac|ABAC]]"
  - "[[access_control_list|Access Control List (ACL)]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes: []
notaCompleta:
  - "[[middleware|Middleware]]"
dataVerificacao: 2026-11-22
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_middleware
---
# Middleware

Middleware é um mecanismo de pipeline e enforcement. Ele pode autenticar, consultar uma política [[rbac|RBAC]], [[abac|ABAC]] ou ACL e interromper a requisição quando a decisão for negar. A política de autorização continua sendo responsabilidade do modelo ou serviço de autorização; Middleware não é uma alternativa a esses modelos.

**Conteúdo completo:** [[middleware|Middleware]]

## Relacionamentos

- **Padrão:** [[chain_of_responsibility|Chain of Responsibility]] explica a cadeia de handlers e a importância da ordem.
- **Modelos:** [[rbac|RBAC]], [[abac|ABAC]] e [[access_control_list|Access Control List (ACL)]] fornecem decisões que podem ser aplicadas pelo middleware.
