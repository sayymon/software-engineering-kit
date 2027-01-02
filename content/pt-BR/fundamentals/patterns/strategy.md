---
id: strategy
tipo: padrao
nome: Strategy
aliases:
  - Estratégia
descricao: Define uma família de algoritmos intercambiáveis, encapsulados em classes ou funções, e permite escolher qual usar em tempo de execução.
fonte_ids:
  - gof_strategy
  - book_gof
exemplo: O checkout recebe uma EstrategiaDeFrete (econômica, expressa ou retirada) e calcula o valor sem condicionais.
quando_usar:
  - Algoritmos alternativos escolhidos por contexto
  - Eliminar condicionais longos sobre tipo ou configuração
  - Políticas de preço, de nova tentativa ou de autenticação recebidas de fora
quando_evitar:
  - Poucas variantes estáveis, em que um if simples basta
  - Linguagens em que passar uma função resolve sem classes
status: publicado
fontes:
  - id: gof_strategy
    tipo: artigo
    titulo: Strategy (refactoring.guru)
    link: https://refactoring.guru/design-patterns/strategy
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: gof
subfamilia: Comportamental
problema: Um comportamento com várias variantes (cálculo de frete, ordenação, autenticação) vira uma cadeia de condicionais difícil de estender.
tradeoffs:
  - "Ganha: algoritmos trocáveis e testáveis isoladamente; paga: o cliente precisa conhecer as estratégias disponíveis"
  - "Ganha: opção nova entra sem mexer em quem usa; paga: mais objetos ou funções para manter"
consequencias:
  - Formas de autenticação trocáveis atrás da mesma interface são estratégias
  - Funções de primeira classe reduzem o padrão a passar uma função
padroes:
  - "[[bridge|Bridge (GoF)]]"
  - "[[command|Command (GoF)]]"
  - "[[decorator|Decorator (GoF)]]"
  - "[[interpreter|Interpreter (GoF)]]"
  - "[[state|State (GoF)]]"
  - "[[template_method|Template Method (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[operacao_de_loja_virtual|Operação de loja virtual]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Strategy
<!-- padrao:gen -->

## A ideia
O mesmo trabalho pode ser feito de vários jeitos, e você escolhe o jeito na hora.

```mermaid
flowchart TD
  C["Checkout precisa do valor do frete"]:::base --> E{"Qual opção a pessoa escolheu?"}:::foco
  E --> A["Econômico"]:::bom
  E --> B["Expresso"]:::bom
  E --> D["Retirada"]:::bom
  A --> V["Valor do frete"]:::base
  B --> V
  D --> V
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Uma opção nova entra ao lado das outras. O checkout não muda.

## Erros comuns
- Criar interface e três classes para dois casos que nunca mudam. Um `if` é mais fácil de ler.
- Dar a cada estratégia parâmetros diferentes. Quem chama volta a precisar do `if`.
- Não tratar a opção desconhecida.

## Qual escolher
- **Strategy:** quem chama escolhe, e as opções não se conhecem.
- **[[state|State (GoF)]]:** o objeto muda de comportamento conforme o estado, e um estado pode levar a outro.
- **[[template_method|Template Method (GoF)]]:** a sequência é fixa e herdada, e só alguns passos mudam.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
