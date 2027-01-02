---
id: indices_de_banco
tipo: abordagem
nome: "Índices de banco de dados"
descricao: "Uma lista ordenada à parte que deixa o banco achar linhas sem ler a tabela inteira, em troca de mais trabalho a cada gravação."
exemplo: "A busca de pedidos de um cliente lia um milhão de linhas. Com um índice por cliente, lê só as vinte dele."
quando_usar:
  - "Quando uma consulta filtra ou ordena uma tabela grande e devolve poucas linhas"
  - "Quando juntar duas tabelas ficou lento"
quando_evitar:
  - "Em tabela pequena, que o banco lê inteira num instante"
  - "Em coluna que quase sempre tem o mesmo valor"
status: publicado
fonte_ids:
  - intro_indices
  - indice_concatenado
fontes:
  - id: intro_indices
    tipo: artigo
    titulo: "Indexes, Introduction (PostgreSQL Documentation)"
    link: https://www.postgresql.org/docs/current/indexes-intro.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: indice_concatenado
    tipo: artigo
    titulo: "Concatenated Indexes (Use The Index, Luke)"
    link: https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - banco-de-dados
  - desempenho
---
# Índices de banco de dados

## A ideia
Para achar "pilha" num livro sem índice, você lê o livro todo. Com o índice do fim, vai direto à página. O preço: **cada página nova obriga alguém a atualizar o índice**.

```mermaid
flowchart TD
  C["Buscar os pedidos da Ana"]:::base --> Q{"Há índice por cliente?"}:::foco
  Q -- "não" --> T["Lê a tabela inteira"]:::ruim
  Q -- "sim" --> I["Acha a Ana na lista ordenada"]:::bom
  I --> L["Lê só as linhas dela"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## A ordem das colunas
Um índice por **sobrenome e nome** funciona como uma lista telefônica:

- Procurar por sobrenome: rápido.
- Procurar por sobrenome e nome: rápido.
- Procurar só pelo nome: a lista não ajuda, porque os nomes estão espalhados.

Por isso a pergunta não é só "quais colunas", mas **"em que ordem"**.

## Passo a passo
1. Pegue a consulta lenta que roda mais vezes.
2. Peça ao banco o plano dela e veja se ele lê a tabela inteira.
3. Crie um índice que comece pelas colunas comparadas com "igual". Depois ponha a de intervalo ou de ordenação.
4. Veja o plano de novo, com um volume parecido com o real.
5. Anote qual consulta aquele índice atende. Um dia alguém vai querer apagá-lo.

## Por que o banco ignorou o meu índice
- A consulta traz boa parte da tabela. Ler tudo sai mais barato.
- O filtro muda a coluna, como passar o e-mail para minúsculas. Crie o índice sobre essa mesma conta.
- A busca começa por qualquer coisa: "termina com silva". A lista está ordenada pelo começo.
- A coluna pedida não é a primeira do índice.
- As estatísticas do banco estão velhas.

## Erros comuns
- Um índice para cada coluna. Cada gravação passa a atualizar todos.
- Testar com cem linhas e concluir que está rápido.
- Ter um índice por cliente e outro por cliente e data. Quase sempre o segundo já atende os dois.
- Criar o índice em produção, na hora do pico, travando a tabela.

## Para quem já tem experiência
- Um índice que já tem todas as colunas pedidas evita a ida à tabela. É potente, e engorda rápido.
- Índice só das linhas que interessam, como "em aberto", fica pequeno e barato.
- Chave estrangeira não ganha índice sozinha em todo banco. Confira antes que apagar um cliente leve minutos.
- Chave aleatória espalha as gravações pela árvore inteira. Uma que cresce com o tempo escreve sempre perto do fim.
- Olhe o uso real e remova os que ninguém consulta. Antes, confira as réplicas e os relatórios de fim de mês.

## Próximo passo
Quer ver a estrutura por dentro? Abra [[b_tree|B-tree]].

Relacionado: [[modelagem_indices_e_transacoes|Modelagem, índices e transações]], [[consultas_sql|Consultas SQL]] e [[analise_de_complexidade|Análise de complexidade]].
