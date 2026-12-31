---
id: desserializacao
tipo: padrao
nome: Desserialização e interpretação insegura
descricao: Dados não confiáveis são reconstruídos como objetos ou interpretados como instruções, levando a execução ou abuso.
fonte_ids:
- owasp_deser
status: rascunho
familia: distribuido-arquitetura
fontes:
- id: owasp_deser
  tipo: artigo
  titulo: OWASP Deserialization
  link: https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
  status_revisao: pendente
  proxima_revisao: '2027-11-30'
dataVerificacao: '2026-11-30'
tags:
- categoria:ataque
- seguranca
padroes:
- '[[input_validation|Validação de entradas]]'
- '[[least_privilege|Menor privilégio]]'
- '[[dependency_supply_chain_security|Segurança de dependências e supply chain]]'
---
# Desserialização e interpretação insegura
## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.

```mermaid
flowchart TD
  A0["Ataque: envia dado serializado ou expressão preparada"]:::ataque
  A1["Ataque: a aplicação ou uma biblioteca reconstrói tipos arbitrários ou avalia o conteúdo"]:::ataque
  A2["Ataque: código é executado no processo"]:::ataque
  A3["Ataque: o acesso se espalha"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: aceitar só formatos de dados simples e validar por esquema"):::defesa
  D0 -.-> A0
  D1("Defesa: desligar tipos dinâmicos e avaliação de expressões; permitir tipos por lista"):::defesa
  D1 -.-> A1
  D2("Defesa: processo com menor privilégio e controle de saída"):::defesa
  D2 -.-> A2
  D3("Defesa: detecção de comportamento anômalo e atualização da biblioteca afetada"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. envia dado serializado ou expressão preparada | aceitar só formatos de dados simples e validar por esquema | [[input_validation|Validação de entradas]] |
| 2. a aplicação ou uma biblioteca reconstrói tipos arbitrários ou avalia o conteúdo | desligar tipos dinâmicos e avaliação de expressões; permitir tipos por lista | [[input_validation|Validação de entradas]], [[security_misconfiguration|Configuração insegura]] |
| 3. código é executado no processo | processo com menor privilégio e controle de saída | [[least_privilege|Menor privilégio]], [[defense_in_depth|Defesa em profundidade]] |
| 4. o acesso se espalha | detecção de comportamento anômalo e atualização da biblioteca afetada | [[security_logging_monitoring|Logging e monitoramento de segurança]], [[dependency_supply_chain_security|Segurança de dependências e supply chain]] |

## O que a defesa não cobre
Validar o formato não protege quando a falha está dentro da biblioteca que processa o dado: é preciso atualizá-la.
