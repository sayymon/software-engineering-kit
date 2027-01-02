---
id: orchestrator_workers
tipo: padrao
nome: Orchestrator-Workers
aliases:
  - Orquestrador e Workers
descricao: Um LLM orquestrador divide dinamicamente a tarefa em subtarefas, delega a workers (LLMs ou ferramentas) e sintetiza os resultados.
fonte_ids:
  - anthropic_agents
  - azure_ai_agent_patterns
  - gcp_agentic_patterns
  - anthropic_pesquisa_multiagente
exemplo: O orquestrador lista os arquivos afetados por uma refatoração e delega a edição de cada um a um worker.
quando_usar:
  - Mudanças de código em múltiplos arquivos
  - Pesquisa com fontes e subtemas imprevisíveis
  - Tarefas em que o número de subtarefas varia
quando_evitar:
  - Subtarefas fixas e conhecidas (use Parallelization ou Prompt Chaining)
  - Tarefas pequenas em que a coordenação custa mais que o trabalho
status: publicado
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Tarefas cujas subtarefas não são conhecidas de antemão (mudanças em vários arquivos, pesquisa ampla) não cabem em um fluxo fixo.
tradeoffs:
  - "Ganha: adaptação ao tamanho e à forma da tarefa; paga: custo e latência da orquestração"
  - "Ganha: workers especializados com contexto enxuto; paga: perda de contexto entre workers se o resumo for ruim"
consequencias:
  - O orquestrador precisa de contratos claros de entrada e saída dos workers
  - Observabilidade por subtarefa é indispensável
padroes:
  - "[[multi_agent|Multi-Agent]]"
  - "[[parallelization_llm|Parallelization]]"
  - "[[plan_and_execute|Plan-and-Execute]]"
  - "[[routing_llm|Routing]]"
casosDeUso:
  - "[[sistemas_multiagentes|Sistemas multiagentes]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
variacoes: []
notaCompleta:
  - "[[sistemas_multiagentes|Sistemas Multiagentes]]"
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Orchestrator-Workers
<!-- padrao:gen -->

## A ideia
É o mestre de obras: olha o serviço, decide quais tarefas existem, distribui e junta tudo no fim.

```mermaid
flowchart TD
  T["Trocar o nome de um campo no sistema"]:::base --> O["Orquestrador: descobre o que muda"]:::foco
  O --> A["Tela"]:::bom
  O --> B["API"]:::bom
  O --> C["Relatório"]:::bom
  A --> J["Orquestrador junta e confere"]:::foco
  B --> J
  C --> J
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Ninguém sabia antes que seriam três tarefas. Essa é a diferença para a paralelização simples.

## Como passar uma tarefa
Cada ajudante começa sem saber de nada. Diga:
1. o objetivo;
2. o formato da resposta;
3. onde procurar e que ferramentas usar;
4. o que **não** é com ele.

Instrução curta demais faz dois ajudantes repetirem o mesmo trabalho e deixa buracos.

## Erros comuns
- Usar quando as tarefas já são conhecidas. Um fluxo fixo é mais barato e previsível.
- Dois ajudantes mudando o mesmo lugar.
- Juntar os resultados sem conferir se concordam.
- Não limitar quantos ajudantes podem ser criados.

## Qual escolher
- **Orchestrator-Workers:** tarefas descobertas na hora, e um coordenador.
- **[[plan_and_execute|Plan-and-Execute]]:** um plano em ordem, seguido passo a passo.
- **[[multi_agent|Multi-Agent]]:** o nome geral. Este é um dos jeitos de organizar.

## Para quem já tem experiência
- O que o ajudante devolve deve ser curto e citar onde achou. O orquestrador não lê o trabalho todo.
- Guarde o plano fora da conversa, para retomar depois de uma falha.
- Avalie o resultado final, e não se ele seguiu os passos que você imaginou.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
