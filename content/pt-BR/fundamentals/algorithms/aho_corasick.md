---
id: aho_corasick
tipo: algoritmo
nome: Aho-Corasick
descricao: Constrói uma trie dos padrões e acrescenta links de falha, formando um autômato que encontra todos os padrões em uma única passada pelo texto.
fonte_ids:
  - clrs
  - algs4_strings
  - taocp
exemplo: Filtrar milhares de palavras proibidas em um fluxo de mensagens com uma só leitura do texto.
quando_usar:
  - Muitos padrões em um único texto
  - Filtros de conteúdo e detecção de assinaturas
quando_evitar:
  - Um único padrão (KMP ou Horspool bastam)
status: rascunho
publico: false
area: strings
subarea: busca de múltiplos padrões
classeDoAlgoritmo: strings / busca de múltiplos padrões
entrada: Conjunto de padrões e um texto de tamanho n
saida: Todas as ocorrências de todos os padrões
complexidade:
  tempoMelhor: O(n + m + z)
  tempoMedio: O(n + m + z)
  tempoPior: O(n + m + z)
  memoria: O(m)
  observacao: m é a soma dos tamanhos dos padrões e z o número de ocorrências
preCondicoes:
  - conjunto de padrões conhecido antes da busca
limitacoes:
  - memória proporcional ao tamanho total dos padrões
  - reconstruir o autômato ao mudar o conjunto
exemplosDeUso:
  - Muitos padrões ao mesmo tempo (listas de bloqueio, detecção de assinaturas)
  - Busca de dicionários em textos grandes
estruturasDeDados:
  - "[[trie|Trie]]"
algoritmosRelacionados:
  - "[[kmp|Algoritmo KMP]]"
  - "[[algoritmo_z|Algoritmo Z]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Padrões que são sufixos uns dos outros (saídas encadeadas)
    - Padrões repetidos no conjunto
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Aho-Corasick
<!-- fundamento:gen -->

## Pseudocódigo
```text
função construir(padroes):
    montar trie com todos os padrões
    para cada nó em ordem de largura: falha[nó] = maior sufixo próprio que é prefixo na trie
    saida[nó] = padrões que terminam em nó, unidos aos de falha[nó]

função buscar(texto):
    estado = raiz
    para cada caractere c em texto:
        enquanto estado não tem transição c e estado != raiz: estado = falha[estado]
        estado = transição(estado, c) ou raiz
        registrar saida[estado]
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
