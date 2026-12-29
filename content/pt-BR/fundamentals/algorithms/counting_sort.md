---
id: counting_sort
tipo: algoritmo
nome: Counting Sort
descricao: Conta quantas vezes cada chave inteira aparece e calcula as posições finais por soma acumulada, sem comparar elementos entre si.
fonte_ids:
  - clrs
  - algs4_strings
  - mit6006
exemplo: Ordenar notas de 0 a 100 de milhões de alunos contando ocorrências de cada valor.
quando_usar:
  - Chaves inteiras com intervalo pequeno
  - Etapa estável de outros algoritmos (Radix Sort)
quando_evitar:
  - Intervalo de chaves muito grande
  - Chaves não inteiras sem mapeamento para inteiros
status: rascunho
publico: false
area: ordenacao
subarea: sem comparação
classeDoAlgoritmo: ordenação / sem comparação
entrada: Array de n inteiros em um intervalo [0, k]
saida: Array ordenado (estável quando a contagem é percorrida de trás para frente)
complexidade:
  tempoMelhor: O(n + k)
  tempoMedio: O(n + k)
  tempoPior: O(n + k)
  memoria: O(n + k)
  observacao: k é o tamanho do intervalo das chaves
preCondicoes:
  - chaves inteiras em intervalo pequeno e conhecido [0, k]
limitacoes:
  - memória e tempo crescem com k
  - restrito a chaves discretas
exemplosDeUso:
  - Chaves inteiras com intervalo pequeno em relação a n
  - Passo interno do Radix Sort
estruturasDeDados:
  - "[[array|Array]]"
algoritmosRelacionados:
  - "[[quick_sort|Quick Sort]]"
  - "[[radix_sort|Radix Sort]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - k muito maior que n (o custo domina)
    - Chaves negativas exigem deslocar o intervalo
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Counting Sort
<!-- fundamento:gen -->

## Pseudocódigo
```text
função counting_sort(a, k):
    cont[0..k] = 0
    para cada x em a: cont[x] = cont[x] + 1
    para v de 1 até k: cont[v] = cont[v] + cont[v-1]          // posições finais
    para i de n-1 até 0, passo -1:                            // estável
        cont[a[i]] = cont[a[i]] - 1
        saida[cont[a[i]]] = a[i]
    retorne saida
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
