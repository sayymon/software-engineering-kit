---
id: bellman_ford
tipo: algoritmo
nome: Algoritmo de Bellman-Ford
descricao: Relaxa todas as arestas V-1 vezes para achar menores distâncias, inclusive com pesos negativos, e detecta ciclos de peso negativo com uma passada extra.
fonte_ids:
  - clrs
  - algs4_graphs
  - mit6006
exemplo: "Arbitragem em câmbio: um ciclo de peso negativo nos logaritmos das taxas revela oportunidade de ganho."
quando_usar:
  - Pesos negativos
  - Detectar ciclo negativo
quando_evitar:
  - Pesos não negativos e desempenho importante (use Dijkstra)
status: rascunho
publico: false
area: grafos
subarea: caminho mínimo
classeDoAlgoritmo: grafos / caminho mínimo
entrada: Grafo ponderado (pesos podem ser negativos) e origem
saida: Menores distâncias a partir da origem ou a indicação de ciclo negativo alcançável
complexidade:
  tempoMelhor: O(E)
  tempoMedio: O(V * E)
  tempoPior: O(V * E)
  memoria: O(V)
  observacao: a parada antecipada, quando nenhuma distância muda, reduz o custo médio
preCondicoes:
  - grafo dirigido (ou não dirigido sem arestas negativas)
limitacoes:
  - mais lento que Dijkstra em grafos sem pesos negativos
  - ciclo negativo alcançável invalida as menores distâncias
exemplosDeUso:
  - Grafos com pesos negativos
  - Detecção de ciclos negativos, como em roteamento por vetor de distância (RIP)
estruturasDeDados:
  - "[[grafo|Grafo]]"
algoritmosRelacionados:
  - "[[dijkstra|Algoritmo de Dijkstra]]"
  - "[[floyd_warshall|Algoritmo de Floyd-Warshall]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Ciclo negativo alcançável da origem
    - Grafo sem arestas
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Algoritmo de Bellman-Ford
<!-- fundamento:gen -->

## Pseudocódigo
```text
função bellman_ford(g, origem):
    dist[v] = infinito ; dist[origem] = 0
    repetir V-1 vezes:
        para cada aresta (u, v, w): se dist[u] + w < dist[v]: dist[v] = dist[u] + w
    para cada aresta (u, v, w):
        se dist[u] + w < dist[v]: retorne "ciclo negativo"
    retorne dist
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
