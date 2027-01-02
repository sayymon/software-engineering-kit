---
id: builder
tipo: padrao
nome: Builder
aliases: []
descricao: Separa a construção de um objeto complexo da sua representação, permitindo montá-lo passo a passo com parâmetros opcionais legíveis.
fonte_ids:
  - gof_builder
  - book_gof
exemplo: O pedido de uma pizza recebe tamanho, borda e extras, um por vez, e só vira pedido depois de validado.
quando_usar:
  - Objetos com muitos parâmetros opcionais
  - Construção em etapas com validação ao final
  - Criar objetos imutáveis
quando_evitar:
  - Objetos simples com poucos parâmetros
  - Linguagens com argumentos nomeados e valores padrão, que já resolvem o problema
status: publicado
fontes:
  - id: gof_builder
    tipo: artigo
    titulo: Builder (refactoring.guru)
    link: https://refactoring.guru/design-patterns/builder
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[validacao_schemas|Validação e schemas]]"
familia: gof
subfamilia: Criacional
problema: Construtores com muitos parâmetros opcionais ficam ilegíveis e propensos a erros de ordem.
tradeoffs:
  - "Ganha: construção legível e objeto imutável; paga: classe builder extra para manter"
  - "Ganha: validação centralizada no build(); paga: erros de campo obrigatório só aparecem em tempo de execução, se não houver builder tipado"
consequencias:
  - Geradores de código eliminam a repetição do builder
  - Builders encadeados formam DSLs fluentes
padroes:
  - "[[abstract_factory|Abstract Factory (GoF)]]"
  - "[[factory_method|Factory Method (GoF)]]"
  - "[[prototype|Prototype (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Builder
<!-- padrao:gen -->

## A ideia
Como pedir uma pizza no balcão: você diz uma parte de cada vez e só recebe quando está pronto.

```mermaid
flowchart TD
  A["Começar o pedido"]:::base --> B["Tamanho: grande"]:::base --> C["Borda: recheada"]:::base --> D{"Montar: está completo e válido?"}:::foco
  D -- "sim" --> E["Pizza pronta, que não muda mais"]:::bom
  D -- "falta algo" --> F["Erro claro na hora"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Cada parte tem nome. Ninguém precisa lembrar que o quarto valor é a borda.

## Você precisa disto?
Se a sua linguagem tem argumentos com nome e valor padrão, quase nunca. Eles já resolvem a legibilidade. Use o Builder quando há montagem em etapas ou validação entre as partes.

## Erros comuns
- Criar um para objeto com três campos.
- Não validar no fim. O objeto incompleto escapa e falha longe dali.
- Reusar o mesmo montador para dois objetos sem limpar. O segundo herda partes do primeiro.

## Qual escolher
- **Builder:** um objeto, muitas partes.
- **[[abstract_factory|Abstract Factory (GoF)]]:** vários objetos da mesma família, entregues na hora.
- **[[prototype|Prototype (GoF)]]:** já existe um pronto, e você quer um parecido.

## Para quem já tem experiência
- No livro original, o foco é o mesmo processo gerar representações diferentes. O uso para muitos parâmetros opcionais veio depois e é o mais comum hoje.
- Dá para exigir os campos obrigatórios por tipos, uma etapa por vez. O código cresce; reserve para bibliotecas.
- Em testes, um montador com valores padrão deixa visível só o que importa em cada caso.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
