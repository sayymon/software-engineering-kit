---
id: dfs
tipo: algoritmo
nome: Busca em profundidade (DFS)
descricao: Explora cada ramo do grafo até o fim antes de voltar (backtracking natural), usando recursão ou uma pilha explícita.
fonte_ids:
  - clrs
  - algs4_graphs
  - mit6006
exemplo: Detectar ciclos em um grafo de dependências de pacotes.
quando_usar:
  - Ciclos, componentes e dependências
  - Exploração exaustiva de caminhos
quando_evitar:
  - Menor caminho (use BFS ou Dijkstra)
status: rascunho
publico: false
area: grafos
subarea: travessia
classeDoAlgoritmo: grafos / travessia
entrada: Grafo e vértice de origem
saida: Ordem de descoberta e de término, pais e classificação das arestas
complexidade:
  tempoMelhor: O(V + E)
  tempoMedio: O(V + E)
  tempoPior: O(V + E)
  memoria: O(V)
  observacao: pilha de recursão pode chegar a O(V)
preCondicoes:
  - grafo representado por lista de adjacência
limitacoes:
  - recursão profunda pode estourar a pilha (use pilha explícita)
  - não entrega menores caminhos
exemplosDeUso:
  - Detecção de ciclos, componentes conexos e ordenação topológica
  - Resolver labirintos e explorar espaços de estados
estruturasDeDados:
  - "[[grafo|Grafo]]"
  - "[[pilha|Pilha]]"
algoritmosRelacionados:
  - "[[bfs|Busca em largura (BFS)]]"
  - "[[tarjan_scc|Componentes fortemente conexos (Tarjan)]]"
  - "[[n_rainhas|N-rainhas]]"
  - "[[ordenacao_topologica|Ordenação topológica]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Grafo com milhões de vértices em cadeia (estouro de pilha na versão recursiva)
    - Grafo desconexo exige iniciar de cada vértice não visitado
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Busca em profundidade (DFS)
<!-- fundamento:gen -->

## Pseudocódigo
```text
função dfs(g, u):
    visitado[u] = verdadeiro ; entrada[u] = relógio++
    para cada v em g.adj[u]:
        se não visitado[v]: pai[v] = u ; dfs(g, v)
    saida[u] = relógio++
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
