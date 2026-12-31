---
id: database_per_service
tipo: padrao
nome: Database per Service
aliases:
  - Banco por serviço
descricao: Cada microsserviço é dono exclusivo do seu esquema de dados e só o expõe por API ou eventos. Nenhum outro serviço acessa as tabelas diretamente.
fonte_ids:
  - ms_db_per_service
  - aws_pg_db_per_service
  - fowler_microservices
exemplo: O serviço de catálogo usa um banco de documentos e o de pagamentos usa um relacional, e nenhum lê o banco do outro.
quando_usar:
  - Microsserviços que precisam de autonomia de deploy e de escolha de tecnologia de dados
  - Domínios com requisitos de armazenamento diferentes por contexto
  - Migração de monolito com bounded contexts claros
quando_evitar:
  - Sistemas pequenos com um único time, em que um banco só é mais simples
  - Relatórios que dependem de joins entre domínios sem uma estratégia de dados analíticos
status: rascunho
fontes:
  - id: aws_pg_db_per_service
    tipo: artigo
    titulo: Database-per-service pattern (AWS Prescriptive Guidance)
    link: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/database-per-service.html
    status_revisao: revisada
    proxima_revisao: 2027-11-22
categorias:
  - "[[banco_relacional|Banco relacional]]"
  - "[[banco_documentos|Banco de documentos]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Um banco compartilhado acopla serviços pelo esquema, impede deploy e escala independentes e transforma toda mudança de tabela em coordenação entre times.
tradeoffs:
  - "Ganha: autonomia e baixo acoplamento; paga: sem joins nem transações entre serviços"
  - "Ganha: tecnologia certa por contexto; paga: mais bancos para operar e proteger"
consequencias:
  - Consultas entre serviços viram composição de APIs, CQRS ou replicação por eventos
  - Consistência entre serviços usa Saga e Outbox
sinais:
  compensa:
    - "Mudar uma tabela exige combinar com outros times"
    - "A consulta de um serviço deixa outro lento"
    - "Os serviços já são publicados em separado"
  nao_compensa:
    - "As operações mais comuns precisam alterar os dois lados juntos"
    - "Relatórios que cruzam tudo são o uso principal e não há onde montá-los"
padroes:
  - "[[cache_aside|Cache-aside]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[cqrs|CQRS]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
  - "[[microservices|Microservices]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[sharding|Sharding]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
variacoes:
  - arq-escolha-dados
notaCompleta: []
dataVerificacao: 2026-11-22
tags:
  - padrao
---
# Database per Service
<!-- padrao:gen -->

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
