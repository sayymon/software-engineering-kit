---
id: abstract_factory
tipo: padrao
nome: Abstract Factory
aliases: []
descricao: Fornece uma interface para criar famílias de objetos relacionados sem especificar suas classes concretas. Trocar a fábrica troca a família inteira de produtos.
fonte_ids:
  - gof_abstract_factory
  - book_gof
exemplo: Uma fábrica de UI cria Botão e Checkbox do tema escuro ou do claro, e o cliente só depende das interfaces.
quando_usar:
  - Famílias de produtos que devem ser usadas em conjunto
  - Suporte a vários temas, plataformas ou provedores trocáveis
  - Quando o cliente não deve conhecer as implementações
quando_evitar:
  - Quando existe um único produto, e Factory Method basta
  - Quando a família de produtos muda com frequência (cada novo produto altera todas as fábricas)
status: publicado
fontes:
  - id: gof_abstract_factory
    tipo: artigo
    titulo: Abstract Factory (refactoring.guru)
    link: https://refactoring.guru/design-patterns/abstract-factory
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
  - "[[frameworks_backend|Frameworks de backend]]"
familia: gof
subfamilia: Criacional
problema: O código cliente precisa criar conjuntos de objetos que combinam entre si (por exemplo, widgets de um tema) sem acoplar-se às classes concretas.
tradeoffs:
  - "Ganha: consistência entre produtos de uma família; paga: muitas interfaces e classes"
  - "Ganha: troca de família em um ponto; paga: acrescentar um novo tipo de produto exige alterar todas as fábricas"
consequencias:
  - Em frameworks, a fábrica costuma ser configurada por injeção de dependência
  - Muitas vezes é substituída por funções fábrica em linguagens com funções de primeira classe
padroes:
  - "[[bridge|Bridge (GoF)]]"
  - "[[builder|Builder (GoF)]]"
  - "[[factory_method|Factory Method (GoF)]]"
  - "[[prototype|Prototype (GoF)]]"
  - "[[singleton|Singleton (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Abstract Factory
<!-- padrao:gen -->

## A ideia
Você escolhe uma **família** uma vez, e tudo o que ela cria combina. Como escolher a linha de móveis: cadeira, mesa e sofá saem no mesmo estilo.

```mermaid
flowchart TD
  E{"Qual tema a pessoa usa?"}:::foco
  E -- "claro" --> FC["Fábrica do tema claro"]:::base
  E -- "escuro" --> FE["Fábrica do tema escuro"]:::base
  FC --> C["Botão claro, campo claro"]:::bom
  FE --> D["Botão escuro, campo escuro"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O resto do código pede "um botão" e nunca mistura os temas.

## Erros comuns
- Usar quando as peças não precisam combinar. Sem essa exigência, sobra complexidade.
- Escolher a família em vários pontos do código. Escolha uma vez, na partida.
- Não prever o custo de uma **peça** nova. Família nova é fácil; peça nova mexe em todas as fábricas.

## Qual escolher
- **[[factory_method|Factory Method (GoF)]]:** um tipo de objeto, e não um conjunto.
- **Abstract Factory:** um conjunto que precisa combinar.
- **Configuração:** se só mudam valores, como cores, troque os valores e mantenha uma classe só.

## Para quem já tem experiência
- Muitos projetos começam com Factory Method e chegam aqui quando as peças se multiplicam. Não comece por aqui.
- Serve bem para trocar o conjunto inteiro nos testes por versões de mentira.
- Se for preciso saber qual família está ativa, a abstração vazou.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
