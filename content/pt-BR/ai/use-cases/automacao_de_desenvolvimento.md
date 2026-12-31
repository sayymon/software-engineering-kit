---
id: automacao_de_desenvolvimento
tipo: caso-de-uso
nome: Automação de desenvolvimento
aliases:
  - automacao-dev
descricao: Automatizar tarefas do ciclo de desenvolvimento, como testes, documentação e manutenção.
funcionalidadesNecessarias:
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
categorias:
  - "[[agente_codigo|Agente de código]]"
  - "[[automacao_nocode|Automação e no-code]]"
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
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: auto-dev-issues-para-pr
    nome: De issue para pull request
    descricao: Agente que pega uma issue, implementa e abre o PR.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Ambiente de execução
        valor: Terminal e repositório local ou runner de CI
        fonte: editorial
      - chave: Escala típica
        valor: Equipe de 3 a 15 pessoas
        fonte: editorial
      - chave: Etapa do fluxo
        valor: Do ticket ao pull request
        fonte: editorial
  - id: auto-dev-pipeline-ia
    nome: IA dentro do pipeline
    descricao: Passos de IA em CI para revisar, resumir mudanças e gerar notas de versão.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Runner do pipeline de CI
        fonte: editorial
      - chave: Escala típica
        valor: Todo pull request e cada release
        fonte: editorial
      - chave: Etapa do fluxo
        valor: Revisão e notas de versão dentro do pipeline
        fonte: editorial
  - id: auto-dev-fluxos-no-code
    nome: Fluxos no-code para o time de dev
    descricao: Alertas, sincronização de tickets e rotinas sem escrever serviço.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Plataforma de fluxos na nuvem ou self-hosted
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de rotinas por equipe
        fonte: editorial
      - chave: Etapa do fluxo
        valor: Alertas e sincronização de tickets
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Automação de desenvolvimento
## Descrição
Automatizar tarefas do ciclo de desenvolvimento, como testes, documentação e manutenção.
## Quando aplicar
- Tarefas recorrentes de engenharia
- Fluxos em CI e scripts
## Funcionalidades necessárias
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Automações rodam com frequência, e o custo recorrente pesa mais que picos de qualidade.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
