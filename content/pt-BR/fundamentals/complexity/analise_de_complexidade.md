---
id: analise_de_complexidade
tipo: abordagem
nome: Análise de complexidade
descricao: Mede como o custo de tempo e de memória de um algoritmo cresce com o tamanho da entrada, independente da máquina ou da linguagem.
exemplo: Uma busca linear em 1 milhão de itens faz até 1 milhão de comparações; a busca binária faz cerca de 20 em uma lista ordenada.
quando_usar:
  - Ao escolher entre algoritmos e estruturas para um volume que pode crescer.
  - Ao explicar por que uma consulta ou um processamento fica lento quando os dados aumentam.
  - Ao revisar um laço aninhado ou uma chamada cara dentro de um laço.
quando_evitar:
  - Como única medida de desempenho; constantes, cache, I/O e distribuição também decidem.
  - Para entradas pequenas em que a diferença entre as classes é irrelevante.
status: rascunho
publico: false
fonte_ids:
  - clrs
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - algoritmos
  - desempenho
---
# Análise de complexidade
Complexidade descreve o crescimento, não o tempo em segundos. A notação assintótica compara funções quando a entrada tende a crescer: O para o limite superior, Ω para o inferior e Θ para o mesmo crescimento nos dois sentidos.

## O que medir
- Tempo: número de operações relevantes, não linhas de código.
- Espaço: memória auxiliar, pilha de recursão, buffers e estruturas temporárias.
- Pior caso, caso médio e melhor caso, com a distribuição de entrada que cada um assume.
- Custo amortizado: o custo médio de uma sequência de operações, como o crescimento de um array dinâmico.

## Classes comuns
| Classe | Crescimento | Exemplo no kit |
|---|---|---|
| O(1) | constante | Acesso a um índice de array |
| O(log n) | divide a entrada | [[busca_binaria|Busca binária]], [[arvore_binaria_de_busca|Árvore binária de busca]] |
| O(n) | percorre a entrada | [[busca_linear|Busca linear]] |
| O(n log n) | divide e combina | [[merge_sort|Merge sort]], [[heap_sort|Heap sort]] |
| O(n²) | compara pares | [[insertion_sort|Insertion sort]], [[selection_sort|Selection sort]] |
| O(2^n) | explora subconjuntos | [[soma_de_subconjuntos|Soma de subconjuntos]] |
| O(n!) | explora permutações | [[permutacoes_e_subconjuntos|Permutações]] |

## Como estimar
1. Identifique a entrada e a operação que domina o custo.
2. Conte laços: um laço sobre n custa O(n); dois aninhados costumam custar O(n²).
3. Em recursão, escreva a recorrência e resolva por expansão, árvore de recursão ou método mestre.
4. Verifique se há chamadas escondidas: ordenar dentro do laço, busca linear dentro de outro laço, serialização repetida.
5. Separe o custo de CPU do custo de I/O, rede e banco; o segundo costuma dominar.

## Armadilhas
- Constantes grandes: um O(n log n) com fator alto pode perder para um O(n²) em entradas pequenas.
- Cache e localidade de memória mudam a medição real.
- Complexidade de pior caso não prevê a latência de rede ou a contenção de um banco.
- Amortização não significa que toda operação é barata; o pico existe.
- Otimizar sem medir costuma trocar um gargalo por outro.

Relacionado: [[concorrencia_e_paralelismo|Concorrência e paralelismo]], [[modelagem_indices_e_transacoes|Modelagem, índices e transações]] e [[tabela_hash|Tabela hash]].
