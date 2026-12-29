---
id: arquitetura_orientada_a_eventos
tipo: padrao
nome: Arquitetura Orientada a Eventos
aliases:
  - Event-Driven Architecture
  - EDA
descricao: Os componentes se comunicam produzindo e reagindo a eventos, em vez de chamadas diretas. Produtores e consumidores ficam desacoplados no tempo e no conhecimento mútuo.
fonte_ids:
  - fowler_event_driven
  - book_richardson
  - azure_patterns_index
exemplo: Pedido pago publica PedidoPago e estoque, e-mail, faturamento e analytics reagem cada um no seu ritmo.
quando_usar:
  - Sistemas com muitos consumidores independentes do mesmo fato de negócio
  - Processamento assíncrono e picos de carga
  - Integração entre domínios com autonomia de times
quando_evitar:
  - Fluxos que exigem resposta imediata e consistência forte
  - Equipes sem observabilidade para rastrear fluxos assíncronos
status: rascunho
publico: false
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[captura_mudancas_event_store|Captura de mudanças (CDC)]]"
  - "[[event_store|Event store]]"
familia: distribuido-arquitetura
subfamilia: Estilo arquitetural
problema: Integrações por chamadas síncronas em cadeia criam acoplamento, falhas em cascata e dificuldade de adicionar novos consumidores.
tradeoffs:
  - "Ganha: desacoplamento e extensibilidade; paga: fluxo implícito, depuração e testes mais difíceis"
  - "Ganha: absorção de picos e resiliência; paga: consistência eventual e tratamento de duplicatas e ordem"
consequencias:
  - Esquemas de evento viram contratos públicos e pedem schema registry
  - Correlation id e tracing distribuído passam a ser obrigatórios
sinais:
  compensa:
    - "Várias áreas reagem ao mesmo fato em tempos diferentes"
    - "A resposta ao usuário espera trabalho que poderia vir depois"
    - "Um serviço fora do ar não deveria parar os outros"
  nao_compensa:
    - "O usuário precisa do resultado final na mesma tela"
    - "O time ainda não consegue seguir um pedido de ponta a ponta no monitoramento"
padroes:
  - "[[backpressure|Backpressure]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[cqrs|CQRS]]"
  - "[[event_sourcing|Event Sourcing]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
  - "[[observer|Observer (GoF)]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[rastrear_entregas_e_frotas|Logística (média empresa)]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2026-11-22
tags:
  - padrao
---
# Arquitetura Orientada a Eventos
<!-- padrao:gen -->

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
