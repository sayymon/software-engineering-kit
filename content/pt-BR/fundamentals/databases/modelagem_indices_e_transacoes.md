---
id: modelagem_indices_e_transacoes
tipo: abordagem
nome: Modelagem, índices e transações
descricao: Como representar dados, acelerar leitura sem punir a escrita e manter consistência quando várias operações concorrem.
exemplo: Um índice melhora a busca por cliente, mas cada inserção passa a atualizar também a estrutura do índice; a escolha é um trade-off entre leitura e escrita.
quando_usar:
  - Ao modelar uma entidade, uma relação ou uma migração.
  - Ao investigar consulta lenta, bloqueio, deadlock ou dado inconsistente.
  - Ao decidir entre normalizar, desnormalizar, indexar ou mover dado para outro armazenamento.
quando_evitar:
  - Como substituto de medir o plano e o volume real; índices e transações dependem da carga.
  - Para justificar micro-otimização antes de entender o modelo e o acesso.
status: publicado
fonte_ids:
  - banco_isolamento
  - banco_travas
  - banco_indice_composto
  - banco_tipos_de_indice
  - banco_indice_parcial
  - banco_indice_de_expressao
  - banco_leitura_so_do_indice
  - banco_registro_antecipado
  - banco_plano
fontes:
  - id: banco_isolamento
    tipo: artigo
    titulo: "Transaction Isolation, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/transaction-iso.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_travas
    tipo: artigo
    titulo: "Explicit Locking, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/explicit-locking.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_indice_composto
    tipo: artigo
    titulo: "Multicolumn Indexes, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/indexes-multicolumn.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_tipos_de_indice
    tipo: artigo
    titulo: "Index Types, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/indexes-types.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_indice_parcial
    tipo: artigo
    titulo: "Partial Indexes, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/indexes-partial.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_indice_de_expressao
    tipo: artigo
    titulo: "Indexes on Expressions, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/indexes-expressional.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_leitura_so_do_indice
    tipo: artigo
    titulo: "Index-Only Scans and Covering Indexes, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/indexes-index-only-scans.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_registro_antecipado
    tipo: artigo
    titulo: "Write-Ahead Logging, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/wal-intro.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: banco_plano
    tipo: artigo
    titulo: "Using EXPLAIN, documentação de um banco relacional"
    link: https://www.postgresql.org/docs/current/using-explain.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
dataVerificacao: 2027-01-01
tags:
  - fundamentos
  - banco-de-dados
  - dados
---
# Modelagem, índices e transações
São três perguntas diferentes. O modelo diz **o que o dado significa**. O índice diz **como achar o dado depressa**. A transação diz **o que continua certo** quando várias pessoas mexem ao mesmo tempo.

## O mínimo para começar
- **Tabela** guarda um tipo de coisa, como clientes ou pedidos. Cada linha é uma delas.
- **Chave primária** identifica a linha. **Chave estrangeira** aponta para uma linha de outra tabela e impede, por exemplo, pedido sem cliente.
- **Restrição** é uma regra que o banco garante: valor obrigatório, único ou maior que zero.
- **Índice** funciona como o de um livro: acha sem ler tudo, mas ocupa espaço e precisa ser atualizado.
- **Transação** junta várias mudanças: ou todas valem, ou nenhuma. Transferir dinheiro é tirar de uma conta **e** pôr na outra.
- **Migração** é uma mudança na estrutura do banco, guardada junto com o código.

## Modelagem
- Guarde cada fato num lugar só. Se o endereço do cliente está em dez pedidos, corrigir um deixa nove errados. Isso é **normalizar**.
- Às vezes o lugar repetido é certo: o preço **no momento da compra** pertence ao pedido, mesmo que o produto mude depois.
- **Desnormalizar** é repetir de propósito para ler mais rápido. Diga quem mantém as cópias iguais.
- Liste as consultas principais antes de fechar o modelo.
- Mude sem quebrar: crie o campo opcional, preencha aos poucos, troque a leitura e só então remova o antigo.

## Índices
- Uma [[b_tree|B-tree]] serve para igualdade, faixa e ordenação. Um índice de hash serve só para igualdade.
- Num índice de várias colunas, **a ordem importa**: ele rende mais quando o filtro usa as primeiras. Um índice em `(cliente, data)` ajuda a buscar por cliente, ou por cliente e data. Só por data, ajuda pouco ou nada.
- Um valor que aparece em boa parte das linhas quase não se beneficia de índice. Um índice **parcial** cobre só as linhas que interessam, como os pedidos em aberto.
- Filtrar por uma função da coluna, como `lower(email)`, pede um índice nessa mesma expressão.
- Um índice que já contém todas as colunas pedidas pode responder sem ir à tabela.
- Todo índice custa em cada escrita. Remova o que ninguém usa.

## Consulta lenta
1. Veja o **plano**: o que o banco vai fazer e quantas linhas espera achar.
2. Compare a estimativa com o número real. Diferença grande costuma ser estatística velha.
3. Procure leitura da tabela inteira onde você esperava poucas linhas.
4. Mude uma coisa e meça de novo, com um volume parecido com o real.

Se a página faz uma consulta por item da lista, o problema está no código, e não no banco. Veja [[consultas_sql|Consultas SQL]].

## Transações e concorrência
Quando duas transações correm juntas, podem surgir resultados estranhos:

| Nome | O que acontece |
|---|---|
| Leitura suja | Ler algo que a outra ainda não confirmou |
| Leitura não repetível | Ler a mesma linha duas vezes e ver valores diferentes |
| Leitura fantasma | Repetir a busca e aparecerem linhas novas |
| Anomalia de serialização | O resultado não seria possível se elas rodassem uma de cada vez |

O **nível de isolamento** diz quais delas o banco impede. Do mais fraco ao mais forte: leitura não confirmada, leitura confirmada, leitura repetível e serializável. Cada banco implementa do seu jeito, então leia a documentação do seu.

- Nos níveis mais fortes, o banco pode recusar uma transação para manter tudo certo. A aplicação precisa estar pronta para **repetir**.
- **Deadlock** é quando uma espera a outra para sempre. O banco cancela uma delas. A melhor defesa é sempre travar as coisas na mesma ordem.
- Mantenha a transação curta. Nunca espere por uma pessoa ou por outro serviço dentro dela.

## Operação
- O banco anota a mudança num registro antes de aplicá-la nos arquivos. É assim que ele se recupera de uma queda.
- Cópia de segurança só conta depois que alguém a restaurou.
- Uma réplica pode estar atrasada: a pessoa salva, recarrega e não vê o que salvou. Veja [[consistencia_e_consenso|Consistência e consenso]].
- Para crescer, vá nesta ordem: consulta e índice, [[cache_aside|cache]], réplica de leitura e, por último, [[sharding|sharding]], que complica junção e transação.
- Para avisar outro sistema sem perder mudança: [[change_data_capture|Change data capture]] ou [[transactional_outbox|Transactional outbox]].

## Erros comuns
- Criar um índice para cada coluna "por garantia".
- Ler o saldo, calcular na aplicação e gravar. Entre a leitura e a gravação, outra pessoa mudou o valor.
- Guardar dinheiro em ponto flutuante. Use decimal ou centavos inteiros.
- Deixar só a aplicação validar o que o banco poderia garantir.
- Apagar ou renomear uma coluna enquanto a versão antiga do sistema ainda a usa.

## Pratique
Crie uma tabela de pedidos com cem mil linhas inventadas. Busque os de um cliente e veja o plano. Crie o índice, veja de novo e compare. Depois abra duas conexões, comece uma transação em cada uma e atualize as mesmas duas linhas em ordem trocada: você acaba de provocar um deadlock.

## Próximo passo
Um assunto de cada vez: [[indices_de_banco|Índices]], [[isolamento_de_transacoes|Isolamento de transações]] e [[replicacao_de_dados|Replicação]].

## Para ir mais fundo
"Designing Data-Intensive Applications", de Martin Kleppmann, trata de isolamento, réplicas e particionamento com profundidade.

Relacionado: [[analise_de_complexidade|Análise de complexidade]], [[consistencia_e_consenso|Consistência e consenso]] e [[b_tree|B-tree]].
