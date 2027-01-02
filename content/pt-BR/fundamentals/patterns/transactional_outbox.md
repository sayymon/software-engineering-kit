---
id: transactional_outbox
tipo: padrao
nome: Transactional Outbox
aliases:
  - Outbox Pattern
descricao: Grava a mudança de estado e o evento a publicar na mesma transação local do banco, em uma tabela outbox. Um relay lê essa tabela e publica no broker, o que garante que o evento sai se, e somente se, a transação foi confirmada.
fonte_ids:
  - ms_transactional_outbox
  - aws_pg_outbox
  - book_richardson
exemplo: Um serviço grava o pedido e o evento PedidoCriado na mesma transação, e um processo separado publica a linha da tabela de saída no broker.
quando_usar:
  - Serviço que persiste dados e precisa notificar outros serviços de forma confiável
  - Domínios em que perder um evento gera inconsistência financeira ou de estoque
  - Ambientes em que o broker não participa de transações XA
quando_evitar:
  - Quando perder um evento ocasional é aceitável
  - Quando o broker já oferece transações atômicas com o banco usado
status: publicado
fontes:
  - id: aws_pg_outbox
    tipo: artigo
    titulo: Transactional outbox pattern (AWS Prescriptive Guidance)
    link: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[captura_mudancas_event_store|Captura de mudanças (CDC)]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Um serviço precisa atualizar o banco e publicar um evento no broker. Sem transação distribuída, uma falha entre os dois passos deixa dado e evento inconsistentes (dual write).
tradeoffs:
  - "Ganha: entrega de evento sem dual write; paga: uma tabela extra e um relay para operar"
  - "Ganha: consistência eventual previsível; paga: entrega at-least-once, o consumidor precisa ser idempotente"
consequencias:
  - Os consumidores recebem eventos duplicados em falhas e precisam de Idempotent Consumer
  - A tabela outbox exige limpeza e monitoramento de atraso do relay
sinais:
  compensa:
    - "Perder um evento gera correção manual"
    - "O serviço grava no banco e publica na mesma operação"
    - "Já apareceram registros sem o evento correspondente"
  nao_compensa:
    - "Ninguém consome o evento para decidir algo"
    - "O consumidor pode ler o dado direto da fonte quando precisar"
padroes:
  - "[[change_data_capture|Change Data Capture]]"
  - "[[inbox_idempotent_consumer|Idempotência]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Transactional Outbox
<!-- padrao:gen -->

## A ideia
Você precisa salvar o pedido **e** avisar o estoque. Se o programa cair entre um e outro, sobra pedido sem aviso. A saída: grave o aviso no mesmo banco, na mesma transação. Ou ficam os dois, ou nenhum. Outro processo envia o aviso depois.

```mermaid
flowchart TD
  S["Serviço de pedidos"]:::base --> T
  subgraph T["Uma transação só"]
    P[("Tabela de pedidos")]:::bom
    O[("Tabela de saída: PedidoCriado")]:::foco
  end
  O -. "lê em ordem" .-> R["Processo de envio"]:::base --> M["Intermediário de mensagens"]:::base --> E["Serviço de estoque"]:::bom
  style T fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O processo de envio publica cada aviso e marca a linha como enviada.

## Erros comuns
- Achar que o aviso chega uma vez só. Se o envio cair depois de publicar e antes de marcar, publica de novo. Quem recebe precisa aceitar repetição: [[inbox_idempotent_consumer|Idempotência]].
- Publicar direto em um ponto do código e esquecer a tabela. Nada no banco avisa que faltou.
- Deixar a tabela crescer sem limpeza.
- Vários processos enviando ao mesmo tempo e trocando a ordem dos avisos do mesmo pedido.

## Como enviar
- **Consultar a tabela de tempos em tempos:** mais simples. Comece por aqui.
- **Ler o diário do banco**, com [[change_data_capture|Change Data Capture]]: menos atraso e menos carga, com mais uma peça para operar.

## Para quem já tem experiência
- Use o identificador do evento como chave para reconhecer repetição, e o do pedido como chave de ordenação.
- Alerte pela idade da linha mais antiga não enviada. Contar linhas engana quando o volume varia.
- O oposto é a [[escrita_dupla|Escrita dupla sem outbox]]: funciona no teste e falha na primeira queda.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Evita:** [[escrita_dupla|Escrita dupla sem outbox]]
