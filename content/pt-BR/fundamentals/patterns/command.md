---
id: command
tipo: padrao
nome: Command
aliases:
  - Comando
descricao: Encapsula um pedido como um objeto, permitindo parametrizar clientes, enfileirar, registrar e desfazer operações.
fonte_ids:
  - gof_command
  - book_gof
exemplo: Num editor, aplicar negrito vira um objeto com o trecho e a ação, o que permite guardar no histórico e desfazer.
quando_usar:
  - Desfazer e refazer, filas de tarefas e macros
  - Registro e reprodução de ações (event log)
  - Desacoplar a interface do executor
quando_evitar:
  - Chamadas simples sem necessidade de histórico ou fila
  - Quando funções de primeira classe resolvem sem objetos de comando
status: publicado
fontes:
  - id: gof_command
    tipo: artigo
    titulo: Command (refactoring.guru)
    link: https://refactoring.guru/design-patterns/command
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[estado_dados_cliente|Estado e dados no cliente]]"
  - "[[filas_jobs_background|Filas e jobs em background]]"
familia: gof
subfamilia: Comportamental
problema: Quem dispara uma ação não deve conhecer quem a executa, e ações precisam ser filas, histórico ou desfazer.
tradeoffs:
  - "Ganha: ações como dados, com fila, log e undo; paga: uma classe ou estrutura por comando"
  - "Ganha: desacoplamento entre emissor e executor; paga: aumenta o número de objetos pequenos"
consequencias:
  - Os comandos do CQRS seguem a mesma ideia
  - Job queues serializam comandos para execução assíncrona
padroes:
  - "[[chain_of_responsibility|Chain of Responsibility (GoF)]]"
  - "[[cqrs|CQRS]]"
  - "[[mediator|Mediator (GoF)]]"
  - "[[memento|Memento (GoF)]]"
  - "[[observer|Observer (GoF)]]"
  - "[[strategy|Strategy (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Command
<!-- padrao:gen -->

## A ideia
É a comanda do restaurante. O pedido vira um papel: dá para pôr na fila, guardar, repetir ou cancelar.

```mermaid
flowchart TD
  B["Botão: aplicar desconto"]:::base --> C["Pedido anotado: desconto de 10 no item 7"]:::foco
  C --> E["Executa agora ou depois"]:::bom
  C --> H["Entra no histórico"]:::bom
  H --> U["Desfazer: tira o desconto"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Quem aperta o botão não sabe quem executa, nem quando.

## Erros comuns
- Criar a classe quando uma função basta. Sem fila, histórico ou desfazer, chame direto.
- Guardar na fila o objeto inteiro. Guarde o identificador e busque o dado atual ao executar.
- Supor que tudo se desfaz. E-mail enviado não volta; planeje uma compensação.
- Executar duas vezes sem perceber. Em fila, a repetição acontece. Veja [[inbox_idempotent_consumer|Inbox]].

## Desfazer: dois caminhos
- **Ação contrária:** gasta pouca memória, mas nem toda ação tem contrária.
- **Guardar o estado anterior:** funciona sempre que o estado cabe na memória. Veja [[memento|Memento (GoF)]].

## Qual escolher
- **Command:** transforma a ação em dado, para guardar ou adiar.
- **[[strategy|Strategy (GoF)]]:** jeitos diferentes de fazer a mesma coisa, agora.
- **[[observer|Observer (GoF)]]:** avisa que algo **já aconteceu**.

## Para quem já tem experiência
- Comando é ordem, e pode ser recusado. Evento é fato, e não pode. Misturar os dois confunde o desenho.
- Comando gravado atravessa versões do programa. Trate o formato como contrato.
- Autorize ao receber **e** confira de novo ao executar, se houver demora entre os dois.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
