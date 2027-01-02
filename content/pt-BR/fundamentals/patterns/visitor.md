---
id: visitor
tipo: padrao
nome: Visitor
aliases:
  - Visitante
descricao: Separa um algoritmo da estrutura de objetos sobre a qual opera, permitindo adicionar novas operações sem alterar as classes dos elementos.
fonte_ids:
  - gof_visitor
  - book_gof
exemplo: Um visitante calcula o imposto de cada item da nota, e outro gera a etiqueta, sem alterar as classes dos itens.
quando_usar:
  - Percorrer árvores sintáticas e estruturas compostas
  - Várias operações independentes sobre uma hierarquia estável
  - Compiladores, serializadores e validadores
quando_evitar:
  - Hierarquias que ganham novas classes com frequência (cada uma exige alterar todos os visitors)
  - Linguagens com pattern matching, que resolvem de forma mais direta
status: publicado
fontes:
  - id: gof_visitor
    tipo: artigo
    titulo: Visitor (refactoring.guru)
    link: https://refactoring.guru/design-patterns/visitor
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[seguranca_codigo|Segurança de código]]"
familia: gof
subfamilia: Comportamental
problema: Uma hierarquia estável de classes precisa receber operações novas com frequência, e inserir cada operação em todas as classes as incha.
tradeoffs:
  - "Ganha: novas operações sem tocar nos elementos; paga: adicionar um novo tipo de elemento obriga a mudar todos os visitors"
  - "Ganha: operação coesa em um lugar; paga: quebra parcial do encapsulamento e despacho duplo"
consequencias:
  - Linguagens com comparação de tipos que avisa o caso esquecido muitas vezes dispensam o Visitor
  - Compiladores e analisadores de código usam visitantes para percorrer a árvore do programa
padroes:
  - "[[composite|Composite (GoF)]]"
  - "[[interpreter|Interpreter (GoF)]]"
  - "[[iterator|Iterator (GoF)]]"
casosDeUso:
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[revisao_de_codigo|Revisão de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Visitor
<!-- padrao:gen -->

## A ideia
É o auditor que passa de sala em sala. As salas não mudam. Troca-se o auditor quando a pergunta é outra.

```mermaid
flowchart TD
  V1["Visitante: calcula o imposto"]:::foco --> P["Produto"]:::base
  V1 --> S["Serviço"]:::base
  V2["Visitante: gera a etiqueta"]:::foco --> P
  V2 --> S
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
```

Uma conta nova é um visitante novo. Produto e Serviço ficam como estão.

## A pergunta que decide
**O que muda mais: os tipos ou as operações?**
- **As operações:** use Visitor. Cada uma fica num lugar só.
- **Os tipos:** não use. Cada tipo novo obriga a mexer em todos os visitantes. Ponha a operação dentro de cada tipo.

## Erros comuns
- Usar com tipos que mudam toda semana.
- Abrir os dados internos dos objetos só para o visitante conseguir trabalhar.
- Ter um "outros casos" que engole o tipo esquecido. Falhe, para alguém notar.

## Qual escolher
- **Visitor:** várias operações sobre tipos estáveis.
- **[[iterator|Iterator (GoF)]]:** só percorrer.
- **Comparação de tipos da linguagem:** se ela avisa quando falta tratar um tipo, resolve o mesmo problema com menos código.

## Para quem já tem experiência
- A mecânica de duas chamadas existe porque muitas linguagens escolhem o método olhando só um dos objetos.
- Defina quem percorre a árvore: o visitante ou a estrutura. Misturar causa visita repetida.
- O visitante pode acumular o resultado pelo caminho. Crie um novo a cada uso.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
