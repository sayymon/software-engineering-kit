---
id: modelagem_dimensional
tipo: abordagem
nome: "Modelagem dimensional"
aliases:
  - "esquema estrela"
  - "fato e dimensão"
descricao: "Forma de organizar dados para análise: uma tabela guarda o que aconteceu, e as outras guardam quem, o quê, onde e quando."
exemplo: "A tabela de vendas tem uma linha por item vendido. Produto, loja e data ficam em tabelas ao lado, e qualquer pessoa soma vendas por loja sem escrever uma consulta longa."
quando_usar:
  - "Relatórios e painéis que muita gente consulta"
  - "Números que precisam bater entre áreas"
quando_evitar:
  - "Banco que atende o sistema no dia a dia, com muitas gravações pequenas"
  - "Análise única, que ninguém vai repetir"
status: publicado
fonte_ids:
  - kimball_modelagem_dimensional
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - dados
  - modelagem
---
# Modelagem dimensional

## A ideia
Uma nota fiscal tem o que foi vendido e, em volta, quem comprou, onde e quando. Aqui é igual: **uma tabela com os números no centro** e, em volta, **as descrições** para filtrar.

```mermaid
flowchart TD
  F["Fato: um item vendido"]:::foco
  P["Produto"]:::base --- F
  L["Loja"]:::base --- F
  F --- D["Data"]:::base
  F --- C["Cliente"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
```

A pergunta que abre tudo é: **o que uma linha representa?** Essa resposta se chama grão, e vem antes de qualquer coluna.

## Na ordem
1. **Processo:** o que você quer medir, como venda ou entrega.
2. **Grão:** o que é uma linha. Por exemplo, um item de um pedido.
3. **Dimensões:** quem, o quê, onde e quando.
4. **Fatos:** os números daquele grão, como quantidade e valor.

Misturar dois grãos na mesma tabela é o erro mais caro: a soma conta a mesma coisa duas vezes.

## Peças
- **Fato:** o que aconteceu, em números.
- **Dimensão:** a descrição usada para filtrar e agrupar.
- **Esquema estrela:** o fato no centro e as dimensões ligadas direto a ele. É o ponto de partida.
- **Floco de neve:** a dimensão é quebrada em mais tabelas. Repete menos texto e complica a consulta.
- **Dimensão conformada:** a mesma dimensão, com os mesmos valores, usada por vários fatos. É o que permite comparar venda com estoque.
- **Chave substituta:** um número próprio da dimensão, e não o código do sistema de origem. Com ele, o mesmo cliente pode ter mais de uma versão.

## Quando a descrição muda
Um cliente muda de cidade. O que fazer com as vendas antigas?

| Tipo | O que faz | Use quando |
|---|---|---|
| 1 | Troca o valor e perde o antigo | Era um erro, ou o passado não importa |
| 2 | Cria uma linha nova, com início, fim e marca de atual | O relatório antigo precisa continuar igual |
| 3 | Guarda o valor anterior em outra coluna | Você quer comparar só o antes e o depois |

O tipo 1 muda totais já publicados. Avise quem usa.

## Confira
- [ ] O grão está escrito numa frase?
- [ ] Todo número da tabela vale para esse grão?
- [ ] As dimensões comuns têm os mesmos valores em todos os fatos?
- [ ] Cada coluna que muda tem um tipo escolhido?

## Para quem já tem experiência
- Guarde o fato no menor grão que a origem oferece. Somar depois é fácil; separar, não.
- Percentual não se soma. Guarde o numerador e o denominador, e calcule na consulta.
- Saldo e estoque somam entre lojas, mas não entre dias. Escreva isso na descrição da coluna.
- Cliente que ainda não chegou na carga ganha uma linha provisória, em vez de a venda sumir do total.

## Próximo passo
Os números precisam bater entre áreas? Combine as definições num [[contratos_de_dados_e_lakehouse|contrato de dados]].

Relacionado: [[contratos_de_dados_e_lakehouse|Contratos de dados e lakehouse]] e [[observabilidade_de_dados|Observabilidade de dados]].
