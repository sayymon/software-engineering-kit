---
id: troco_dp
tipo: algoritmo
nome: Troco com menor número de moedas (programação dinâmica)
descricao: Calcula o menor número de moedas que soma um valor, para qualquer conjunto de moedas, com dp[v] igual ao mínimo de moedas para o valor v.
fonte_ids:
  - clrs
  - mit6006
exemplo: Calcular o menor número de cédulas e moedas para um pagamento em qualquer sistema monetário.
quando_usar:
  - Denominações arbitrárias
  - Garantir o ótimo quando o guloso não é seguro
quando_evitar:
  - Sistema canônico em que o guloso basta e é mais simples
status: rascunho
publico: false
area: programacao-dinamica
subarea: otimização com capacidade
classeDoAlgoritmo: programação dinâmica / otimização com capacidade
entrada: Lista de denominações e valor alvo V
saida: Menor número de moedas (ou impossível) e as moedas usadas
complexidade:
  tempoMelhor: O(V * k)
  tempoMedio: O(V * k)
  tempoPior: O(V * k)
  memoria: O(V)
  observacao: k é o número de denominações
preCondicoes:
  - denominações inteiras positivas
limitacoes:
  - tempo pseudo-polinomial em V
  - valores muito grandes pedem outras abordagens
exemplosDeUso:
  - Sistemas de moedas arbitrários, em que o guloso pode falhar
  - Pagamentos e preços com troco mínimo
estruturasDeDados:
  - "[[array|Array]]"
algoritmosRelacionados:
  - "[[mochila_0_1|Problema da mochila 0-1]]"
  - "[[troco_guloso|Troco guloso]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Valor zero (zero moedas)
    - Valor impossível com as denominações dadas
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Troco com menor número de moedas (programação dinâmica)
<!-- fundamento:gen -->

## Pseudocódigo
```text
função troco(moedas, V):
    dp[0] = 0 ; dp[1..V] = infinito
    para v de 1 até V:
        para cada c em moedas:
            se c <= v e dp[v - c] + 1 < dp[v]: dp[v] = dp[v - c] + 1
    retorne dp[V] (ou "impossível" se infinito)
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
