---
id: observabilidade_de_dados
tipo: abordagem
nome: "Observabilidade de dados"
aliases:
  - "frescor do dado"
  - "qualidade de dados"
descricao: "Sinais que mostram se o dado chegou, está completo e continua fazendo sentido, antes de alguém decidir com ele."
exemplo: "O pipeline terminou sem erro, mas carregou metade das linhas. O alerta de volume avisa às 7h, antes da reunião que usa o painel."
quando_usar:
  - "Tabela que alimenta decisão, cobrança ou modelo"
  - "Pipeline que depende de uma fonte de outro time"
quando_evitar:
  - "Tabela que ninguém usa: apague em vez de vigiar"
  - "Alerta sem dono, que ninguém vai ler"
status: rascunho
publico: false
fonte_ids:
  - sre_workbook_pipelines_de_dados
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - dados
  - observabilidade
---
# Observabilidade de dados
Um pipeline pode terminar com sucesso e entregar dado errado. A observabilidade do serviço diz se ele rodou. A do dado diz se dá para confiar no resultado.

## Cinco sinais
| Sinal | Pergunta | Exemplo de regra |
|---|---|---|
| Frescor | Chegou a tempo? | 99% dos pedidos aparecem em até 30 minutos |
| Volume | Veio a quantidade esperada? | Total do dia dentro da faixa das últimas quatro semanas |
| Schema | A forma mudou? | Coluna nova, removida ou com outro tipo gera aviso |
| Distribuição | Os valores ainda fazem sentido? | Menos de 1% de nulos no valor do pedido |
| Linhagem | De onde veio e quem usa? | Lista dos painéis afetados junto do alerta |

Os números são exemplos. Tire os seus do histórico e do que quem usa o dado precisa.

## Como começar
1. Escolha as poucas tabelas que doem quando falham.
2. Pergunte a quem usa: até quando o dado precisa chegar?
3. Meça a tabela final, e não só cada etapa. Cada etapa pode estar bem e o resultado, errado.
4. Comece por frescor e volume. Depois acrescente schema e distribuição.
5. Dê um dono a cada alerta e escreva o primeiro passo.

## Quando o alerta toca
- **Contenha:** pare a publicação ou marque o dado como suspeito.
- **Avise:** diga a quem usa o que não vale e desde quando.
- **Corrija e reprocesse:** compare os totais antes de liberar.
- **Previna:** transforme a falha em teste.

## Confira
- [ ] As tabelas críticas têm prazo de chegada combinado?
- [ ] Um dia com zero linhas geraria alerta?
- [ ] Quem usa fica sabendo antes de decidir com dado errado?

Relacionado: [[contratos_de_dados_e_lakehouse|Contratos de dados e lakehouse]] e [[modelagem_dimensional|Modelagem dimensional]].
