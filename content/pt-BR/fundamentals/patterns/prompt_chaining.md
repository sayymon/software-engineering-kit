---
id: prompt_chaining
tipo: padrao
nome: Prompt Chaining
aliases:
  - Encadeamento de prompts
descricao: Decompõe a tarefa em uma sequência fixa de chamadas de LLM, em que a saída de cada etapa alimenta a seguinte, com verificações intermediárias opcionais.
fonte_ids:
  - anthropic_agents
  - gcp_agentic_patterns
  - azure_ai_agent_patterns
exemplo: Primeiro o modelo gera um roteiro, depois valida o tom e por fim traduz o texto final.
quando_usar:
  - Tarefas decomponíveis em passos fixos (rascunho, revisão, tradução)
  - Troca de latência por precisão em cada etapa
  - Pontos de validação entre etapas (gates)
quando_evitar:
  - Tarefas simples que um prompt resolve
  - Fluxos que exigem decisões dinâmicas sobre os passos (use ReAct ou Orchestrator-Workers)
status: publicado
categorias:
  - "[[orquestracao_llm|Orquestração de LLM]]"
  - "[[framework_agentes|Framework de agentes]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Um prompt único para uma tarefa composta gera resultados inconsistentes, e cada subproblema se beneficia de instruções focadas.
tradeoffs:
  - "Ganha: precisão e depuração por etapa; paga: latência e custo somados"
  - "Ganha: previsibilidade; paga: rigidez quando a tarefa foge do roteiro previsto"
consequencias:
  - Cada etapa deve ter entrada e saída tipadas (Structured Output)
  - Falhas em uma etapa precisam de tratamento explícito
padroes:
  - "[[evaluator_optimizer|Evaluator-Optimizer]]"
  - "[[parallelization_llm|Parallelization]]"
  - "[[routing_llm|Routing]]"
  - "[[structured_output|Structured Output]]"
casosDeUso:
  - "[[geracao_de_conteudo|Geração de conteúdo]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[redacao_e_copywriting|Redação e copywriting]]"
  - "[[resumo_de_documentos|Resumo de documentos]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Prompt Chaining
<!-- padrao:gen -->

## A ideia
Uma linha de montagem: cada chamada ao modelo faz uma parte pequena e passa adiante. No meio, o seu código confere.

```mermaid
flowchart TD
  A["Faz o roteiro"]:::base --> C{"Tem as 4 seções pedidas?"}:::foco
  C -- "sim" --> B["Escreve o texto"]:::base --> D["Traduz"]:::bom
  C -- "não" --> X["Para e avisa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O erro aparece na etapa em que nasce, e não só no fim.

## Se você está começando
Tente primeiro **uma** chamada com uma boa instrução. Divida quando ela falhar sempre no mesmo ponto: esse ponto vira uma etapa.

## Erros comuns
- Não conferir entre as etapas. O erro da primeira cresce nas seguintes.
- Conferir com outro modelo o que um código simples resolve, como contar seções.
- Passar adiante tudo o que já foi dito. Passe só o que a próxima etapa precisa.
- Dividir demais. Cada etapa soma demora e custo.

## Qual escolher
- **Prompt Chaining:** os passos são conhecidos e têm ordem.
- **[[parallelization_llm|Parallelization]]:** os passos não dependem uns dos outros.
- **[[routing_llm|Routing]]:** cada pedido segue um caminho diferente.
- **[[react_agente|ReAct]]:** não dá para saber os passos antes de começar.

## Para quem já tem experiência
- Guarde a saída de cada etapa. Você retoma do meio e avalia cada uma em separado.
- Cada etapa pode usar um modelo diferente. Comece pelo mais barato que passa na avaliação dela.
- É o fluxo mais fácil de testar; só saia dele com motivo.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
