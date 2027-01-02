---
id: decorator
tipo: padrao
nome: Decorator
aliases: []
descricao: Acrescenta responsabilidades a um objeto dinamicamente, envolvendo-o em wrappers que mantêm a mesma interface.
fonte_ids:
  - gof_decorator
  - book_gof
exemplo: Uma busca de produtos é envolvida por uma camada que guarda a resposta e por outra que registra o tempo.
quando_usar:
  - Adicionar comportamentos opcionais combináveis (cache, log, retry, métricas)
  - Estender sem alterar a classe original
  - Compor preocupações transversais em tempo de execução
quando_evitar:
  - Quando a ordem dos wrappers causa efeitos difíceis de prever
  - Quando uma configuração simples basta
status: publicado
fontes:
  - id: gof_decorator
    tipo: artigo
    titulo: Decorator (refactoring.guru)
    link: https://refactoring.guru/design-patterns/decorator
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
familia: gof
subfamilia: Estrutural
problema: Estender comportamento por herança é rígido e gera combinatória de subclasses, e nem toda combinação é necessária em todo objeto.
tradeoffs:
  - "Ganha: composição flexível em vez de herança; paga: muitos objetos pequenos e pilhas de wrappers difíceis de depurar"
  - "Ganha: responsabilidade única por decorador; paga: ordem de empilhamento é significativa"
consequencias:
  - Algumas linguagens têm sintaxe própria para envolver funções e classes, mas em geral a aplicam na definição, e não em cada objeto
  - Bibliotecas de resiliência encadeiam retry, circuit breaker e timeout como decoradores
padroes:
  - "[[chain_of_responsibility|Chain of Responsibility (GoF)]]"
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[composite|Composite (GoF)]]"
  - "[[proxy|Proxy (GoF)]]"
  - "[[strategy|Strategy (GoF)]]"
  - "[[template_method|Template Method (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[revisao_de_codigo|Revisão de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Decorator
<!-- padrao:gen -->

## A ideia
Como vestir camadas de roupa: a pessoa é a mesma, e cada camada acrescenta algo. Aqui, cada camada envolve o objeto e mantém a mesma forma de usar.

```mermaid
flowchart TD
  Q["Quem chama"]:::base --> L["Camada: registra o tempo"]:::foco --> C["Camada: guarda a resposta"]:::foco --> B["Busca de produtos"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Quem chama não sabe quantas camadas existem. Dá para tirar ou pôr uma sem mexer nas outras.

## A ordem importa
No desenho, o tempo é registrado **até** quando a resposta já estava guardada. Inverta as duas, e só as buscas de verdade são medidas. As duas ordens são válidas, mas respondem perguntas diferentes.

## Erros comuns
- Empilhar tanto que ninguém descobre de onde veio um erro. Dê nome a cada camada no registro.
- Mudar o significado do resultado. A camada acrescenta, e não troca o combinado.
- Precisar saber qual é o objeto de dentro. Se você pergunta isso, o padrão não serve.

## Qual escolher
- **Decorator:** acrescenta comportamento, e dá para empilhar.
- **[[proxy|Proxy (GoF)]]:** controla o acesso, e em geral decide sozinho quando criar o objeto.
- **[[chain_of_responsibility|Chain of Responsibility (GoF)]]:** cada etapa pode parar o caminho.
- **[[strategy|Strategy (GoF)]]:** troca o miolo; o Decorator troca a casca.

## Para quem já tem experiência
- Com tentativas e limite de tempo, a ordem decide se o limite vale por tentativa ou para todas. Veja [[retry_backoff_exponencial|Retry]] e [[timeout|Timeout]].
- Interface grande torna cada camada um monte de repasse. Diminua a interface primeiro.
- Monte a pilha num lugar só, para que a ordem seja visível e testável.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
