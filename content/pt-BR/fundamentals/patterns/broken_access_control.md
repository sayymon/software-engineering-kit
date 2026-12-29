---
id: broken_access_control
tipo: padrao
nome: Falha de controle de acesso
descricao: A aplicação permite uma ação ou recurso além da autorização efetiva do sujeito.
fonte_ids:
  - owasp_authz
  - owasp_top10
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
  - id: owasp_authz
    tipo: artigo
    titulo: "OWASP Authorization"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
    status_revisao: pendente
    proxima_revisao: 2027-11-29
dataVerificacao: 2026-11-28
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
  - "[[owasp_top_10_2025|OWASP Top 10]]"
notaCompleta:
  - "[[broken_access_control|Falha de controle de acesso]]"
---
# Falha de controle de acesso

Pode expor dados ou permitir ações indevidas. Centralize decisões, aplique menor privilégio, negue por padrão e teste caminhos permitidos e negados. [[rbac|RBAC]], [[abac|ABAC]] ou ACL são modelos, enquanto [[middleware|Middleware]] pode aplicar a decisão.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: autentica como usuário comum"]:::ataque
  A1["Ataque: troca o identificador de um objeto ou chama rota de outro papel"]:::ataque
  A2["Ataque: a API devolve ou altera dados de outra pessoa"]:::ataque
  A3["Ataque: percorre muitos identificadores"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: autenticação forte e sessão curta"):::defesa
  D0 -.-> A0
  D1("Defesa: autorizar cada objeto e função no servidor, negando por padrão"):::defesa
  D1 -.-> A1
  D2("Defesa: filtrar por dono ou tenant na própria consulta e limitar campos aceitos e devolvidos"):::defesa
  D2 -.-> A2
  D3("Defesa: limite de taxa e alerta de acesso negado repetido"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. autentica como usuário comum | autenticação forte e sessão curta | [[authentication_failure|Falha de autenticação]] |
| 2. troca o identificador de um objeto ou chama rota de outro papel | autorizar cada objeto e função no servidor, negando por padrão | [[rbac|RBAC]], [[abac|ABAC]], [[middleware|Middleware]] |
| 3. a API devolve ou altera dados de outra pessoa | filtrar por dono ou tenant na própria consulta e limitar campos aceitos e devolvidos | [[least_privilege|Menor privilégio]] |
| 4. percorre muitos identificadores | limite de taxa e alerta de acesso negado repetido | [[rate_limiting|Rate Limiting]], [[security_logging_monitoring|Logging e monitoramento de segurança]] |

## O que a defesa não cobre
Gateway e identificador difícil de adivinhar não substituem a checagem por objeto.
