---
id: agente_que_usa_o_computador
tipo: caso-de-uso
nome: Agente que usa o computador
aliases: []
descricao: Delegar tarefas a um agente que opera aplicativos, arquivos e a tela do computador.
funcionalidadesNecessarias:
  - "[[uso_de_computador|Uso de computador]]"
  - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[busca_na_web|Busca na web]]"
categorias:
  - "[[agentes_computador_navegador|Agentes que usam computador e navegador]]"
  - "[[agente_codigo|Agente de código]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
  - "[[pesquisa_busca|Pesquisa e busca]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
  - media
segmentos:
  - escritorio-produtividade
  - desenvolvimento-software
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[automacao_e_integracoes|Automação e integrações]]"
variacoes:
  - id: computador-agente-geral
    nome: Agente geral de tela
    descricao: Opera apps e navegador a partir de instruções.
    funcionalidades:
      - "[[uso_de_computador|Uso de computador]]"
      - "[[tool_use_funcionalidade|Tool use]]"
    parametros:
      - chave: Ambiente de execução
        valor: Navegador e aplicativos da máquina
        fonte: editorial
      - chave: Escala típica
        valor: Uma tarefa por sessão
        fonte: editorial
      - chave: Nível de autonomia
        valor: Executa a partir de instruções com revisão
        fonte: editorial
  - id: computador-agente-codigo
    nome: Agente no terminal
    descricao: Executa comandos e edita arquivos do projeto.
    funcionalidades:
      - "[[uso_de_computador|Uso de computador]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Terminal no repositório
        fonte: editorial
      - chave: Escala típica
        valor: Uma tarefa de código por sessão
        fonte: editorial
      - chave: Nível de autonomia
        valor: Edita arquivos e roda comandos
        fonte: editorial
  - id: computador-ambiente-isolado
    nome: Ambiente isolado
    descricao: Máquina virtual ou contêiner com permissões mínimas.
    funcionalidades:
      - "[[uso_de_computador|Uso de computador]]"
      - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Máquina virtual ou contêiner
        fonte: editorial
      - chave: Escala típica
        valor: Um ambiente por tarefa
        fonte: editorial
      - chave: Nível de autonomia
        valor: Permissões mínimas e descartável
        fonte: editorial
  - id: computador-pesquisa-autonoma
    nome: Pesquisa autônoma
    descricao: Busca em várias fontes e relatório final.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[uso_de_computador|Uso de computador]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Navegador e busca na web
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de fontes por pergunta
        fonte: editorial
      - chave: Nível de autonomia
        valor: Relatório final com citações
        fonte: editorial
  - id: computador-aprovacao-passos
    nome: Aprovação por passo
    descricao: Pausa antes de ações sensíveis.
    funcionalidades:
      - "[[human_in_the_loop_funcionalidade|Human in the loop]]"
      - "[[uso_de_computador|Uso de computador]]"
    parametros:
      - chave: Ambiente de execução
        valor: Navegador e aplicativos da máquina
        fonte: editorial
      - chave: Escala típica
        valor: Ações sensíveis em cada tarefa
        fonte: editorial
      - chave: Nível de autonomia
        valor: Pausa e pede aprovação antes de agir
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Agente que usa o computador
## Descrição
Delegar tarefas a um agente que opera aplicativos, arquivos e a tela do computador.
## Quando aplicar
- Tarefas de escritório repetitivas
- Pesquisa e preenchimento entre vários apps
## Funcionalidades necessárias
- [[uso_de_computador|Uso de computador]] - Operação de interfaces gráficas por captura de tela, cliques e digitação.
- [[human_in_the_loop_funcionalidade|Human in the loop]] - Pontos de aprovação ou correção humana dentro de um fluxo automatizado.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[busca_na_web|Busca na web]] - Consulta à web em tempo real, com resposta fundamentada em fontes.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. O agente enxerga a tela e os arquivos, então o isolamento e as permissões decidem.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[automacao_e_integracoes|Automação e integrações]]
