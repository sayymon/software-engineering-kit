---
id: human_in_the_loop
tipo: padrao
nome: Human-in-the-Loop
aliases:
  - HITL
  - Humano no ciclo
descricao: Inclui pontos de aprovação, correção ou escolha humana em um fluxo automatizado, especialmente antes de ações irreversíveis ou de baixa confiança.
fonte_ids:
  - langgraph_hitl
  - anthropic_agents
  - gcp_agentic_patterns
exemplo: O agente prepara o reembolso e aguarda a aprovação de uma pessoa antes de executar o pagamento.
quando_usar:
  - Ações financeiras, jurídicas ou destrutivas
  - Saídas com baixa confiança do modelo
  - Fases iniciais de um agente, para calibrar confiança e coletar exemplos
quando_evitar:
  - Tarefas de baixo risco em alto volume, em que a aprovação vira gargalo
  - Fluxos em que a latência humana inviabiliza o caso de uso
status: publicado
fontes:
  - id: langgraph_hitl
    tipo: artigo
    titulo: Human-in-the-loop (documentação LangGraph)
    link: https://docs.langchain.com/oss/python/langgraph/interrupts
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Agentes erram e algumas ações (pagar, apagar, enviar) têm custo alto ou irreversível.
tradeoffs:
  - "Ganha: segurança e responsabilização; paga: latência e necessidade de pessoas disponíveis"
  - "Ganha: dados de feedback para melhorar o agente; paga: fadiga de aprovação se os pontos forem excessivos"
consequencias:
  - O estado do fluxo precisa ser persistido enquanto aguarda a decisão
  - Aprovações devem mostrar contexto suficiente para decidir rápido
padroes:
  - "[[guardrails_llm|Guardrails]]"
  - "[[llm_as_judge|LLM-as-Judge]]"
  - "[[multi_agent|Multi-Agent]]"
  - "[[plan_and_execute|Plan-and-Execute]]"
  - "[[reflection|Reflection]]"
  - "[[tool_use|Tool Use (padrão)]]"
casosDeUso:
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Human-in-the-Loop
<!-- padrao:gen -->

## A ideia
O agente prepara tudo e para antes do passo que não tem volta. Uma pessoa olha e decide.

```mermaid
flowchart TD
  A["Agente prepara o reembolso"]:::base --> P{"Pessoa: confere valor, cliente e motivo"}:::foco
  P -- "aprova" --> E["Executa"]:::bom
  P -- "corrige" --> A
  P -- "recusa" --> N["Registra e encerra"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Onde pôr a parada
| | Erro fácil de desfazer | Erro difícil de desfazer |
|---|---|---|
| **Acontece muito** | Automático, com amostra revisada | Regra por valor ou risco |
| **Acontece pouco** | Automático | Sempre com pessoa |

## Erros comuns
- Pedir aprovação de tudo. Em uma semana, a pessoa aprova sem ler.
- Mostrar só "aprovar?". Mostre o que vai acontecer, com que dados e por quê.
- Executar algo diferente do que foi aprovado. A aprovação vale para **aquela** ação, com **aqueles** dados.
- Não ter prazo. Sem resposta, o padrão seguro é não executar.

## Para quem já tem experiência
- Guarde o estado na parada: a resposta pode chegar amanhã, em outra máquina.
- Ao retomar, parte do código pode rodar de novo. Deixe o que muda algo **depois** da aprovação, ou torne-o seguro para repetição.
- Meça quantas aprovações são recusadas. Perto de zero, ou o agente é bom, ou ninguém está lendo; teste com um erro plantado.
- Recusas e correções são ótimos exemplos para avaliar o agente.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
