---
id: agentes_autonomos_de_longa_duracao
tipo: caso-de-uso
nome: Agentes autônomos de longa duração
aliases:
  - agentes-longa-duracao
descricao: Executar tarefas de várias horas com planejamento, ferramentas e poucas intervenções.
funcionalidadesNecessarias:
  - "[[raciocinio|Raciocínio]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[uso_de_computador|Uso de computador]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[checkpoints_de_estado|Checkpoints de estado]]"
categorias:
  - "[[agente_codigo|Agente de código]]"
  - "[[framework_agentes|Framework de agentes]]"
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
  - id: longa-duracao-codigo
    nome: Tarefa longa de código
    descricao: Horas de trabalho com checkpoints, testes e retomada.
    funcionalidades:
      - "[[checkpoints_de_estado|Checkpoints de estado]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[contexto_longo|Contexto longo]]"
    parametros:
      - chave: Ambiente de execução
        valor: Terminal com checkpoints no repositório
        fonte: editorial
      - chave: Tempo típico de execução
        valor: Horas por tarefa
        fonte: editorial
      - chave: Nível de autonomia
        valor: Testa e retoma sozinho
        fonte: editorial
  - id: longa-duracao-pesquisa
    nome: Pesquisa em muitas etapas
    descricao: Coleta e síntese em dezenas de fontes com estado salvo.
    funcionalidades:
      - "[[checkpoints_de_estado|Checkpoints de estado]]"
      - "[[busca_na_web|Busca na web]]"
      - "[[memoria_persistente|Memória persistente]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Framework de agentes com estado salvo
        fonte: editorial
      - chave: Tempo típico de execução
        valor: Dezenas de fontes em várias etapas
        fonte: editorial
      - chave: Nível de autonomia
        valor: Plano, coleta e síntese
        fonte: editorial
  - id: longa-duracao-computador
    nome: Operação de computador
    descricao: Agente que usa navegador e aplicativos por tempo prolongado.
    funcionalidades:
      - "[[uso_de_computador|Uso de computador]]"
      - "[[checkpoints_de_estado|Checkpoints de estado]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Navegador e aplicativos em máquina isolada
        fonte: editorial
      - chave: Tempo típico de execução
        valor: Sessões prolongadas
        fonte: editorial
      - chave: Nível de autonomia
        valor: Opera interface com revisão periódica
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Agentes autônomos de longa duração
## Descrição
Executar tarefas de várias horas com planejamento, ferramentas e poucas intervenções.
## Quando aplicar
- Migrações e pesquisas extensas
- Trabalho em segundo plano com revisão no fim
## Funcionalidades necessárias
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[uso_de_computador|Uso de computador]] - Operação de interfaces gráficas por captura de tela, cliques e digitação.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
- [[checkpoints_de_estado|Checkpoints de estado]] - Gravação do estado de uma execução para retomar, repetir ou depurar.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Execuções longas dependem de estado e ferramentas, e manter o estado em formato próprio permite trocar o modelo por trás do agente.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
