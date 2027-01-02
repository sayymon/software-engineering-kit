---
id: mediator
tipo: padrao
nome: Mediator
aliases:
  - Mediador
descricao: Centraliza a comunicação entre objetos em um mediador, que evita referências diretas entre eles e reduz o acoplamento.
fonte_ids:
  - gof_mediator
  - book_gof
exemplo: Em um formulário, o mediador habilita o botão Enviar quando todos os campos ficam válidos, e os campos não se referenciam.
quando_usar:
  - Interações complexas entre muitos componentes (formulários, chat, controle de tráfego)
  - Reduzir dependências diretas entre classes
  - Centralizar regras de coordenação
quando_evitar:
  - Poucos objetos com interações simples
  - Quando o mediador vira um deus-objeto
status: publicado
fontes:
  - id: gof_mediator
    tipo: artigo
    titulo: Mediator (refactoring.guru)
    link: https://refactoring.guru/design-patterns/mediator
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
  - "[[estado_dados_cliente|Estado e dados no cliente]]"
familia: gof
subfamilia: Comportamental
problema: Objetos que se referenciam entre si formam uma malha de dependências difícil de entender e de alterar.
tradeoffs:
  - "Ganha: componentes independentes e reutilizáveis; paga: o mediador concentra lógica e pode ficar grande"
  - "Ganha: coordenação em um único lugar; paga: ponto único de acoplamento do fluxo"
consequencias:
  - Bibliotecas que só entregam um comando a quem o trata usam o nome, mas não coordenam as partes
  - O controlador de uma tela costuma ter esse papel; um barramento de eventos não, porque só entrega e não decide
padroes:
  - "[[chain_of_responsibility|Chain of Responsibility (GoF)]]"
  - "[[command|Command (GoF)]]"
  - "[[facade|Facade (GoF)]]"
  - "[[observer|Observer (GoF)]]"
casosDeUso:
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Mediator
<!-- padrao:gen -->

## A ideia
É a torre de controle do aeroporto. Os aviões não combinam o pouso entre si: todos falam com a torre.

```mermaid
flowchart TD
  A["Campo: país"]:::base <--> M["Mediador do formulário"]:::foco
  B["Campo: estado"]:::base <--> M
  C["Botão: enviar"]:::base <--> M
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
```

Mudou o país? O mediador atualiza os estados e bloqueia o envio. Nenhum campo conhece o outro.

## Erros comuns
- Deixar crescer sem limite. Ele vira a classe que sabe tudo; faça um por tela ou processo.
- Usar entre duas peças. Uma chamada direta é mais clara.
- Peças que continuam se chamando por fora. Aí há dois caminhos, e ninguém confia em nenhum.

## Qual escolher
- **Mediator:** uma peça central **decide** o que acontece com as outras.
- **[[observer|Observer (GoF)]]:** quem avisa não decide nada; cada interessado reage.
- **[[facade|Facade (GoF)]]:** simplifica o uso de fora. As peças nem sabem dela.

## Para quem já tem experiência
- Os dois combinam: as peças avisam por Observer, e o mediador é quem escuta e decide.
- O acoplamento não some, muda de lugar. Ganha-se por ele ficar visível e testável num ponto.
- Muitas bibliotecas chamadas de "mediator" só entregam um comando a quem o trata. É útil, mas não coordena ninguém.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
