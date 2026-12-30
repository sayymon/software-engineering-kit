---
id: singleton
tipo: padrao
nome: Singleton
aliases:
  - Singleton
descricao: Garante que uma classe tenha uma única instância e fornece um ponto de acesso global a ela.
fonte_ids:
  - gof_singleton
  - book_gof
exemplo: A classe de configuração tem construtor privado e um método estático que cria a instância na primeira chamada e devolve sempre a mesma.
quando_usar:
  - A própria classe precisa garantir que só exista uma instância no processo
  - Um recurso compartilhado, caro de criar, precisa de um ponto de acesso único e não há injeção de dependência
quando_evitar:
  - Quando o estado global dificulta testes e paralelismo
  - "Quando há contêiner de injeção de dependência: ele cria uma instância só e a entrega a quem precisa, sem que a classe controle isso nem haja acesso global"
status: rascunho
fontes:
  - id: gof_singleton
    tipo: artigo
    titulo: Singleton (refactoring.guru)
    link: https://refactoring.guru/design-patterns/singleton
    status_revisao: revisada
    proxima_revisao: 2027-11-22
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
familia: gof
subfamilia: Criacional
problema: Certos recursos, como configuração, pool de conexões ou cache, precisam existir uma única vez no processo.
tradeoffs:
  - "Ganha: instância e acesso controlados; paga: estado global oculto que complica testes"
  - "Ganha: economia de recursos; paga: acoplamento e dificuldade em ambientes concorrentes ou com vários processos"
consequencias:
  - "Escopo único de um contêiner de injeção é outra coisa: a instância é única por contêiner, e a classe continua comum e fácil de testar"
  - Em ambientes distribuídos, singleton vale por processo, não por cluster
padroes:
  - "[[abstract_factory|Abstract Factory (GoF)]]"
  - "[[facade|Facade (GoF)]]"
  - "[[flyweight|Flyweight (GoF)]]"
  - "[[prototype|Prototype (GoF)]]"
casosDeUso:
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2026-12-30
tags:
  - padrao
---
# Singleton
<!-- padrao:gen -->

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
