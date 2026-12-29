---
id: secrets_management
tipo: padrao
nome: Gestão de segredos
descricao: Controla criação, armazenamento, distribuição, rotação e revogação de credenciais.
fonte_ids:
  - owasp_secrets
status: rascunho
publico: false
familia: distribuido-arquitetura
tradeoffs:
  - "Ganha: segredo fora do código e com troca rápida; paga: mais um serviço essencial para operar"
  - "Ganha: registro de quem leu cada segredo; paga: a aplicação depende dele para subir"
sinais:
  compensa:
    - "Senhas aparecem no repositório ou em mensagens"
    - "Trocar uma senha exige publicar vários sistemas"
  nao_compensa:
    - "Um só ambiente, com identidade gerenciada, já dispensa senhas"
dataVerificacao: 2026-11-28
tags:
  - categoria:defesa
  - seguranca
padroes:
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
notaCompleta:
  - "[[secrets_management|Gestão de segredos]]"
---
# Gestão de segredos

Reduz exposição e persistência de credenciais. Use cofres e rotação compatíveis com o ciclo de vida. Não registre segredos em código, logs ou artefatos. A rotação não corrige permissões excessivas.

**Escopo:** esta é uma seleção curada para decisões de engenharia e para o fluxo [[seguranca|Segurança]]. Ela não é um inventário exaustivo.

## Mapa de ataque e defesa
A linha cheia é o caminho do ataque. A linha tracejada aponta onde cada defesa interrompe ou detecta.
```mermaid
flowchart TD
  A0["Ataque: uma chave vai para código, imagem, log ou frontend"]:::ataque
  A1["Ataque: a chave é publicada no repositório"]:::ataque
  A2["Ataque: alguém encontra e usa a chave"]:::ataque
  A3["Ataque: consome recursos ou acessa dados"]:::ataque
  A0 --> A1 --> A2 --> A3
  D0("Defesa: cofre de segredos e variáveis em tempo de execução"):::defesa
  D0 -.-> A0
  D1("Defesa: varredura antes do commit e no push"):::defesa
  D1 -.-> A1
  D2("Defesa: chave com escopo mínimo, curta e separada por ambiente"):::defesa
  D2 -.-> A2
  D3("Defesa: alerta de uso e de custo, revogação e rotação"):::defesa
  D3 -.-> A3
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef ataque fill:#fde8e8,stroke:#b42318,color:#1f1f1f
  classDef defesa fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f,stroke-dasharray: 4 2
```

| Etapa do ataque | Defesa | Fundamento |
| --- | --- | --- |
| 1. uma chave vai para código, imagem, log ou frontend | cofre de segredos e variáveis em tempo de execução | [[secrets_management|Gestão de segredos]] |
| 2. a chave é publicada no repositório | varredura antes do commit e no push | [[security_testing|Testes de segurança]] |
| 3. alguém encontra e usa a chave | chave com escopo mínimo, curta e separada por ambiente | [[least_privilege|Menor privilégio]] |
| 4. consome recursos ou acessa dados | alerta de uso e de custo, revogação e rotação | [[security_logging_monitoring|Logging e monitoramento de segurança]], [[incident_response|Resposta a incidentes]] |

## O que a defesa não cobre
Apagar o commit não desfaz o vazamento: revogue a chave.
