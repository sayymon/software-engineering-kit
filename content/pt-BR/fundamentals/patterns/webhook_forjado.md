---
id: webhook_forjado
tipo: padrao
nome: Webhook forjado ou repetido
descricao: Um receptor de eventos aceita chamada falsa ou repetida como se viesse do emissor legítimo.
fonte_ids:
  - gh_webhooks
status: rascunho
familia: distribuido-arquitetura
fontes:
  - id: gh_webhooks
    tipo: artigo
    titulo: "GitHub: validating webhook deliveries"
    link: https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
    status_revisao: pendente
    proxima_revisao: 2027-11-29
dataVerificacao: 2026-11-29
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[input_validation|Validação de entradas]]"
---
# Webhook forjado ou repetido

Um receptor de eventos aceita chamada falsa ou repetida como se viesse do emissor legítimo. Esta nota é defensiva e não traz procedimentos de exploração.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: descobre a URL do webhook"]:::ataque
  A1["Ataque: envia um evento falso"]:::ataque
  A2["Ataque: reenvia um evento verdadeiro"]:::ataque
  A3["Ataque: inunda o endpoint"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: HTTPS e não depender de URL secreta"):::defesa
  D0 -.-> A0
  D1("Defesa: verificar a assinatura HMAC sobre o corpo bruto, em tempo constante"):::defesa
  D1 -.-> A1
  D2("Defesa: janela de tempo quando o emissor assina o horário, e idempotência pelo id da entrega"):::defesa
  D2 -.-> A2
  D3("Defesa: limite de taxa, tamanho máximo e processamento em fila"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. descobre a URL do webhook | HTTPS e não depender de URL secreta | [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]] |
| 2. envia um evento falso | verificar a assinatura HMAC sobre o corpo bruto, em tempo constante | [[secrets_management|Gestão de segredos]] |
| 3. reenvia um evento verdadeiro | janela de tempo quando o emissor assina o horário, e idempotência pelo id da entrega | [[inbox_idempotent_consumer|Inbox e Idempotent Consumer]] |
| 4. inunda o endpoint | limite de taxa, tamanho máximo e processamento em fila | [[rate_limiting|Rate Limiting]] |

## O que a defesa não cobre
Se o segredo vazar, a assinatura não protege: rotacione.
