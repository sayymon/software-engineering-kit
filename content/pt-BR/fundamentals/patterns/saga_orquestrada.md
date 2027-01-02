---
id: saga_orquestrada
tipo: padrao
nome: SAGA Orquestrada
aliases:
  - Saga Orchestration
descricao: Coordena uma transação de negócio que cruza serviços como uma sequência de transações locais, comandada por um orquestrador central. Cada passo que falha dispara transações compensatórias nos passos anteriores.
fonte_ids:
  - ms_saga
  - azure_saga
  - book_richardson
exemplo: Um orquestrador executa criar pedido, reservar estoque e cobrar, e chama cancelar reserva se a cobrança falhar.
quando_usar:
  - Fluxos de negócio com vários serviços e regras de compensação claras
  - Processos longos que precisam de visibilidade de estado e auditoria
  - Equipes que preferem um ponto único de decisão do fluxo
quando_evitar:
  - Operações dentro de um único banco, em que uma transação local basta
  - Fluxos simples de dois passos sem necessidade de compensação
status: publicado
categorias:
  - "[[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]"
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[filas_jobs_background|Filas e jobs em background]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Com Database per Service não existe transação ACID entre serviços, e uma operação como criar pedido, reservar estoque e cobrar precisa terminar consistente ou ser desfeita.
tradeoffs:
  - "Ganha: fluxo explícito, fácil de testar e observar; paga: o orquestrador vira ponto de falha e de operação"
  - "Ganha: sem dependências cíclicas entre serviços; paga: lógica de compensação para cada passo"
consequencias:
  - "Isolamento ausente: leituras intermediárias exigem contramedidas semânticas"
  - Passos e compensações precisam ser idempotentes
  - "A compensação também pode falhar, e precisa de nova tentativa e de alerta"
sinais:
  compensa:
    - "O processo atravessa mais de um serviço, com vários passos e exceções"
    - "É preciso responder em que passo cada pedido está"
    - "A falha de um passo exige desfazer os anteriores em ordem"
  nao_compensa:
    - "Tudo cabe numa transação do mesmo banco"
    - "São dois passos e o segundo sempre pode ser repetido até dar certo"
padroes:
  - "[[database_per_service|Database per Service]]"
  - "[[inbox_idempotent_consumer|Idempotência]]"
  - "[[microservices|Microservices]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
  - "[[state|State (GoF)]]"
  - "[[transactional_outbox|Transactional Outbox]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[rastrear_entregas_e_frotas|Logística (média empresa)]]"
  - "[[operacao_de_loja_virtual|Operação de loja virtual]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# SAGA Orquestrada
<!-- padrao:gen -->

## A ideia
Uma compra passa por três serviços, e não dá para desfazer os três com um comando só. Um coordenador chama cada passo e, se um falhar, chama o que desfaz os anteriores.

```mermaid
flowchart TD
  A["1. Criar pedido pendente"]:::base --> B["2. Reservar estoque"]:::base --> C["3. Cobrar"]:::foco --> D["4. Confirmar pedido"]:::bom
  B -. "falhou" .-> X["Cancelar o pedido"]:::ruim
  C -. "falhou" .-> Y["Liberar a reserva"]:::ruim --> X
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

| Passo | Ação | Se um passo seguinte falhar |
|---|---|---|
| 1 | Criar o pedido como pendente | Cancelar o pedido |
| 2 | Reservar o estoque | Liberar a reserva |
| 3 | Cobrar | Ponto sem volta: daqui em diante só se avança |
| 4 | Confirmar o pedido | Não desfaz: repete até dar certo |

Desfazer não apaga o passado. É uma ação nova, com efeito contrário: o estorno aparece no extrato ao lado da cobrança.

## Erros comuns
- Deixar o passo que não se desfaz no meio. Ponha depois dele só o que pode ser repetido até dar certo.
- Não planejar a falha de quem desfaz. Precisa haver nova tentativa e, no fim, alerta para uma pessoa.
- Mostrar o estado intermediário como se fosse final. Use "pendente".
- Guardar o andamento só na memória do coordenador. Se ele cair, ninguém sabe onde parou.

## Orquestrada ou coreografada?
- **Orquestrada:** um coordenador manda. O fluxo fica num lugar só. Melhor com muitos passos ou exceções.
- **[[saga_coreografada|Coreografada]]:** cada serviço reage ao evento do anterior. Serve a poucos passos; cresce mal, porque ninguém enxerga o todo.

## Para quem já tem experiência
- Outra transação pode ler o dado entre dois passos. Marque o registro como em andamento, releia antes de gravar ou reordene os passos.
- Passos e compensações recebem a mesma chave de idempotência em toda repetição.
- O coordenador decide a ordem. Regra de negócio continua no serviço dono.
- Antes de tudo, pergunte se os dois serviços não deveriam ser um.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Evita:** [[saga_sem_idempotencia|Saga sem idempotência]]
