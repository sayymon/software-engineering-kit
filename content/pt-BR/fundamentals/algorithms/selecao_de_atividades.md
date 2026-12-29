---
id: selecao_de_atividades
tipo: algoritmo
nome: Seleção de atividades
descricao: Escolhe o maior número de atividades compatíveis (sem sobreposição) ordenando por horário de término e pegando sempre a próxima que começa depois do término da última escolhida.
fonte_ids:
  - clrs
  - mit6006
  - taocp
exemplo: Reservar o maior número de reuniões em uma única sala sem conflito de horário.
quando_usar:
  - Maximizar a quantidade de itens compatíveis
  - Escalonamento de intervalos
quando_evitar:
  - Atividades com pesos ou valores diferentes (use programação dinâmica)
status: rascunho
publico: false
area: guloso
subarea: escalonamento
classeDoAlgoritmo: algoritmos gulosos / escalonamento
entrada: Lista de n atividades com início e fim
saida: Maior conjunto de atividades mutuamente compatíveis
complexidade:
  tempoMelhor: O(n log n)
  tempoMedio: O(n log n)
  tempoPior: O(n log n)
  memoria: O(1)
  observacao: dominado pela ordenação por horário de término
preCondicoes:
  - nenhuma
limitacoes:
  - maximiza a quantidade de atividades, e não o valor ou a duração total
  - pesos nas atividades exigem programação dinâmica
exemplosDeUso:
  - Agendamento de salas, janelas de manutenção e tarefas
  - Escalonamento de intervalos sem sobreposição
estruturasDeDados:
  - "[[array|Array]]"
  - "[[heap|Heap e fila de prioridade]]"
algoritmosRelacionados:
  - "[[huffman|Codificação de Huffman]]"
  - "[[mochila_fracionaria|Mochila fracionária]]"
padroes: []
implementacao:
  linguagemReferencia: Python
  versao: não verificado
  bibliotecaPadrao: implementação própria
  casosDeBorda:
    - Atividades que terminam e começam no mesmo instante
    - Atividades idênticas
aliases: []
dataVerificacao: 2026-11-23
tags:
  - algoritmo
---
# Seleção de atividades
<!-- fundamento:gen -->

## Pseudocódigo
```text
função selecionar(atividades):
    ordenar atividades por fim crescente
    escolhidas = [] ; ultimo_fim = -infinito
    para cada a em atividades:
        se a.inicio >= ultimo_fim: anexar a em escolhidas ; ultimo_fim = a.fim
    retorne escolhidas
```
## Relacionamentos
- **Hub:** [[hub_fundamentals|Mapa de Fundamentos de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
