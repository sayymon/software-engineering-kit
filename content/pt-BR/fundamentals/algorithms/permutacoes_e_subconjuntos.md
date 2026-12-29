---
id: permutacoes_e_subconjuntos
tipo: algoritmo
nome: Permutações e subconjuntos
descricao: Gera todas as permutações (n!) ou todos os subconjuntos (2^n) de um conjunto escolhendo, para cada posição ou elemento, uma opção e desfazendo a escolha.
fonte_ids:
  - clrs
  - taocp
  - mit6006
exemplo: Testar todas as combinações de parâmetros de uma configuração para achar a melhor (grid search) em espaços pequenos.
quando_usar:
  - Enumeração completa em espaços pequenos
  - Base para backtracking com poda
quando_evitar:
  - Espaços grandes sem poda
status: rascunho
publico: false
area: backtracking
subarea: enumeração
classeDoAlgoritmo: backtracking / enumeração
entrada: Conjunto de n elementos
saida: Todas as permutações ou todos os subconjuntos
complexidade:
  tempoMelhor: O(2^n)
  tempoMedio: O(2^n)
  tempoPior: O(2^n)
  memoria: O(n)
  observacao: "subconjuntos: O(2^n); permutações: O(n!) para n! resultados"
preCondicoes:
  - n pequeno (a saída cresce exponencialmente ou fatorialmente)
limitacoes:
  - inviável para n acima de cerca de 20 em subconjuntos e 10 em permutações
exemplosDeUso:
  - Testes combinatórios e enumeração de configurações
  - Base de soluções de busca exaustiva com poda
estruturasDeDados:
  - "[[array|Array]]"
  - "[[pilha|Pilha]]"
algoritmosRelacionados:
  - "[[n_rainhas|N-rainhas]]"
  - "[[soma_de_subconjuntos|Soma de subconjuntos]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - "Conjunto vazio (um subconjunto: o vazio)"
    - Elementos repetidos produzem resultados duplicados (use ordenação e pulo)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Permutações e subconjuntos
<!-- fundamento:gen -->

## Pseudocódigo
```text
função subconjuntos(i, atual, a):
    se i == n: registrar copia(atual) ; retorne
    subconjuntos(i + 1, atual, a)                 // sem o elemento i
    anexar a[i] em atual
    subconjuntos(i + 1, atual, a)                 // com o elemento i
    remover último de atual                      // volta atrás
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
