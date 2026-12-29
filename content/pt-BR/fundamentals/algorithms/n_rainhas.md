---
id: n_rainhas
tipo: algoritmo
nome: N-rainhas
descricao: Posiciona n rainhas em um tabuleiro n x n sem ataques mútuos, colocando uma rainha por linha e voltando atrás quando uma coluna ou diagonal está em conflito.
fonte_ids:
  - clrs
  - taocp
  - mit6006
exemplo: "Problema clássico para ensinar poda: abandona um ramo assim que uma restrição é violada."
quando_usar:
  - Problemas com restrições e poda
  - Ensino de backtracking
quando_evitar:
  - Tamanhos grandes (use heurísticas ou solvers de restrições)
status: rascunho
publico: false
area: backtracking
subarea: satisfação de restrições
classeDoAlgoritmo: backtracking / satisfação de restrições
entrada: Inteiro n (tamanho do tabuleiro)
saida: Uma ou todas as configurações válidas
complexidade:
  tempoMelhor: O(n!)
  tempoMedio: O(n!)
  tempoPior: O(n!)
  memoria: O(n)
  observacao: a poda reduz muito o espaço explorado na prática
preCondicoes:
  - nenhuma (n >= 4 tem solução, exceto n = 2 e n = 3)
limitacoes:
  - crescimento fatorial no pior caso
  - n grande pede heurísticas
exemplosDeUso:
  - Satisfação de restrições e ensino de backtracking
  - Base de solvers de quebra-cabeças
estruturasDeDados:
  - "[[array|Array]]"
  - "[[pilha|Pilha]]"
algoritmosRelacionados:
  - "[[dfs|Busca em profundidade (DFS)]]"
  - "[[permutacoes_e_subconjuntos|Permutações e subconjuntos]]"
  - "[[sudoku|Resolvedor de Sudoku]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - n igual a 1 (uma solução) e n igual a 2 ou 3 (sem solução)
    - Contagem de soluções que são simétricas
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# N-rainhas
<!-- fundamento:gen -->

## Pseudocódigo
```text
função resolver(linha, n):
    se linha == n: registrar solução ; retorne
    para col de 0 até n-1:
        se seguro(linha, col):                 // coluna e diagonais livres
            colocar rainha em (linha, col)
            resolver(linha + 1, n)
            remover rainha de (linha, col)     // volta atrás
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
