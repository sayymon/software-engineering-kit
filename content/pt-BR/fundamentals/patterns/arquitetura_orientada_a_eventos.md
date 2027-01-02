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
  - azure_event_driven_style
exemplo: Pedido pago publica PedidoPago e estoque, e-mail, faturamento e analytics reagem cada um no seu ritmo.
quando_usar:
  - Sistemas com muitos consumidores independentes do mesmo fato de negócio
  - Processamento assíncrono e picos de carga
  - Integração entre domínios com autonomia de times
quando_evitar:
  - Fluxos que exigem resposta imediata e consistência forte
  - Equipes sem observabilidade para rastrear fluxos assíncronos
status: publicado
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
  - Um identificador que acompanha o pedido em todos os eventos passa a ser obrigatório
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
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Arquitetura Orientada a Eventos
<!-- padrao:gen -->

## A ideia
Um serviço conta o que aconteceu, e quem se interessa reage no seu tempo. Ninguém fica esperando na linha.

```mermaid
flowchart TD
  P["A pessoa paga o pedido"]:::base --> S["Pedidos responde na hora: recebido"]:::bom
  S --> E["Evento: pedido pago"]:::foco
  E --> A["Estoque separa, em segundos"]:::base
  E --> B["E-mail avisa, em minutos"]:::base
  E --> C["Relatórios somam, à noite"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O preço: por um tempo, as partes discordam. O pedido já está pago, e o estoque ainda não sabe.

## Se você está começando
Não precisa ser tudo ou nada. Comece por uma tarefa que a pessoa não precisa esperar, como enviar o recibo. O resto continua com chamada direta.

## Duas formas de organizar
- **Cada um reage.** O evento vai para todos, e cada serviço decide o que fazer. Boa para reações independentes. O cuidado: ninguém enxerga o todo. Veja [[publish_subscribe|Publish-Subscribe]].
- **Alguém coordena.** Um coordenador manda cada passo. Boa para processo com falhas e desfazer. O cuidado: ele vira peça crítica. Veja [[saga_orquestrada|SAGA Orquestrada]].

## Erros comuns
- Ordem disfarçada de evento. "Enviar e-mail" é ordem; "pedido pago" é fato.
- Mostrar "concluído" na tela quando ainda falta processar.
- Começar sem conseguir seguir um pedido de ponta a ponta.
- Gravar no banco e publicar em separado. Use [[transactional_outbox|Transactional Outbox]].

## Para quem já tem experiência
- "Orientado a eventos" mistura coisas diferentes: avisar, [[event_carried_state_transfer|levar os dados]], [[event_sourcing|guardar a história]] e [[cqrs|separar leitura]]. Diga qual delas você quer.
- O formato do evento é contrato público. Mudança compatível por padrão, e versão nova quando quebrar.
- Trate repetição, ordem trocada e mensagem que nunca dá certo desde o primeiro consumidor.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
