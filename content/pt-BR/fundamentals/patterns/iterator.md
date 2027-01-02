---
id: iterator
tipo: padrao
nome: Iterator
aliases:
  - Iterador
descricao: Fornece uma forma de percorrer os elementos de uma coleção sequencialmente, sem expor sua representação interna.
fonte_ids:
  - gof_iterator
  - book_gof
exemplo: Um iterador percorre uma árvore em profundidade e devolve um nó por vez, sem expor a estrutura.
quando_usar:
  - Percorrer coleções com estrutura interna oculta
  - Fluxos preguiçosos ou infinitos
  - Padronizar a iteração entre estruturas diferentes
quando_evitar:
  - Coleções simples já cobertas por laços da linguagem
  - Quando a iteração precisa de acesso aleatório
status: publicado
fontes:
  - id: gof_iterator
    tipo: artigo
    titulo: Iterator (refactoring.guru)
    link: https://refactoring.guru/design-patterns/iterator
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[estado_dados_cliente|Estado e dados no cliente]]"
familia: gof
subfamilia: Comportamental
problema: O cliente precisa percorrer coleções de estruturas diferentes (listas, árvores, fluxos) sem conhecer sua organização.
tradeoffs:
  - "Ganha: acesso uniforme e várias iterações simultâneas; paga: iteradores podem invalidar-se com modificações concorrentes"
  - "Ganha: avaliação preguiçosa; paga: estado do cursor a ser gerenciado"
consequencias:
  - Quase toda linguagem moderna oferece iteradores e geradores nativos
  - Fluxos que empurram os dados são o caminho inverso, em que quem consome reage em vez de pedir
padroes:
  - "[[composite|Composite (GoF)]]"
  - "[[observer|Observer (GoF)]]"
  - "[[visitor|Visitor (GoF)]]"
casosDeUso:
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Iterator
<!-- padrao:gen -->

## A ideia
É o botão "próximo" da playlist. Você ouve música por música sem saber como a lista está guardada.

```mermaid
flowchart TD
  Q["Quem usa: me dê o próximo"]:::base --> I["Iterador: lembra onde parou"]:::foco
  I --> L["Lista"]:::bom
  I --> A["Árvore"]:::bom
  I --> P["Páginas de uma API"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O mesmo jeito de percorrer serve para os três.

## Você já usa
O laço "para cada" da sua linguagem é este padrão. Escreva um iterador seu só quando a coleção for sua ou quando os dados chegam aos poucos, como páginas de uma API.

## Erros comuns
- Mudar a coleção enquanto a percorre. Pula itens ou dá erro.
- Percorrer duas vezes algo que só passa uma. Na segunda, vem vazio, sem aviso.
- Carregar tudo antes de começar. Perde-se a vantagem de ir aos poucos.
- Esconder uma chamada de rede por item. Busque em blocos.

## Qual escolher
- **Iterator:** você pede o próximo quando quer.
- **[[observer|Observer (GoF)]]:** os dados chegam quando acontecem, e você reage.
- **[[visitor|Visitor (GoF)]]:** o foco é a operação em cada tipo de item, e não a ordem.

## Para quem já tem experiência
- Ir aos poucos adia também o erro: ele aparece no meio do uso, e não na criação.
- Se o iterador segura arquivo ou conexão, garanta o fechamento quando alguém para no meio.
- Em listas que mudam, prefira continuar "depois do item X" a continuar "da posição 200".

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
