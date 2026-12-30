---
id: xss
tipo: padrao
nome: Cross-Site Scripting (XSS)
descricao: Conteúdo controlado pelo atacante é interpretado como script no navegador de outra pessoa.
fonte_ids:
  - owasp_xss
status: rascunho
familia: distribuido-arquitetura
fontes:
  - id: owasp_xss
    tipo: artigo
    titulo: "OWASP XSS Prevention"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
    status_revisao: pendente
    proxima_revisao: 2027-11-29
dataVerificacao: 2026-11-29
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[input_validation|Validação de entradas]]"
---
# Cross-Site Scripting (XSS)

Conteúdo controlado pelo atacante é interpretado como script no navegador de outra pessoa. Esta nota é defensiva e não traz procedimentos de exploração.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: envia conteúdo com marcação ativa"]:::ataque
  A1["Ataque: a página insere o conteúdo sem codificar"]:::ataque
  A2["Ataque: o script roda no navegador da vítima"]:::ataque
  A3["Ataque: age com a sessão da vítima"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: validar entrada e aceitar HTML só quando necessário, sanitizado"):::defesa
  D0 -.-> A0
  D1("Defesa: codificação de saída por contexto, no template"):::defesa
  D1 -.-> A1
  D2("Defesa: Content Security Policy restritiva"):::defesa
  D2 -.-> A2
  D3("Defesa: cookies HttpOnly, Secure e SameSite"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. envia conteúdo com marcação ativa | validar entrada e aceitar HTML só quando necessário, sanitizado | [[input_validation|Validação de entradas]] |
| 2. a página insere o conteúdo sem codificar | codificação de saída por contexto, no template | [[input_validation|Validação de entradas]] |
| 3. o script roda no navegador da vítima | Content Security Policy restritiva | [[security_misconfiguration|Configuração insegura]] |
| 4. age com a sessão da vítima | cookies HttpOnly, Secure e SameSite | [[authentication_failure|Falha de autenticação]] |

## O que a defesa não cobre
HttpOnly impede ler o cookie, mas o script ainda faz requisições em nome da pessoa.
