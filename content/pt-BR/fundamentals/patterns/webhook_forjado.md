---
id: webhook_forjado
tipo: padrao
nome: Webhook forjado ou repetido
descricao: Um receptor de eventos aceita chamada falsa ou repetida como se viesse do emissor legítimo.
exemplo: "Uma loja libera o produto quando recebe o aviso de pagamento. Alguém descobre o endereço e manda um aviso falso. Sem conferir a assinatura, a loja entrega."
problema: "O endereço que recebe eventos fica aberto na internet, e qualquer um pode chamá-lo."
quando_usar:
  - "O sistema recebe avisos de pagamento, entrega ou cadastro de outro serviço"
  - "Um aviso libera produto, acesso ou dinheiro"
  - "O mesmo aviso pode chegar mais de uma vez"
quando_evitar:
  - "Os dois sistemas conversam por um canal interno já autenticado nos dois lados"
tradeoffs:
  - "Ganha: assinatura barra o aviso falso; paga: um segredo por emissor para guardar e trocar"
  - "Ganha: tratar repetição evita entrega dupla; paga: guardar os identificadores já vistos"
fonte_ids:
  - gh_webhooks
  - owasp_webhook
status: publicado
familia: seguranca
fontes:
  - id: gh_webhooks
    tipo: artigo
    titulo: "GitHub: validating webhook deliveries"
    link: https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: owasp_webhook
    tipo: guia
    titulo: "OWASP Webhook Security Cheat Sheet"
    link: https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - categoria:ataque
  - seguranca
padroes:
  - "[[input_validation|Validação de entradas]]"
---
# Webhook forjado ou repetido
<!-- padrao:gen -->

## A ideia
O webhook é uma campainha: outro sistema toca quando algo acontece. Só que o botão fica na rua, e qualquer um pode apertar.

```mermaid
flowchart TD
  E["Chega: o pagamento foi aprovado"]:::base --> A{"A assinatura confere?"}:::foco
  A -- "não" --> R["Recusa"]:::ruim
  A -- "sim" --> J{"Este aviso já foi tratado?"}:::foco
  J -- "sim" --> I["Responde ok e ignora"]:::base
  J -- "não" --> P["Trata uma vez"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A assinatura é calculada com um segredo que só os dois lados conhecem. Ela prova quem mandou e que nada mudou no caminho.

## Erros comuns
- Contar com o endereço secreto. Ele aparece em registros e em telas de configuração.
- Calcular a assinatura depois que o framework já leu e remontou o conteúdo. Um espaço diferente muda tudo. Use o conteúdo **como chegou**.
- Comparar a assinatura com a igualdade comum. Use a comparação de tempo constante da sua linguagem.
- Entregar o produto de novo a cada aviso repetido. Quem envia repete de propósito quando não recebe resposta.
- Fazer todo o trabalho antes de responder. Confira, guarde na fila, responda rápido.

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

1. **Descobre a URL do webhook.** Defesa: HTTPS e não depender de URL secreta. Veja [[cryptography_at_rest_transit|Criptografia em trânsito e repouso]].
2. **Envia um evento falso.** Defesa: verificar a assinatura HMAC sobre o corpo bruto, em tempo constante. Veja [[secrets_management|Gestão de segredos]].
3. **Reenvia um evento verdadeiro.** Defesa: janela de tempo quando o emissor assina o horário, e idempotência pelo id da entrega. Veja [[inbox_idempotent_consumer|Inbox e Idempotent Consumer]].
4. **Inunda o endpoint.** Defesa: limite de taxa, tamanho máximo e processamento em fila. Veja [[rate_limiting|Rate Limiting]].

## O que a defesa não cobre
Se o segredo vazar, a assinatura não protege: rotacione.

## Para quem já tem experiência
- No aviso que move dinheiro, confirme o estado na API de quem enviou antes de agir.
- Os avisos podem chegar fora de ordem. Compare a versão ou a data antes de gravar por cima.
- Durante a troca do segredo, aceite o antigo e o novo por um período curto.
- Se é você quem **envia** para um endereço cadastrado pelo cliente, o risco é outro: [[ssrf|SSRF]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
