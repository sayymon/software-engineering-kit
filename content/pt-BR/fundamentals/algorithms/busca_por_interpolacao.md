---
id: busca_por_interpolacao
tipo: algoritmo
nome: Busca por interpolação
descricao: Variação da busca binária que estima a posição do alvo pela proporção do valor no intervalo, como quem procura uma palavra no dicionário.
fonte_ids:
  - clrs
  - taocp
  - mit6006
exemplo: Procurar um registro por data em um arquivo de log uniformemente distribuído no tempo.
quando_usar:
  - Dados numéricos ordenados e uniformes em grande volume
  - Dados em memória externa onde cada acesso é caro
quando_evitar:
  - Distribuição enviesada ou chaves não numéricas (prefira busca binária)
status: rascunho
publico: false
area: busca
subarea: em sequência ordenada
classeDoAlgoritmo: busca / em sequência ordenada
entrada: Vetor ordenado de números distribuídos de forma aproximadamente uniforme e um alvo
saida: Posição do valor ou ausente
complexidade:
  tempoMelhor: O(1)
  tempoMedio: O(log log n)
  tempoPior: O(n)
  memoria: O(1)
  observacao: O(log log n) em média com distribuição uniforme; O(n) em distribuições muito enviesadas
preCondicoes:
  - vetor ordenado
  - valores numéricos com distribuição aproximadamente uniforme
limitacoes:
  - degrada para O(n) em distribuições enviesadas
  - restrita a chaves numéricas
exemplosDeUso:
  - Grandes tabelas ordenadas de números uniformes
  - Índices de séries temporais regulares
estruturasDeDados:
  - "[[array|Array]]"
algoritmosRelacionados:
  - "[[busca_binaria|Busca binária]]"
  - "[[busca_exponencial|Busca exponencial]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Todos os valores iguais (divisão por zero na estimativa)
    - Alvo fora do intervalo [a[lo], a[hi]]
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Busca por interpolação
<!-- fundamento:gen -->

## Pseudocódigo
```text
função busca_interpolacao(a, alvo):
    lo = 0 ; hi = n - 1
    enquanto lo <= hi e a[lo] <= alvo e alvo <= a[hi]:
        se a[hi] == a[lo]: sair do laço
        pos = lo + (alvo - a[lo]) * (hi - lo) / (a[hi] - a[lo])
        se a[pos] == alvo: retorne pos
        se a[pos] < alvo: lo = pos + 1
        senão: hi = pos - 1
    retorne (a[lo] == alvo) ? lo : ausente
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
