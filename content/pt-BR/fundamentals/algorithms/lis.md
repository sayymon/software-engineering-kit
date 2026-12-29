---
id: lis
tipo: algoritmo
nome: Subsequência crescente mais longa (LIS)
descricao: Encontra a maior subsequência estritamente crescente de uma sequência. A versão clássica custa O(n^2); com busca binária sobre as caudas mínimas chega a O(n log n).
fonte_ids:
  - clrs
  - mit6006
  - algs4_search
exemplo: Achar a maior sequência de entregas com prazos crescentes sem reordenar a lista original.
quando_usar:
  - Maior ordenação crescente preservando a ordem original
  - Problemas de empilhamento e encadeamento
quando_evitar:
  - Subsequência contígua (use varredura simples)
status: rascunho
publico: false
area: programacao-dinamica
subarea: sequências
classeDoAlgoritmo: programação dinâmica / sequências
entrada: Sequência de n números
saida: Comprimento da LIS e uma subsequência que a realiza
complexidade:
  tempoMelhor: O(n log n)
  tempoMedio: O(n log n)
  tempoPior: O(n log n)
  memoria: O(n)
  observacao: versão O(n^2) usa dp[i]; a de O(n log n) mantém o vetor de caudas
preCondicoes:
  - elementos comparáveis
limitacoes:
  - a versão O(n log n) exige reconstrução adicional para recuperar a subsequência
exemplosDeUso:
  - Empilhamento de caixas, envelopes e tarefas ordenadas
  - Análise de tendências em séries
estruturasDeDados:
  - "[[array|Array]]"
algoritmosRelacionados:
  - "[[busca_binaria|Busca binária]]"
  - "[[lcs|Subsequência comum mais longa (LCS)]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Sequência vazia (LIS 0) ou toda decrescente (LIS 1)
    - Elementos repetidos (decida entre crescente estrita ou não)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Subsequência crescente mais longa (LIS)
<!-- fundamento:gen -->

## Pseudocódigo
```text
função lis(a):
    caudas = []                                // caudas[k] = menor final de uma subsequência de tamanho k+1
    para cada x em a:
        pos = primeira posição em caudas com valor >= x       // busca binária
        se pos == tamanho(caudas): anexar x em caudas
        senão: caudas[pos] = x
    retorne tamanho(caudas)
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
