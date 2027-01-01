---
id: consultas_sql
tipo: abordagem
nome: Consultas SQL
descricao: "Como perguntar a um banco relacional: escolher, filtrar, juntar, agrupar e paginar, sempre com parâmetros no lugar de texto montado."
exemplo: "Para saber quanto cada cliente gastou no mês, a consulta filtra os pedidos pela data, junta com clientes, agrupa por cliente e soma o valor."
quando_usar:
  - Ao ler ou resumir dados de um banco relacional.
  - Ao revisar código que monta consultas a partir do que a pessoa digitou.
quando_evitar:
  - Para processar linha a linha na aplicação o que o banco faz melhor em conjunto.
  - Como primeira resposta à lentidão; veja antes o plano da consulta.
status: publicado
fonte_ids:
  - owasp_sqli
  - sql_expressoes_de_tabela
  - sql_limite
  - sql_paginacao_por_chave
fontes:
  - id: sql_limite
    tipo: artigo
    titulo: "LIMIT and OFFSET, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/queries-limit.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: sql_paginacao_por_chave
    tipo: artigo
    titulo: "We need tool support for keyset pagination (Markus Winand)"
    link: https://use-the-index-luke.com/no-offset
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: sql_expressoes_de_tabela
    tipo: artigo
    titulo: "Table Expressions, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/queries-table-expressions.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - banco-de-dados
  - dados
---
# Consultas SQL
Uma consulta SQL descreve o resultado que você quer, e o banco decide como chegar nele. Pense em conjuntos de linhas, não em passos.

## O mínimo para começar
- **Escolher** (`SELECT`) diz as colunas. Peça só as que vai usar.
- **Filtrar** (`WHERE`) diz as linhas.
- **Juntar** (`JOIN`) combina tabelas por uma condição. A junção interna traz só o que casa; a externa à esquerda traz tudo da esquerda e deixa nulo o que faltou.
- **Agrupar** (`GROUP BY`) resume linhas. `WHERE` filtra antes de agrupar, e `HAVING` filtra depois.
- **Nulo** (`NULL`) quer dizer desconhecido. Compare com `IS NULL`, porque `= NULL` nunca é verdadeiro.
- **Ordenar** (`ORDER BY`) é a única garantia de ordem. Sem ele, a ordem pode mudar de uma vez para outra.
- **Parâmetro** é o lugar do valor que vem de fora. Nunca junte esse valor ao texto da consulta.

## Consulta com parâmetro
```sql
SELECT id, total
FROM pedidos
WHERE cliente_id = :cliente
  AND criado_em >= :inicio
ORDER BY criado_em DESC, id DESC
LIMIT 20;
```
O banco recebe o texto e os valores separados. Assim, o que a pessoa digitou é sempre dado, nunca comando. Montar a consulta juntando textos abre a porta para a [[injection|injeção]]: quem digita passa a escrever parte da consulta.

Nome de tabela e de coluna não aceita parâmetro. Quando ele vem de fora, escolha numa lista fixa de nomes permitidos.

## Contar sem repetir
Juntar pedidos com itens repete o pedido uma vez para cada item. Somar o total do pedido depois disso conta demais. Resuma os itens antes de juntar, ou some a coluna do item.

## Paginar
Pular linhas (`OFFSET`) fica caro nas páginas distantes e pode repetir ou perder linhas quando os dados mudam. Prefira continuar a partir da última linha vista: "criado antes desta data e deste id". A ordem precisa terminar numa coluna sem repetição, como o id, para não haver empate.

## Erros comuns
- Atualizar ou apagar sem `WHERE`. Rode antes um `SELECT` com o mesmo filtro.
- Pedir todas as colunas "por garantia".
- Filtrar a tabela da direita no `WHERE` de uma junção externa. O filtro descarta os nulos, e ela vira interna.
- Fazer uma consulta por item de uma lista, quando uma só traria todos.

## Pratique
Crie três tabelas: clientes, pedidos e itens. Ponha um cliente sem pedido. Escreva a consulta que lista todos os clientes com o total gasto, inclusive zero para quem não comprou. Depois tente quebrar uma busca por nome digitando um apóstrofo, e confirme que o parâmetro resolve.

Relacionado: [[modelagem_indices_e_transacoes|Modelagem, índices e transações]], [[injection|Injeção]] e [[input_validation|Validação de entradas]].
