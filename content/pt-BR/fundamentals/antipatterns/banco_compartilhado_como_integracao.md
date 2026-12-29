---
id: banco_compartilhado_como_integracao
tipo: antipadrao
nome: "Banco compartilhado como integração"
descricao: "Vários sistemas leem e gravam as mesmas tabelas, e o esquema vira o contrato entre eles."
exemplo: "O relatório do financeiro lê a tabela de pedidos direto. Renomear uma coluna quebra o fechamento do mês."
sintomas:
  - "Ninguém sabe quem usa uma coluna antes de mudá-la"
  - "Uma consulta pesada de um sistema deixa outro lento"
  - "A mesma regra está escrita em mais de um sistema"
causas:
  - "É o jeito mais rápido de integrar no primeiro dia"
  - "Falta de uma interface para o dado que o outro precisa"
consequencias:
  - "Mudança de esquema depende de combinar com todos"
  - "Um sistema interfere na operação do outro"
  - "Regra de negócio contornada por escrita direta"
saida:
  - "Levantar quem lê e quem grava cada tabela"
  - "Escolher um dono para cada dado e fechar a escrita dos outros"
  - "Oferecer interface, evento ou cópia de leitura para quem consome"
  - "Retirar os acessos diretos um a um, com prazo"
corrigidoPor:
  - "[[database_per_service|Database per Service]]"
  - "[[bounded_context|Contexto delimitado]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
status: rascunho
publico: false
fonte_ids:
  - ms_banco_compartilhado
  - fowler_integration_database
fontes:
  - id: ms_banco_compartilhado
    tipo: artigo
    titulo: "Pattern: Shared database (microservices.io)"
    link: https://microservices.io/patterns/data/shared-database.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
  - id: fowler_integration_database
    tipo: artigo
    titulo: "Integration Database (Martin Fowler)"
    link: https://martinfowler.com/bliki/IntegrationDatabase.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - antipadrao
---
