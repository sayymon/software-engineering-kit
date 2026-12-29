---
id: raia
tipo: abordagem
nome: "Raia"
glossario: true
aliases:
  - "lane"
  - "swimlane"
descricao: "Uma faixa do diagrama que reúne os passos de um mesmo assunto ou responsável, para ver quem faz o quê e onde o trabalho muda de mãos."
exemplo: "No diagrama de um defeito, os passos de reprodução ficam numa raia e os de correção em outra. A seta que cruza de uma para a outra mostra a passagem."
quando_usar:
  - "Ao desenhar um processo em que o trabalho passa por mais de um grupo"
  - "Ao procurar onde o trabalho para esperando outra pessoa"
quando_evitar:
  - "Em um fluxo curto feito por uma pessoa só"
status: rascunho
publico: false
fonte_ids:
  - omg_bpmn
  - bpmn_primer
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - processo
---
# Raia
O nome vem das raias de uma piscina. Na modelagem de processos, cada faixa agrupa passos por responsável, por área ou por etapa. O critério deve ser um só no mesmo diagrama.

## Como ler
1. Ache o início e siga as setas.
2. Observe em que raia cada passo está.
3. Dê atenção às setas que mudam de raia: ali o trabalho troca de mãos, e é onde costuma esperar.

## Erros comuns
- Misturar critérios, com uma raia por pessoa e outra por etapa.
- Criar uma raia para cada passo, o que tira o sentido do agrupamento.

Relacionado: [[modelagem_de_processo|Diagrama de processo]] e [[tarefa_do_fluxo|Tarefa]].
