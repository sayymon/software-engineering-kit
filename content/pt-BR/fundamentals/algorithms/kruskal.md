---
id: kruskal
tipo: algoritmo
nome: Algoritmo de Kruskal
descricao: Ordena as arestas por peso e as adiciona uma a uma se não formarem ciclo, verificando com Union-Find, até conectar todos os vértices.
fonte_ids:
  - clrs
  - algs4_graphs
  - mit6006
exemplo: Projetar a rede de cabos de menor custo total que conecta todos os escritórios.
quando_usar:
  - Grafos esparsos com lista de arestas
  - Quando a ordenação das arestas já existe
quando_evitar:
  - Grafos densos (Prim com heap pode ser melhor)
status: rascunho
publico: false
area: grafos
subarea: árvore geradora mínima
classeDoAlgoritmo: grafos / árvore geradora mínima
entrada: Grafo não dirigido, conexo e ponderado
saida: Conjunto de V-1 arestas de menor peso total que conecta todos os vértices
complexidade:
  tempoMelhor: O(E log E)
  tempoMedio: O(E log E)
  tempoPior: O(E log E)
  memoria: O(V)
  observacao: dominado pela ordenação das arestas; O(E log V) equivalente
preCondicoes:
  - grafo não dirigido
  - grafo conexo para obter uma única árvore (senão resulta uma floresta)
limitacoes:
  - não se aplica a grafos dirigidos (árvore geradora mínima é conceito não dirigido)
  - ordenar todas as arestas pesa em grafos densos
exemplosDeUso:
  - Projeto de redes (energia, fibra, dutos)
  - Agrupamento hierárquico (clustering de linkage simples)
estruturasDeDados:
  - "[[grafo|Grafo]]"
  - "[[union_find|Union-Find]]"
algoritmosRelacionados:
  - "[[prim|Algoritmo de Prim]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Grafo desconexo (devolve floresta geradora)
    - Arestas com pesos iguais (várias árvores mínimas válidas)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Algoritmo de Kruskal
<!-- fundamento:gen -->

## Pseudocódigo
```text
função kruskal(vertices, arestas):
    ordenar arestas por peso crescente
    uf = Union-Find(vertices) ; arvore = []
    para cada (u, v, w) em arestas:
        se uf.find(u) != uf.find(v):
            uf.union(u, v) ; anexar (u, v, w) em arvore
    retorne arvore
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
