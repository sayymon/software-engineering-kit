---
id: quickselect
tipo: algoritmo
nome: Quickselect
descricao: Encontra o k-ésimo menor elemento particionando como o Quick Sort, mas recursando só no lado que contém a posição k. Custa O(n) em média.
fonte_ids:
  - clrs
  - algs4_sort
  - taocp
exemplo: Calcular a mediana ou o percentil 95 de latências sem ordenar o conjunto inteiro.
quando_usar:
  - Mediana, percentis e top-k
  - Quando a ordenação completa é desnecessária
quando_evitar:
  - Várias consultas de posição sobre os mesmos dados (ordene uma vez)
status: rascunho
publico: false
area: divisao-e-conquista
subarea: seleção
classeDoAlgoritmo: divisão e conquista / seleção
entrada: Array de n elementos e um índice k
saida: O k-ésimo menor elemento
complexidade:
  tempoMelhor: O(n)
  tempoMedio: O(n)
  tempoPior: O(n^2)
  memoria: O(1)
  observacao: pior caso com pivôs ruins; mediana das medianas dá O(n) garantido
preCondicoes:
  - 0 <= k < n
limitacoes:
  - pior caso quadrático com pivôs ruins
  - reordena o array de entrada
exemplosDeUso:
  - Medianas, percentis e top-k sem ordenação completa
  - Estatísticas rápidas em grandes volumes
estruturasDeDados:
  - "[[array|Array]]"
  - "[[heap|Heap e fila de prioridade]]"
algoritmosRelacionados:
  - "[[par_de_pontos_mais_proximo|Par de pontos mais próximo]]"
  - "[[quick_sort|Quick Sort]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - k igual ao primeiro ou último índice
    - Muitos elementos repetidos
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Quickselect
<!-- fundamento:gen -->

## Pseudocódigo
```text
função quickselect(a, lo, hi, k):
    se lo == hi: retorne a[lo]
    p = particionar(a, lo, hi)
    se k == p: retorne a[p]
    se k < p: retorne quickselect(a, lo, p - 1, k)
    retorne quickselect(a, p + 1, hi, k)
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
