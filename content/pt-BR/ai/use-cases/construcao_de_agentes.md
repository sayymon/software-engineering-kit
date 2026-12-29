---
id: construcao_de_agentes
tipo: caso-de-uso
nome: Construção de agentes
aliases:
  - construcao-agentes
descricao: Projetar e implementar agentes que usam ferramentas para cumprir objetivos.
funcionalidadesNecessarias:
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
  - "[[memoria_persistente|Memória persistente]]"
  - "[[saida_estruturada|Saída estruturada]]"
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
  - "[[guardrails_seguranca_llm|Guardrails e segurança de LLM]]"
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
macro: "[[ia_aplicada_e_agentes|IA aplicada e agentes]]"
variacoes:
  - id: agente-suporte-cliente
    nome: Agente de suporte ao cliente
    descricao: Agente que consulta base, abre ticket e escala para humano.
    funcionalidades:
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou TypeScript com framework de agentes
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de conversas por semana
        fonte: editorial
      - chave: Papel do agente
        valor: Atendimento com escala para humano
        fonte: editorial
  - id: agente-pesquisa-analise
    nome: Agente de pesquisa e análise
    descricao: Agente que busca, lê e consolida relatórios.
    funcionalidades:
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[busca_na_web|Busca na web]]"
      - "[[memoria_persistente|Memória persistente]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com busca e leitura de páginas
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de relatórios por mês
        fonte: editorial
      - chave: Papel do agente
        valor: Analista que consolida fontes
        fonte: editorial
  - id: agente-operacoes-internas
    nome: Agente de operações internas
    descricao: Agente que executa rotinas em sistemas internos via ferramentas.
    funcionalidades:
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[orquestracao_de_fluxos|Orquestração de fluxos]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou TypeScript com orquestração de ferramentas
        fonte: editorial
      - chave: Escala típica
        valor: Rotinas em sistemas internos
        fonte: editorial
      - chave: Papel do agente
        valor: Operador que executa tarefas por API
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Construção de agentes
## Descrição
Projetar e implementar agentes que usam ferramentas para cumprir objetivos.
## Quando aplicar
- Assistentes com ações em sistemas
- Protótipos de agentes para produção
## Funcionalidades necessárias
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[orquestracao_de_fluxos|Orquestração de fluxos]] - Encadeamento de passos, ramificações e retentativas em fluxos controlados.
- [[memoria_persistente|Memória persistente]] - Retenção de informações entre sessões para manter contexto de longo prazo.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. O framework define o código do agente, e escolher abstrações abertas e portáveis reduz o custo de trocar depois.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
