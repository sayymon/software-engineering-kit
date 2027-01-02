---
id: template_method
tipo: padrao
nome: Template Method
aliases:
  - Método Template
descricao: Define o esqueleto de um algoritmo em uma classe base e deixa as subclasses sobrescreverem passos específicos sem mudar a estrutura geral.
fonte_ids:
  - gof_template_method
  - book_gof
exemplo: Uma classe ImportadorBase define ler, validar e gravar, e cada subclasse implementa o formato (CSV, JSON).
quando_usar:
  - Fluxos com passos fixos e pontos de extensão
  - Frameworks que chamam o código do usuário (Hollywood Principle)
  - Remover duplicação entre variantes de um processo
quando_evitar:
  - Quando a composição (Strategy) entrega a mesma flexibilidade com menos acoplamento
  - Hierarquias profundas que ficam frágeis
status: publicado
fontes:
  - id: gof_template_method
    tipo: artigo
    titulo: Template Method (refactoring.guru)
    link: https://refactoring.guru/design-patterns/template-method
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[frameworks_testes|Frameworks de testes]]"
familia: gof
subfamilia: Comportamental
problema: Vários algoritmos compartilham a mesma estrutura e diferem em alguns passos, e copiar o esqueleto espalha duplicação.
tradeoffs:
  - "Ganha: reuso do esqueleto e consistência do fluxo; paga: herança acopla subclasses à classe base"
  - "Ganha: pontos de extensão claros; paga: dificuldade de entender o fluxo quando há muitos ganchos"
consequencias:
  - Hooks de ciclo de vida de frameworks seguem o padrão
  - Prefira composição quando a hierarquia crescer
padroes:
  - "[[decorator|Decorator (GoF)]]"
  - "[[factory_method|Factory Method (GoF)]]"
  - "[[strategy|Strategy (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Template Method
<!-- padrao:gen -->

## A ideia
É a receita com um espaço em branco. Os passos e a ordem são sempre os mesmos, e cada versão preenche só o que muda.

```mermaid
flowchart TD
  L["Ler o arquivo: cada formato faz do seu jeito"]:::foco --> V["Validar: igual para todos"]:::base --> G["Gravar: igual para todos"]:::base
  C["Planilha"]:::bom -. "preenche" .-> L
  J["Arquivo de outro sistema"]:::bom -. "preenche" .-> L
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Um formato novo escreve só a leitura. Ninguém esquece de validar.

## Erros comuns
- Muitos espaços em branco. Com dez, ninguém entende o fluxo; prefira dois ou três.
- Exigir que a subclasse lembre de chamar a versão da classe base. Faça a base chamar o passo.
- Preencher um passo com "não faz nada" para fugir dele. É sinal de que o esqueleto não serve para esse caso.
- Herdar só para aproveitar código, sem ter o mesmo fluxo.

## Qual escolher
- **Template Method:** a sequência é fixa, e a escolha é feita ao escrever a classe.
- **[[strategy|Strategy (GoF)]]:** o passo é uma peça separada, que dá para trocar durante o uso.

Na dúvida, prefira Strategy, ou passe uma função para o passo que muda. É mais fácil de testar.

## Para quem já tem experiência
- É o jeito clássico de um framework chamar o seu código, e não o contrário.
- Deixe claro o que é obrigatório, o que é opcional e o que não pode ser trocado.
- Mudar a classe base muda todas as subclasses. Se outros times herdam dela, ela é um contrato.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
