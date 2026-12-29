---
id: programacao_em_par
tipo: caso-de-uso
nome: Programação em par
aliases:
  - programacao-par
descricao: Trabalhar com uma IA como par de programação durante o desenvolvimento.
funcionalidadesNecessarias:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[contexto_longo|Contexto longo]]"
categorias:
  - "[[agente_codigo|Agente de código]]"
  - "[[ide_ia|IDE com IA]]"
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
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: par-ide-autocomplete
    nome: IDE com autocomplete
    descricao: Sugestões em linha e chat dentro do editor durante a escrita.
    funcionalidades:
      - "[[autocomplete_de_codigo|Autocomplete de código]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Editor com extensão ou IDE com IA
        fonte: editorial
      - chave: Escala típica
        valor: Uma pessoa por sessão
        fonte: editorial
      - chave: Modo de interação
        valor: Sugestão em linha durante a digitação
        fonte: editorial
  - id: par-agente-terminal
    nome: Agente no terminal
    descricao: Agente que lê o repositório, edita arquivos e roda comandos com revisão humana.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Ambiente de execução
        valor: Terminal no repositório local
        fonte: editorial
      - chave: Escala típica
        valor: Uma pessoa por tarefa
        fonte: editorial
      - chave: Modo de interação
        valor: Agente com revisão humana de cada edição
        fonte: editorial
  - id: par-feature-do-zero
    nome: Feature nova do zero
    descricao: Da especificação ao teste, com plano, código e verificação.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[contexto_longo|Contexto longo]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Terminal ou IDE com agente e modo de planejamento
        fonte: editorial
      - chave: Escala típica
        valor: Uma feature por sessão
        fonte: editorial
      - chave: Modo de interação
        valor: Especificação, plano, código e teste em sequência
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Programação em par
## Descrição
Trabalhar com uma IA como par de programação durante o desenvolvimento.
## Quando aplicar
- Implementação de funcionalidades
- Depuração e explicação de código
## Funcionalidades necessárias
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Ferramentas de código mudam rápido, e manter regras e contexto portáveis facilita trocar de agente.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
