---
id: sla
tipo: abordagem
nome: "SLA"
glossario: true
aliases:
  - "acordo de nível de serviço"
  - "service level agreement"
descricao: "Promessa feita ao cliente sobre a qualidade do serviço, com uma consequência se ela não for cumprida."
exemplo: "O contrato promete 99,5% de disponibilidade no mês e um desconto na fatura se o serviço ficar abaixo disso."
quando_usar:
  - "Ao vender ou contratar um serviço de que outros dependem"
  - "Ao combinar o que acontece quando o serviço falha"
quando_evitar:
  - "Para metas internas do time, que são objetivos (SLO)"
  - "Para prometer um número que nunca foi medido"
status: rascunho
publico: false
fonte_ids:
  - sre_slo
fontes:
  - id: sre_slo
    tipo: livro
    titulo: "Site Reliability Engineering, Service Level Objectives"
    link: https://sre.google/sre-book/service-level-objectives/
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - confiabilidade
---
# SLA
## Três siglas
- **SLI:** a medida. Por exemplo, a parte dos pedidos que deu certo.
- **SLO:** a meta interna para essa medida.
- **SLA:** a promessa ao cliente, com consequência.

A meta interna deve ser mais exigente do que a promessa. Assim o time percebe o problema antes de descumprir o contrato.

## Antes de assinar
1. Meça o serviço por alguns meses.
2. Defina o que conta como falha e o que fica de fora.
3. Combine como o número será medido e por quem.

Relacionado: [[tec_slo_sli|SLO e SLI]] e [[tec_error_budget|Orçamento de erro]].
