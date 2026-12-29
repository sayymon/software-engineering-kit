---
id: floyd_warshall
tipo: algoritmo
nome: Algoritmo de Floyd-Warshall
descricao: Programação dinâmica sobre vértices intermediários que calcula a menor distância entre todos os pares de vértices em O(V^3).
fonte_ids:
  - clrs
  - algs4_graphs
  - mit6006
exemplo: Tabela de distâncias entre todas as cidades de uma rede para consulta instantânea.
quando_usar:
  - Todos os pares em grafos pequenos ou densos
  - Fecho transitivo
quando_evitar:
  - Grafos grandes e esparsos (rode Dijkstra a partir de cada origem)
status: rascunho
publico: false
area: grafos
subarea: caminho mínimo entre todos os pares
classeDoAlgoritmo: grafos / caminho mínimo entre todos os pares
entrada: Matriz de pesos de um grafo com V vértices
saida: Matriz com as menores distâncias entre todos os pares
complexidade:
  tempoMelhor: O(V^3)
  tempoMedio: O(V^3)
  tempoPior: O(V^3)
  memoria: O(V^2)
  observacao: pode armazenar a matriz de predecessores para reconstruir caminhos
preCondicoes:
  - sem ciclos de peso negativo
limitacoes:
  - "cúbico: inviável para V muito grande"
  - ciclos negativos corrompem os resultados
exemplosDeUso:
  - Grafos pequenos e densos em que todos os pares importam
  - Fecho transitivo (alcançabilidade entre todos os pares)
estruturasDeDados:
  - "[[array|Array]]"
  - "[[grafo|Grafo]]"
algoritmosRelacionados:
  - "[[bellman_ford|Algoritmo de Bellman-Ford]]"
  - "[[dijkstra|Algoritmo de Dijkstra]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Diagonal inicial zero e ausência de aresta como infinito
    - Detecção de ciclo negativo (dist[i][i] < 0)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Algoritmo de Floyd-Warshall
<!-- fundamento:gen -->

## Pseudocódigo
```text
função floyd_warshall(dist):          // dist[i][j] inicial: peso da aresta, infinito, ou 0 se i == j
    para k de 0 até V-1:
        para i de 0 até V-1:
            para j de 0 até V-1:
                se dist[i][k] + dist[k][j] < dist[i][j]: dist[i][j] = dist[i][k] + dist[k][j]
    retorne dist
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
