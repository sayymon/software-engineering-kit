---
id: prim
tipo: algoritmo
nome: Algoritmo de Prim
descricao: Cresce a árvore a partir de um vértice, escolhendo sempre a aresta de menor peso que liga a árvore a um vértice novo, com uma fila de prioridade.
fonte_ids:
  - clrs
  - algs4_graphs
  - mit6006
exemplo: Planejar a malha de menor custo que conecta cidades a partir de uma central.
quando_usar:
  - Grafos densos
  - Crescimento incremental a partir de uma origem
quando_evitar:
  - Lista de arestas já ordenada (Kruskal)
status: rascunho
publico: false
area: grafos
subarea: árvore geradora mínima
classeDoAlgoritmo: grafos / árvore geradora mínima
entrada: Grafo não dirigido, conexo e ponderado
saida: Árvore geradora de menor peso total
complexidade:
  tempoMelhor: O(E log V)
  tempoMedio: O(E log V)
  tempoPior: O(E log V)
  memoria: O(V)
  observacao: com heap binário; O(E + V log V) com heap de Fibonacci
preCondicoes:
  - grafo não dirigido e conexo
limitacoes:
  - somente grafos não dirigidos
  - em grafos esparsos Kruskal costuma ser mais simples
exemplosDeUso:
  - Grafos densos representados por lista de adjacência
  - Construção incremental de uma rede a partir de um nó
estruturasDeDados:
  - "[[grafo|Grafo]]"
  - "[[heap|Heap e fila de prioridade]]"
algoritmosRelacionados:
  - "[[dijkstra|Algoritmo de Dijkstra]]"
  - "[[kruskal|Algoritmo de Kruskal]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Grafo desconexo (cobre apenas a componente inicial)
    - Pesos iguais (qualquer MST válida)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Algoritmo de Prim
<!-- fundamento:gen -->

## Pseudocódigo
```text
função prim(g, inicio):
    na_arvore[inicio] = verdadeiro ; fila = arestas de inicio
    enquanto fila não está vazia:
        (w, u, v) = extrair_minimo(fila)
        se na_arvore[v]: continuar
        na_arvore[v] = verdadeiro ; anexar (u, v, w) em arvore
        inserir em fila as arestas de v para vértices fora da árvore
    retorne arvore
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
