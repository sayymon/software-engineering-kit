---
id: singleton
tipo: padrao
nome: Singleton
aliases: []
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
status: publicado
fontes:
  - id: gof_singleton
    tipo: artigo
    titulo: Singleton (refactoring.guru)
    link: https://refactoring.guru/design-patterns/singleton
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
familia: gof
subfamilia: Criacional
problema: Certos recursos, como configuração, pool de conexões ou cache, precisam existir uma única vez no processo.
tradeoffs:
  - "Ganha: instância e acesso controlados; paga: estado global oculto que complica testes"
  - "Ganha: o objeto só é criado quando alguém pede; paga: a criação precisa de proteção quando há mais de uma thread"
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
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Singleton
<!-- padrao:gen -->

## A ideia
A classe só deixa existir um objeto dela e diz onde encontrá-lo. Quem pede duas vezes recebe o mesmo.

```mermaid
flowchart TD
  P["Alguém pede o objeto"]:::base --> E{"Já existe?"}:::foco
  E -- "não" --> C["Cria e guarda"]:::bom --> R["Entrega o objeto único"]:::bom
  E -- "sim" --> R
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Se você está começando
Reconheça o padrão ao ler código, e pense duas vezes antes de criar um. O problema aparece no teste: um teste muda o objeto único, e o seguinte recebe o valor mudado. Criar o objeto no início do programa e passá-lo a quem precisa resolve quase sempre.

## Erros comuns
- Usar como variável global com outro nome.
- Esquecer as threads: duas podem criar a instância ao mesmo tempo, e a criação precisa de proteção.
- Contar com "uma só" quando há vários processos ou servidores. Cada um tem a sua.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
