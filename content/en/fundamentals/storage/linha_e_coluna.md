---
id: linha_e_coluna
tipo: abordagem
source_hash: 67a73cb2321b02f6cc7568f3a9bac789fdaec3f4b616ed678d524795d964381d
nome: "Row and column"
descricao: "Two ways to lay out the same table on disk: one good for opening a record, the other good for adding up millions of them."
exemplo: "The total sold in a year uses 1 of 50 columns. Stored by row, the database goes through all 50. Stored by column, it reads only the one that matters."
quando_usar:
  - "When reports make the system slow for people who are buying"
  - "When choosing where to keep data for analysis"
quando_evitar:
  - "With little data: an ordinary database adds up a hundred thousand rows with ease"
---
# Row and column

## The idea
Picture customer cards in a drawer. To see **everything about Ana**, you pull one card. To add up **everyone's age**, you would have to open them all. Now picture a single sheet with only the ages: the sum is easy, but building Ana's card means joining several sheets.

```mermaid
flowchart TD
  Q{"What does the query ask for?"}:::foco
  Q -- "a whole record" --> L["By row: order 42 is all together"]:::bom
  Q -- "a sum over many records" --> C["By column: all the totals are together"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Side by side
| | By row | By column |
|---|---|---|
| Good for | Buying, signing up, editing | Reports, dashboards, analysis |
| Reads | Few rows, whole | Many rows, few columns |
| Writes | One at a time, fast | Better in batches |
| Takes | More space | Less, because it compresses well |

Columns compress well because similar values sit side by side. "SP, SP, SP, SP" becomes "SP, 4 times".

## The most common path
1. Start with a row database for everything.
2. Did the report get heavy? Run it on a read replica.
3. Still heavy? Copy the data to a column store from time to time.
4. Agree with the report's users on how much delay is acceptable. One hour is usually enough.

## Common mistakes
- Asking for every column in a column store. You throw the advantage away.
- Writing row by row into an analytical database. Gather and send in batches.
- Running the heavy report on the store's database at peak time.
- Building a data platform for a dashboard with three numbers.

## For experienced readers
- Reading fewer columns is only part of the gain. Compressing, processing values in blocks and joining the columns as late as possible do the rest.
- The order in which data is written matters: sorted by date, a one-month query skips almost everything.
- Thousands of small files ruin performance. Compact often.
- Deleting or fixing one row is expensive by column. Plan for it early, because of requests to delete personal data.

## Next step
Going to build the reports? See [[modelagem_dimensional|Dimensional modeling]].

Related: [[storage_engines|Storage engines]], [[tipos_de_banco_de_dados|Types of database]], [[replicacao_de_dados|Data replication]] and [[contratos_de_dados_e_lakehouse|Data contracts and lakehouse]].
