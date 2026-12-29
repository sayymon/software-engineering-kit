---
id: busca_linear
tipo: algoritmo
nome: Busca linear
descricao: Percorre os elementos em ordem até encontrar o valor procurado ou chegar ao fim.
fonte_ids:
  - clrs
  - algs4_search
  - mit6006
exemplo: Procurar um e-mail em uma lista curta e desordenada de contatos.
quando_usar:
  - Sequências pequenas ou desordenadas
  - Uma única busca sobre dados que mudam a todo instante
quando_evitar:
  - Muitas buscas sobre dados grandes (ordene e use busca binária, ou use tabela hash)
status: rascunho
publico: false
area: busca
subarea: sequencial
classeDoAlgoritmo: busca / sequencial
entrada: Sequência de n elementos e um valor alvo
saida: Posição do valor ou ausente
complexidade:
  tempoMelhor: O(1)
  tempoMedio: O(n)
  tempoPior: O(n)
  memoria: O(1)
  observacao: no melhor caso o alvo é o primeiro elemento
preCondicoes:
  - nenhuma
limitacoes:
  - tempo linear em entradas grandes
exemplosDeUso:
  - Dados pequenos ou sem ordem
  - Busca única em sequência que não vale ordenar
estruturasDeDados:
  - "[[array|Array]]"
  - "[[lista_ligada|Lista ligada]]"
algoritmosRelacionados:
  - "[[busca_binaria|Busca binária]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Sequência vazia
    - Valor ausente (percorre tudo) e valores repetidos (retorna a primeira ocorrência)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Busca linear
<!-- fundamento:gen -->

## Pseudocódigo
```text
função busca_linear(a, alvo):
    para i de 0 até n-1:
        se a[i] == alvo: retorne i
    retorne ausente
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
