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
status: publicado
fonte_ids:
  - sre_workbook_pipelines_de_dados
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - dados
  - observabilidade
---
# Observabilidade de dados

## A ideia
O entregador avisou "entregue", mas a caixa veio pela metade. Um pipeline também pode terminar **com sucesso** e entregar dado errado.

```mermaid
flowchart TD
  P["O pipeline terminou sem erro"]:::base --> Q{"Chegou a tempo, inteiro e fazendo sentido?"}:::foco
  Q -- "sim" --> U["Pode usar"]:::bom
  Q -- "não" --> A["Segura e avisa quem usa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A observabilidade do serviço diz se ele rodou. A do dado diz se dá para **confiar no resultado**.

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

## Para quem já tem experiência
- Zero linhas é o erro que mais passa. Muitas regras comparam percentuais e ficam quietas sem dado nenhum.
- Faixa aprendida do histórico precisa conhecer feriado e fim de mês. Sem isso, o alerta vira ruído nesses dias.
- Confira perto da origem, para achar a causa, e na tabela final, para proteger quem usa.
- Separe o que **barra** do que só **avisa**. Barrar por qualquer coisa deixa a empresa sem dado.

## Próximo passo
Não sabe quem é dono do dado? Comece por um [[contratos_de_dados_e_lakehouse|contrato de dados]].

Relacionado: [[contratos_de_dados_e_lakehouse|Contratos de dados e lakehouse]] e [[modelagem_dimensional|Modelagem dimensional]].
