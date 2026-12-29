---
id: ssrf
tipo: padrao
nome: Server-Side Request Forgery
descricao: Uma aplicação é induzida a realizar requisições para destinos que o usuário não deveria alcançar.
fonte_ids:
  - owasp_ssrf
  - owasp_top10
status: rascunho
publico: false
familia: distribuido-arquitetura
fontes:
  - id: owasp_ssrf
    tipo: artigo
    titulo: "OWASP SSRF Prevention"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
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
  - "[[ssrf|Server-Side Request Forgery]]"
---
# Server-Side Request Forgery

Restrinja destinos por allowlist e rede, valide resolução e proteja metadados. Considere redirecionamentos e mudanças de DNS. Não publique procedimentos de exploração.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: envia uma URL para a aplicação buscar"]:::ataque
  A1["Ataque: a aplicação resolve e segue a URL"]:::ataque
  A2["Ataque: alcança a rede interna ou o serviço de metadados"]:::ataque
  A3["Ataque: usa credenciais obtidas"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: validar esquema e destino contra lista de permitidos"):::defesa
  D0 -.-> A0
  D1("Defesa: conferir o IP resolvido e não seguir redirecionamentos sem revalidar"):::defesa
  D1 -.-> A1
  D2("Defesa: controle de saída e segmentação; metadados protegidos"):::defesa
  D2 -.-> A2
  D3("Defesa: identidade de serviço com escopo mínimo e alerta"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. envia uma URL para a aplicação buscar | validar esquema e destino contra lista de permitidos | [[input_validation|Validação de entradas]] |
| 2. a aplicação resolve e segue a URL | conferir o IP resolvido e não seguir redirecionamentos sem revalidar | [[input_validation|Validação de entradas]] |
| 3. alcança a rede interna ou o serviço de metadados | controle de saída e segmentação; metadados protegidos | [[least_privilege|Menor privilégio]] |
| 4. usa credenciais obtidas | identidade de serviço com escopo mínimo e alerta | [[least_privilege|Menor privilégio]], [[security_logging_monitoring|Logging e monitoramento de segurança]] |

## O que a defesa não cobre
Lista de bloqueio de IPs falha com mudança de DNS e formatos alternativos de endereço.
