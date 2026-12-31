---
id: sistemas_multiagentes
tipo: caso-de-uso
nome: Sistemas multiagentes
aliases:
  - sistemas-multiagentes
descricao: Coordenar vários agentes especializados em uma tarefa maior.
funcionalidadesNecessarias:
  - "[[multiagente|Multiagente]]"
  - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[checkpoints_de_estado|Checkpoints de estado]]"
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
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
macro: "[[ia_aplicada_e_agentes|IA aplicada e agentes]]"
variacoes:
  - id: multi-equipe-papeis
    nome: Equipe com papéis
    descricao: Agentes planejador, executor e revisor com tarefas separadas.
    funcionalidades:
      - "[[multiagente|Multiagente]]"
      - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com framework de equipes de agentes
        fonte: editorial
      - chave: Escala típica
        valor: Três a cinco agentes por tarefa
        fonte: editorial
      - chave: Padrão de coordenação
        valor: Papéis fixos de planejar, executar e revisar
        fonte: editorial
  - id: multi-orquestrador-subagentes
    nome: Orquestrador com subagentes
    descricao: Agente central que delega a subagentes em paralelo.
    funcionalidades:
      - "[[multiagente|Multiagente]]"
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[checkpoints_de_estado|Checkpoints de estado]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou TypeScript com grafo de agentes
        fonte: editorial
      - chave: Escala típica
        valor: Subagentes em paralelo
        fonte: editorial
      - chave: Padrão de coordenação
        valor: Orquestrador central que delega
        fonte: editorial
  - id: multi-debate-verificacao
    nome: Debate e verificação cruzada
    descricao: Agentes que revisam as respostas uns dos outros.
    funcionalidades:
      - "[[multiagente|Multiagente]]"
      - "[[raciocinio|Raciocínio]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com framework de equipes de agentes
        fonte: editorial
      - chave: Escala típica
        valor: Duas a quatro rodadas por pergunta
        fonte: editorial
      - chave: Padrão de coordenação
        valor: Agentes que revisam uns aos outros
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Sistemas multiagentes
## Descrição
Coordenar vários agentes especializados em uma tarefa maior.
## Quando aplicar
- Pipelines com papéis distintos
- Revisão cruzada entre agentes
## Funcionalidades necessárias
- [[multiagente|Multiagente]] - Colaboração entre vários agentes com papéis distintos.
- [[orquestracao_de_fluxos|Orquestração de fluxos]] - Encadeamento de passos, ramificações e retentativas em fluxos controlados.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[checkpoints_de_estado|Checkpoints de estado]] - Gravação do estado de uma execução para retomar, repetir ou depurar.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Vários agentes multiplicam chamadas, então combinar um modelo forte coordenador com modelos baratos nos subagentes controla o gasto.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
