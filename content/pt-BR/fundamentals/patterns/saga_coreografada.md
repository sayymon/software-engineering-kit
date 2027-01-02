---
id: saga_coreografada
tipo: padrao
nome: SAGA Coreografada
aliases:
  - Saga Choreography
descricao: Cada serviço reage a eventos dos outros e publica os próprios eventos, sem coordenador. A saga avança por reação em cadeia e as compensações também são disparadas por eventos de falha.
fonte_ids:
  - ms_saga
  - azure_saga
  - fowler_event_driven
exemplo: O serviço de pedidos publica PedidoCriado, o de estoque reserva e publica EstoqueReservado, e o de pagamentos reage a esse evento.
quando_usar:
  - Fluxos curtos com poucos participantes (até 3 ou 4 serviços)
  - Arquiteturas já orientadas a eventos
  - Equipes autônomas que não querem depender de um componente central
quando_evitar:
  - Fluxos longos com muitas ramificações, em que o caminho fica difícil de seguir
  - Processos que exigem auditoria centralizada do estado
status: publicado
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Uma transação distribuída precisa terminar consistente sem introduzir um orquestrador central como ponto único de acoplamento.
tradeoffs:
  - "Ganha: baixo acoplamento e sem ponto único; paga: o fluxo fica implícito e difícil de depurar"
  - "Ganha: implementação simples para poucos passos; paga: risco de dependência cíclica entre serviços"
consequencias:
  - Observabilidade com correlation id vira requisito
  - Mudar o fluxo exige alterar vários serviços
sinais:
  compensa:
    - "O processo tem poucos passos e cada serviço sabe o que fazer"
    - "Os times querem evoluir sem um ponto central"
  nao_compensa:
    - "Ninguém consegue dizer em que passo está um pedido"
    - "Um serviço precisa conhecer eventos de quase todos os outros"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[event_sourcing|Event Sourcing]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[transactional_outbox|Transactional Outbox]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[integrar_loja_fisica_e_online|Varejo omnichannel (média empresa)]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# SAGA Coreografada
<!-- padrao:gen -->

## A ideia
Ninguém manda. Cada serviço faz a sua parte quando ouve o aviso do anterior, como dançarinos que conhecem a coreografia.

```mermaid
flowchart TD
  A["Pedidos cria o pedido pendente"]:::base -- "pedido criado" --> B["Estoque reserva"]:::base
  B -- "estoque reservado" --> C["Pagamentos cobra"]:::foco
  C -- "pagamento aprovado" --> D["Pedidos confirma"]:::bom
  C -. "pagamento recusado" .-> X["Estoque libera a reserva e Pedidos cancela"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O desfazer também é aviso. Estoque e Pedidos ouvem "pagamento recusado", e cada um desfaz a sua parte.

## Erros comuns
- Não desenhar o fluxo em lugar nenhum. Ele fica espalhado no código de vários serviços, e só aparece observando o sistema no ar.
- Crescer sem parar. Quando cada serviço precisa ouvir quase todos, passe para a [[saga_orquestrada|SAGA Orquestrada]].
- Serviços que esperam um pelo outro em círculo.
- Gravar e publicar em separado. Use [[transactional_outbox|Transactional Outbox]].

## Coreografada ou orquestrada?
Comece por uma pergunta: **alguém vai querer saber em que passo está este pedido?** Se sim, a orquestrada já responde. Se o processo tem dois ou três passos e quase não muda, a coreografada é mais simples.

## Para quem já tem experiência
- Um identificador que acompanha o pedido em todos os avisos é obrigatório. Monte com ele uma visão do andamento.
- Detecte o que parou: se o próximo aviso não chega no prazo, alguém precisa saber.
- Outras operações enxergam o estado intermediário. Use "pendente" e releia antes de gravar.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Evita:** [[saga_sem_idempotencia|Saga sem idempotência]]
