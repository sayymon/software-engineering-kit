---
id: multi_agent
tipo: padrao
nome: Multi-Agent
aliases:
  - Multiagente
  - Sistemas multiagentes
descricao: Vários agentes com papéis, prompts e ferramentas próprios colaboram por conversa ou por um fluxo definido, e cada um resolve uma parte do problema.
fonte_ids:
  - arxiv_autogen
  - anthropic_agents
  - azure_ai_agent_patterns
  - anthropic_pesquisa_multiagente
exemplo: Um agente pesquisador reúne fontes, outro redige o relatório e um terceiro o revisa antes da entrega.
quando_usar:
  - Tarefas que se dividem em papéis distintos (pesquisa, escrita, revisão)
  - Contextos que cresceriam demais em um único agente
  - Cenários com checagem cruzada entre agentes
quando_evitar:
  - Tarefas que um agente único resolve bem
  - Quando o custo e a latência de coordenar vários agentes superam o ganho
status: publicado
fontes:
  - id: arxiv_autogen
    tipo: artigo
    titulo: "AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation (Wu et al.)"
    link: https://arxiv.org/abs/2308.08155
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Um único agente com todas as ferramentas e instruções se confunde em tarefas amplas, e o contexto fica sobrecarregado.
tradeoffs:
  - "Ganha: especialização e contexto separado por papel; paga: custo, latência e coordenação mais complexos"
  - "Ganha: revisão cruzada; paga: erros se propagam e amplificam entre agentes sem controle"
consequencias:
  - Protocolos de handoff e de memória compartilhada precisam de desenho explícito
  - Comece com um agente e divida só quando medir a necessidade
padroes:
  - "[[agent_memory|Agent Memory]]"
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[orchestrator_workers|Orchestrator-Workers]]"
  - "[[tool_use|Tool Use (padrão)]]"
casosDeUso:
  - "[[sistemas_multiagentes|Sistemas multiagentes]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
variacoes: []
notaCompleta:
  - "[[sistemas_multiagentes|Sistemas Multiagentes]]"
dataVerificacao: 2027-01-01
tags:
  - padrao
guia_ids:
  - tec_multi_agent
---
# Multi-Agent
<!-- padrao:gen -->

## A ideia
Vários agentes, cada um com a sua função, as suas instruções e as suas ferramentas, como numa redação: um apura, outro escreve, outro revisa.

```mermaid
flowchart TD
  P["Pedido: relatório de mercado"]:::base --> A["Pesquisador: só busca"]:::foco --> B["Redator: só escreve"]:::foco --> C["Revisor: confere com as fontes"]:::foco
  C -- "aprovado" --> E["Entrega"]:::bom
  C -- "falta fonte" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Você precisa disto?
Comece com **um** agente e boas ferramentas. Divida quando houver um destes motivos:
- o material não cabe no contexto de um só;
- as partes podem andar ao mesmo tempo;
- cada parte exige permissões diferentes.

Custa caro: num relato de 2025, um sistema de pesquisa com vários agentes gastou cerca de 15 vezes mais texto processado que uma conversa comum.

## Erros comuns
- Criar agentes por cargo, como numa empresa, sem diferença real entre eles.
- Dividir trabalho em que todos precisam saber de tudo. A passagem perde informação.
- Dois agentes conversando sem fim. Ponha limite de rodadas.
- Um acreditar no erro do outro. O que foi inventado no começo vira fato no fim.

## Jeitos de organizar
- **Em fila:** um passa ao outro. Veja [[prompt_chaining|Prompt Chaining]].
- **Ao mesmo tempo:** veja [[parallelization_llm|Parallelization]].
- **Com um coordenador:** veja [[orchestrator_workers|Orchestrator-Workers]].
- **Um faz, outro confere:** veja [[evaluator_optimizer|Evaluator-Optimizer]].

## Para quem já tem experiência
- Dê a cada agente só as permissões da função dele. Este é um dos melhores motivos para dividir.
- Um agente só deve escrever em cada lugar. Estado dividido entre agentes paralelos causa conflito.
- Sem rastrear a execução inteira, não dá para saber qual agente errou.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
