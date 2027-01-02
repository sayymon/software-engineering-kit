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
status: publicado
fonte_ids:
  - ms_banco_compartilhado
  - fowler_integration_database
fontes:
  - id: ms_banco_compartilhado
    tipo: artigo
    titulo: "Pattern: Shared database (microservices.io)"
    link: https://microservices.io/patterns/data/shared-database.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: fowler_integration_database
    tipo: artigo
    titulo: "Integration Database (Martin Fowler)"
    link: https://martinfowler.com/bliki/IntegrationDatabase.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - antipadrao
---
# Banco compartilhado como integração

## A ideia
Três famílias dividem a mesma geladeira. Ninguém sabe de quem é o quê, e mudar uma prateleira vira reunião. Aqui, a geladeira é o banco: **as tabelas viram o combinado entre os sistemas**, sem ninguém ter combinado.

```mermaid
flowchart TD
  P["Pedidos"]:::base --> B["A mesma tabela"]:::ruim
  F["Financeiro"]:::base --> B
  E["Estoque"]:::base --> B
  B --> Q["Renomear uma coluna quebra os outros"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A saída é dar **um dono** a cada dado. Os outros pedem a ele, ou recebem uma cópia.

## Para quem já tem experiência
- Comece fechando a **escrita**. Leitura direta incomoda; escrita direta corrompe.
- O registro de acessos do banco mostra quem usa cada tabela. Confie nele, e não na lista que as pessoas lembram.
- Uma visão com contrato é um bom degrau: libera a tabela para mudar enquanto os consumidores migram.
- Um banco dividido por módulos do **mesmo** sistema, com um time, não é este problema.

## Próximo passo
Vai separar os dados? Veja [[database_per_service|Database per Service]].
