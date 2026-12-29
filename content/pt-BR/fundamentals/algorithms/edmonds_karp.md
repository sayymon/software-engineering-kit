---
id: edmonds_karp
tipo: algoritmo
nome: Fluxo máximo (Edmonds-Karp)
descricao: Implementação do método de Ford-Fulkerson que busca o caminho de aumento mais curto com BFS no grafo residual, garantindo O(V * E^2).
fonte_ids:
  - clrs
  - algs4_graphs
  - mit6006
exemplo: Calcular quantos pedidos por minuto uma rede de entregas com capacidades limitadas consegue escoar da origem ao destino.
quando_usar:
  - Fluxo e corte mínimo em redes de tamanho moderado
  - Emparelhamento bipartido
quando_evitar:
  - Redes muito grandes (use Dinic ou push-relabel)
status: rascunho
publico: false
area: grafos
subarea: fluxo em redes
classeDoAlgoritmo: grafos / fluxo em redes
entrada: Rede de fluxo com capacidades, origem s e destino t
saida: Valor do fluxo máximo e o fluxo em cada aresta
complexidade:
  tempoMelhor: O(V * E)
  tempoMedio: O(V * E^2)
  tempoPior: O(V * E^2)
  memoria: O(V + E)
  observacao: o limite O(V * E^2) vale para capacidades quaisquer
preCondicoes:
  - capacidades não negativas
  - uma origem e um destino
limitacoes:
  - mais lento que Dinic ou push-relabel em redes grandes
  - grafo residual duplica as arestas na memória
exemplosDeUso:
  - Alocação de capacidade em redes e logística
  - Emparelhamento máximo em grafos bipartidos e corte mínimo
estruturasDeDados:
  - "[[fila|Fila]]"
  - "[[grafo|Grafo]]"
algoritmosRelacionados:
  - "[[bfs|Busca em largura (BFS)]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Origem igual ao destino
    - Arestas antiparalelas (use arestas reversas no grafo residual)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Fluxo máximo (Edmonds-Karp)
<!-- fundamento:gen -->

## Pseudocódigo
```text
função edmonds_karp(g, s, t):
    fluxo = 0
    repetir:
        caminho = bfs_residual(g, s, t)             // caminho com capacidade residual positiva
        se caminho não existe: retorne fluxo
        gargalo = menor capacidade residual em caminho
        para cada aresta (u, v) em caminho: residual[u][v] -= gargalo ; residual[v][u] += gargalo
        fluxo = fluxo + gargalo
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
