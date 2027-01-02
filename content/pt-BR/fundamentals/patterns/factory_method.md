---
id: factory_method
tipo: padrao
nome: Factory Method
aliases: []
descricao: Define um método para criar objetos e deixa as subclasses (ou a configuração) decidirem qual classe concreta instanciar.
fonte_ids:
  - gof_factory_method
  - book_gof
exemplo: Uma classe Logística implementa criarTransporte() devolvendo Caminhão e outra devolve Navio.
quando_usar:
  - Frameworks que permitem estender a criação de componentes
  - Escolha do tipo concreto por configuração ou contexto
  - Isolar a criação para facilitar testes
quando_evitar:
  - Quando há um único tipo concreto estável
  - Quando uma função fábrica simples resolve sem hierarquia de classes
status: publicado
fontes:
  - id: gof_factory_method
    tipo: artigo
    titulo: Factory Method (refactoring.guru)
    link: https://refactoring.guru/design-patterns/factory-method
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
familia: gof
subfamilia: Criacional
problema: O código precisa criar objetos cujo tipo concreto só se conhece em contexto, e instanciar com new espalha esse acoplamento.
tradeoffs:
  - "Ganha: desacoplamento do tipo concreto; paga: uma hierarquia extra de criadores"
  - "Ganha: extensão sem alterar o código existente; paga: mais classes para casos simples"
consequencias:
  - Em injeção de dependência, o contêiner assume o papel da fábrica
  - Uma função que recebe o tipo e cria o objeto é comum e mais enxuta, mas não é este padrão
padroes:
  - "[[abstract_factory|Abstract Factory (GoF)]]"
  - "[[builder|Builder (GoF)]]"
  - "[[prototype|Prototype (GoF)]]"
  - "[[template_method|Template Method (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Factory Method
<!-- padrao:gen -->

## A ideia
Quem usa o objeto não decide qual tipo criar. Essa escolha fica num método próprio, que cada variação preenche do seu jeito.

```mermaid
flowchart TD
  P["Planejar entrega: o mesmo passo a passo"]:::base --> C{"Criar transporte"}:::foco
  C -- "logística terrestre" --> A["Caminhão"]:::bom
  C -- "logística marítima" --> B["Navio"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Chegou a entrega aérea? Entra uma variação nova. O passo a passo não muda.

## Erros comuns
- Criar a hierarquia para um tipo só. Construa o objeto direto até surgir o segundo.
- Chamar de Factory Method uma função com um `if` que escolhe o tipo. Ela é útil e mais simples, mas é outra coisa: aqui, quem escolhe é a variação.
- Devolver o tipo concreto. Quem chama volta a depender dele.

## Qual escolher
- **Uma função que cria:** basta na maioria dos casos.
- **Factory Method:** a criação é um passo de um processo que já varia por subclasse.
- **[[abstract_factory|Abstract Factory (GoF)]]:** vários objetos precisam combinar entre si.
- **[[builder|Builder (GoF)]]:** o tipo é um só, mas montá-lo tem muitas partes.

## Para quem já tem experiência
- É um [[template_method|Template Method (GoF)]] cujo passo variável é criar. Herda também o custo: a subclasse fica presa à classe base.
- Com injeção de dependência, receber uma função que cria costuma bastar, sem herança.
- O método não precisa criar sempre: pode devolver um objeto já existente.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
