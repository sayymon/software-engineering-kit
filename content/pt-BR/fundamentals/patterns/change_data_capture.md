---
id: change_data_capture
tipo: padrao
nome: Change Data Capture
aliases:
  - CDC
  - Transaction Log Tailing
descricao: Lê o log de transações do banco (binlog, WAL) e publica cada mudança como evento, sem alterar a aplicação. Alimenta réplicas, caches, índices de busca e outros serviços.
fonte_ids:
  - ms_log_tailing
  - book_richardson
  - debezium_faq
exemplo: Um conector lê o log de transações do banco e publica cada alteração da tabela de clientes em um tópico.
quando_usar:
  - Publicar eventos de uma tabela outbox sem polling
  - Replicar dados para busca, cache ou data lake em quase tempo real
  - Migrar sistemas legados sem tocar no código original
quando_evitar:
  - Quando o banco ou o provedor não expõe o log de transações
  - Volumes pequenos em que um job periódico basta
status: publicado
fontes:
  - id: ms_log_tailing
    tipo: artigo
    titulo: "Pattern: Transaction log tailing (microservices.io)"
    link: https://microservices.io/patterns/data/transaction-log-tailing.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: debezium_faq
    tipo: artigo
    titulo: "Debezium FAQ"
    link: https://debezium.io/documentation/faq/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[captura_mudancas_event_store|Captura de mudanças (CDC)]]"
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[warehouse_lakehouse|Data warehouse e lakehouse]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Manter outros sistemas sincronizados com o banco por polling ou dual write é lento, frágil e pode perder mudanças.
tradeoffs:
  - "Ganha: baixa latência e zero mudança na aplicação; paga: acoplamento ao formato de log do banco"
  - "Ganha: captura de todas as mudanças, inclusive de outros escritores; paga: operação de conectores e de esquema evolutivo"
consequencias:
  - Mudanças de esquema precisam de estratégia de compatibilidade nos consumidores
  - "Depois de uma falha, eventos podem se repetir, e o consumidor precisa aceitar repetição"
  - O atraso de replicação vira métrica de produção
sinais:
  compensa:
    - "Outro sistema precisa do dado e o de origem não pode ser alterado"
    - "A cópia noturna já não atende o atraso aceito"
    - "A comparação entre sistemas acha mudanças perdidas"
  nao_compensa:
    - "A cópia diária basta"
    - "O consumidor precisa da intenção de negócio, e não da linha que mudou"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[cqrs|CQRS]]"
  - "[[database_per_service|Database per Service]]"
  - "[[event_sourcing|Event Sourcing]]"
  - "[[strangler_fig|Strangler Fig]]"
  - "[[transactional_outbox|Transactional Outbox]]"
casosDeUso:
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Change Data Capture
<!-- padrao:gen -->

## A ideia
O banco anota toda mudança num diário interno antes de confirmar. Um leitor acompanha esse diário e avisa os outros sistemas, sem ninguém mexer na aplicação.

```mermaid
flowchart TD
  A["Aplicação muda a cidade do cliente"]:::base --> B[("Banco")]:::base --> D["Diário de mudanças"]:::foco
  D --> L["Leitor do diário"]:::foco
  L --> S["Índice de busca"]:::bom
  L --> C["Cache"]:::bom
  L --> O["Outro serviço"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O evento diz **o que** mudou, de Recife para Olinda, e não **por quê**. Foi mudança de endereço ou correção de cadastro?

## Erros comuns
- Supor que cada mudança chega uma vez só. Depois de uma queda, o leitor recomeça de um ponto anterior e repete eventos.
- Publicar a tabela como ela é e transformar cada coluna em contrato com outros times.
- Esquecer o leitor parado. O banco pode guardar o diário até ele voltar, e o disco enche.
- Não planejar a carga inicial: o diário só tem o que aconteceu depois que alguém começou a guardar.

## Para quem já tem experiência
- Quem consome trata repetição: [[inbox_idempotent_consumer|Idempotência]].
- Para eventos com significado de negócio, leia uma tabela de saída, e não as tabelas do domínio: [[transactional_outbox|Transactional Outbox]].
- Alerte pelo atraso do leitor e pelo tamanho do diário retido no banco.

## Não confunda com Event Sourcing
Aqui o banco guarda o estado atual, e o diário é detalhe dele. No [[event_sourcing|Event Sourcing]], os eventos são o dado principal.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
