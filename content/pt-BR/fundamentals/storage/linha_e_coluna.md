---
id: linha_e_coluna
tipo: abordagem
nome: "Linha e coluna"
descricao: "Duas formas de arrumar a mesma tabela no disco: uma boa para abrir um registro, a outra boa para somar milhões deles."
exemplo: "O total vendido no ano usa 1 das 50 colunas. Guardado por linha, o banco passa pelas 50. Guardado por coluna, lê só a que interessa."
quando_usar:
  - "Quando relatórios deixam o sistema lento para quem está comprando"
  - "Ao escolher onde guardar dados para análise"
quando_evitar:
  - "Com poucos dados: um banco comum soma cem mil linhas sem esforço"
status: publicado
fonte_ids:
  - colunas_contra_linhas
  - motor_analitico
fontes:
  - id: colunas_contra_linhas
    tipo: artigo
    titulo: "Column-Stores vs. Row-Stores: How Different Are They Really? (Abadi, Madden e Hachem, 2008)"
    link: https://www.cs.umd.edu/~abadi/papers/abadi-sigmod08.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: motor_analitico
    tipo: artigo
    titulo: "Why DuckDB (DuckDB Documentation)"
    link: https://duckdb.org/why_duckdb
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - armazenamento
  - dados
---
# Linha e coluna

## A ideia
Imagine fichas de clientes numa gaveta. Para ver **tudo da Ana**, você puxa uma ficha. Para somar **a idade de todos**, teria de abrir todas. Agora imagine uma folha só com as idades: a soma fica fácil, mas montar a ficha da Ana exige juntar várias folhas.

```mermaid
flowchart TD
  Q{"O que a consulta pede?"}:::foco
  Q -- "um registro inteiro" --> L["Por linha: o pedido 42 está todo junto"]:::bom
  Q -- "uma conta sobre muitos registros" --> C["Por coluna: todos os totais estão juntos"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Comparando
| | Por linha | Por coluna |
|---|---|---|
| Bom para | Comprar, cadastrar, editar | Relatório, painel, análise |
| Lê | Poucas linhas, inteiras | Muitas linhas, poucas colunas |
| Grava | Uma por vez, rápido | Melhor em lotes |
| Ocupa | Mais | Menos, porque comprime bem |

Por coluna comprime bem porque valores parecidos ficam lado a lado. "SP, SP, SP, SP" vira "SP, 4 vezes".

## O caminho mais comum
1. Comece com um banco por linha para tudo.
2. O relatório pesou? Rode-o numa réplica de leitura.
3. Ainda pesa? Copie os dados para um lugar por coluna, de tempos em tempos.
4. Combine com quem usa o relatório quanto atraso é aceitável. Uma hora costuma bastar.

## Erros comuns
- Pedir todas as colunas num banco por coluna. Você joga fora a vantagem.
- Gravar linha por linha num banco analítico. Junte e mande em lotes.
- Rodar o relatório pesado no banco da loja, no horário de pico.
- Montar uma plataforma de dados para um painel com três números.

## Para quem já tem experiência
- Ler menos colunas é só parte do ganho. Comprimir, processar valores em bloco e juntar as colunas o mais tarde possível fazem o resto.
- A ordem em que o dado é gravado importa: ordenado por data, a consulta de um mês pula quase tudo.
- Milhares de arquivos pequenos acabam com o desempenho. Compacte com frequência.
- Apagar ou corrigir uma linha é caro por coluna. Planeje isso cedo, por causa dos pedidos de exclusão de dados pessoais.

## Próximo passo
Vai montar os relatórios? Veja [[modelagem_dimensional|Modelagem dimensional]].

Relacionado: [[storage_engines|Motores de armazenamento]], [[tipos_de_banco_de_dados|Tipos de banco de dados]], [[replicacao_de_dados|Replicação de dados]] e [[contratos_de_dados_e_lakehouse|Contratos de dados e lakehouse]].
