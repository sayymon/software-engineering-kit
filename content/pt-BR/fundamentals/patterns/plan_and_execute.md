---
id: plan_and_execute
tipo: padrao
nome: Plan-and-Execute
aliases:
  - Planner-Executor
  - Planejar e executar
descricao: Um planejador gera o plano completo de passos e um executor (menor, mais barato) cumpre cada passo, com replanejamento quando algo falha.
fonte_ids:
  - anthropic_agents
  - gcp_agentic_patterns
  - langchain_planejar_executar
exemplo: O planejador define 5 passos para gerar um relatório e um modelo menor executa cada um com as ferramentas indicadas.
quando_usar:
  - Tarefas longas com etapas identificáveis
  - Reduzir custo usando modelo forte só para planejar
  - Fluxos que precisam de um plano revisável por humanos
quando_evitar:
  - Tarefas curtas ou muito exploratórias, em que o plano muda a cada observação
  - Cenários com passos totalmente fixos (um workflow simples basta)
status: publicado
fontes:
  - id: arxiv_plan_solve
    tipo: artigo
    titulo: Plan-and-Solve Prompting (Wang et al.)
    link: https://arxiv.org/abs/2305.04091
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: langchain_planejar_executar
    tipo: guia
    titulo: "Plan-and-Execute Agents (LangChain)"
    link: https://www.langchain.com/blog/planning-agents
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Agentes que decidem passo a passo perdem o objetivo em tarefas longas e gastam o modelo mais caro em cada decisão simples.
tradeoffs:
  - "Ganha: previsibilidade e custo menor por passo; paga: planos rígidos se adaptam mal a surpresas"
  - "Ganha: plano auditável antes da execução; paga: replanejamento adiciona complexidade"
consequencias:
  - Um ponto de aprovação humana sobre o plano reduz risco
  - O estado do plano precisa ser persistido (checkpoints)
padroes:
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[orchestrator_workers|Orchestrator-Workers]]"
  - "[[react_agente|ReAct (padrão)]]"
  - "[[reflection|Reflection]]"
casosDeUso:
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Plan-and-Execute
<!-- padrao:gen -->

## A ideia
Primeiro o roteiro da viagem, depois a viagem. Um modelo forte planeja, um mais barato cumpre cada passo, e o plano é revisto se algo mudar.

```mermaid
flowchart TD
  O["Objetivo: relatório do trimestre"]:::base --> P["Planeja 4 passos"]:::foco --> E["Executa o próximo passo"]:::base --> D{"Deu certo?"}:::foco
  D -- "sim, falta passo" --> E
  D -- "mudou algo" --> P
  D -- "sim, acabou" --> F["Entrega"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A grande vantagem: uma pessoa pode ler e corrigir o plano **antes** de qualquer ação.

## Erros comuns
- Seguir o plano mesmo depois que ele ficou errado. Confira a cada passo se ele ainda vale.
- Refazer o plano a cada passo. Vira [[react_agente|ReAct]], e mais caro.
- Passo vago, como "analisar os dados". Diga o que entra, o que sai e como saber se terminou.
- Planejar tarefa de dois passos.

## Qual escolher
- **Plan-and-Execute:** tarefa longa, com etapas que dá para prever.
- **[[react_agente|ReAct]]:** cada descoberta muda o rumo.
- **[[orchestrator_workers|Orchestrator-Workers]]:** as partes andam ao mesmo tempo, com ajudantes.

## Para quem já tem experiência
- Passos sem dependência entre si podem rodar juntos. Peça ao planejador que diga quem depende de quem.
- Guarde o plano e o andamento fora da conversa. É o que permite retomar e auditar.
- Aprovar o plano não aprova as ações. As perigosas pedem confirmação própria.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
