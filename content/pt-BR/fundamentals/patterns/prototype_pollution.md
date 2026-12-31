---
id: prototype_pollution
tipo: padrao
nome: Poluição de protótipo
descricao: Entrada controlada altera o protótipo compartilhado de objetos e muda o comportamento da aplicação.
fonte_ids:
- owasp_proto
status: rascunho
familia: distribuido-arquitetura
fontes:
- id: owasp_proto
  tipo: artigo
  titulo: OWASP Prototype Pollution Prevention
  link: https://cheatsheetseries.owasp.org/cheatsheets/Prototype_Pollution_Prevention_Cheat_Sheet.html
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
dataVerificacao: '2026-11-30'
tags:
- categoria:ataque
- seguranca
padroes:
- '[[input_validation|Validação de entradas]]'
- '[[dependency_supply_chain_security|Segurança de dependências e supply chain]]'
---
# Poluição de protótipo
## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.

```mermaid
flowchart TD
  A0["Ataque: envia estrutura com chaves que alcançam o protótipo"]:::ataque
  A1["Ataque: uma mesclagem ou atribuição profunda copia as chaves"]:::ataque
  A2["Ataque: propriedades herdadas mudam decisões ou execução"]:::ataque
  A0 --> A1 --> A2
  D0("Defesa: validar por esquema e rejeitar chaves não previstas"):::defesa
  D0 -.-> A0
  D1("Defesa: usar estruturas sem protótipo e mesclagem segura; manter a biblioteca atualizada"):::defesa
  D1 -.-> A1
  D2("Defesa: não decidir segurança por propriedade herdada; negar por padrão"):::defesa
  D2 -.-> A2
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. envia estrutura com chaves que alcançam o protótipo | validar por esquema e rejeitar chaves não previstas | [[input_validation|Validação de entradas]] |
| 2. uma mesclagem ou atribuição profunda copia as chaves | usar estruturas sem protótipo e mesclagem segura; manter a biblioteca atualizada | [[dependency_supply_chain_security|Segurança de dependências e supply chain]] |
| 3. propriedades herdadas mudam decisões ou execução | não decidir segurança por propriedade herdada; negar por padrão | [[fail_secure|Falhar fechado]], [[security_testing|Testes de segurança]] |

## O que a defesa não cobre
Atinge linguagens com herança por protótipo. Congelar protótipos pode quebrar bibliotecas.
