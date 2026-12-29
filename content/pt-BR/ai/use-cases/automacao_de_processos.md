---
id: automacao_de_processos
tipo: caso-de-uso
nome: Automação de processos
aliases:
  - automacao-processos
descricao: Automatizar processos de negócio entre aplicativos com apoio de IA.
funcionalidadesNecessarias:
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[tool_use_funcionalidade|Tool use]]"
categorias:
  - "[[automacao_nocode|Automação e no-code]]"
  - "[[mcp_integracoes|MCP e integrações]]"
  - "[[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]"
criteriosDesempate:
  - lock-in
  - custo
  - privacidade-de-dados
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[automacao_e_integracoes|Automação e integrações]]"
variacoes:
  - id: proc-integracao-saas
    nome: Integração entre SaaS
    descricao: Dados passando de um sistema para outro sem código próprio.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Ambiente de execução
        valor: Plataforma de fluxos na nuvem
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de integrações entre SaaS
        fonte: editorial
      - chave: Participação humana
        valor: Nenhuma, roda sozinha
        fonte: editorial
  - id: proc-fluxo-aprovacao
    nome: Fluxo de aprovação
    descricao: Etapas com aprovação humana e notificação.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
    parametros:
      - chave: Ambiente de execução
        valor: Plataforma de fluxos com notificação
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de solicitações por semana
        fonte: editorial
      - chave: Participação humana
        valor: Aprovação humana por etapa
        fonte: editorial
  - id: proc-agente-tarefas-repetitivas
    nome: Tarefas repetitivas com agente
    descricao: Rotina operacional executada por modelo com ferramentas.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[tool_use_funcionalidade|Tool use]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Agente com servidores MCP
        fonte: editorial
      - chave: Escala típica
        valor: Rotina operacional diária
        fonte: editorial
      - chave: Participação humana
        valor: Revisão por amostragem
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Automação de processos
## Descrição
Automatizar processos de negócio entre aplicativos com apoio de IA.
## Quando aplicar
- Fluxos repetitivos entre sistemas
- Triagem e roteamento de pedidos
## Funcionalidades necessárias
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Fluxos ficam presos à plataforma, e opções abertas ou hospedáveis facilitam migrar.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[automacao_e_integracoes|Automação e integrações]]
