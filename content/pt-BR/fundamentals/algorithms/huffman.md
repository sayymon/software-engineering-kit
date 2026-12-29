---
id: huffman
tipo: algoritmo
nome: Codificação de Huffman
descricao: Constrói um código de prefixo ótimo juntando repetidamente os dois símbolos de menor frequência com uma fila de prioridade. Símbolos frequentes recebem códigos curtos.
fonte_ids:
  - clrs
  - algs4_strings
  - taocp
exemplo: Compressão de arquivos (base do DEFLATE usado em ZIP e PNG) atribui menos bits aos caracteres mais comuns.
quando_usar:
  - Compressão sem perda por símbolo
  - Códigos de comprimento variável
quando_evitar:
  - Dados com forte correlação entre símbolos (use LZ77 ou LZW)
status: rascunho
publico: false
area: guloso
subarea: compressão
classeDoAlgoritmo: algoritmos gulosos / compressão
entrada: Símbolos com suas frequências
saida: Árvore de Huffman e tabela de códigos binários
complexidade:
  tempoMelhor: O(n log n)
  tempoMedio: O(n log n)
  tempoPior: O(n log n)
  memoria: O(n)
  observacao: n é o número de símbolos distintos
preCondicoes:
  - frequências conhecidas (ou medidas em uma primeira passada)
limitacoes:
  - ótimo entre códigos de prefixo por símbolo, mas não capta padrões entre símbolos (LZ e outros)
  - a tabela de códigos precisa acompanhar os dados
exemplosDeUso:
  - Compressão de dados sem perda (arquivos, imagens)
  - Codificações de comprimento variável
estruturasDeDados:
  - "[[array|Array]]"
  - "[[heap|Heap e fila de prioridade]]"
algoritmosRelacionados:
  - "[[selecao_de_atividades|Seleção de atividades]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Um único símbolo distinto (código de 1 bit por convenção)
    - Frequências iguais (várias árvores ótimas)
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Codificação de Huffman
<!-- fundamento:gen -->

## Pseudocódigo
```text
função huffman(frequencias):
    fila = nós folha ordenados por frequência (heap mínimo)
    enquanto tamanho(fila) > 1:
        a = extrair_minimo(fila) ; b = extrair_minimo(fila)
        inserir(fila, Nó(freq = a.freq + b.freq, esquerda = a, direita = b))
    retorne extrair_minimo(fila)           // raiz; esquerda = 0, direita = 1
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
