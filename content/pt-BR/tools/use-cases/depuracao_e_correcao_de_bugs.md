---
id: depuracao_e_correcao_de_bugs
tipo: caso-de-uso
nome: Depuração e correção de bugs
aliases: []
descricao: Reproduzir, localizar e corrigir defeitos com logs, traces e agentes de código.
funcionalidadesNecessarias:
  - "[[raciocinio|Raciocínio]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[autocomplete_de_codigo|Autocomplete de código]]"
  - "[[tracing|Tracing]]"
categorias:
  - "[[observabilidade_apm|Observabilidade e APM]]"
  - "[[agente_codigo|Agente de código]]"
  - "[[ide_ia|IDE com IA]]"
  - "[[modelo_fundacional|Modelo fundacional]]"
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
  - desenvolvimento-software
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: bug-reproducao-logs
    nome: Reprodução e logs
    descricao: Isolar o defeito com logs e dados mínimos.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[contexto_longo|Contexto longo]]"
    parametros:
      - chave: Ambiente de execução
        valor: Ambiente local ou de homologação com logs
        fonte: editorial
      - chave: Escala típica
        valor: Um defeito por vez
        fonte: editorial
      - chave: Fase do diagnóstico
        valor: Reprodução mínima do defeito
        fonte: editorial
  - id: bug-correcao-agente
    nome: Correção com agente
    descricao: Patch proposto, testado e revisado.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Terminal no repositório
        fonte: editorial
      - chave: Escala típica
        valor: Um defeito por pull request
        fonte: editorial
      - chave: Fase do diagnóstico
        valor: Patch proposto e testado
        fonte: editorial
  - id: bug-depurador-ide
    nome: Depurador na IDE
    descricao: Pontos de parada, inspeção de estado e perfil.
    funcionalidades:
      - "[[autocomplete_de_codigo|Autocomplete de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Depurador da IDE
        fonte: editorial
      - chave: Escala típica
        valor: Uma sessão de depuração
        fonte: editorial
      - chave: Fase do diagnóstico
        valor: Inspeção de estado e perfil
        fonte: editorial
  - id: bug-erros-em-producao
    nome: Erros em produção
    descricao: Agrupamento de exceções com contexto de release.
    funcionalidades:
      - "[[tracing|Tracing]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Produção com agente de coleta
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de eventos por dia
        fonte: editorial
      - chave: Fase do diagnóstico
        valor: Agrupamento de exceções por release
        fonte: editorial
  - id: bug-causa-raiz
    nome: Análise de causa raiz
    descricao: Linha do tempo e hipóteses ranqueadas por evidência.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[contexto_longo|Contexto longo]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Modelo de linguagem com contexto de logs
        fonte: editorial
      - chave: Escala típica
        valor: Incidente com várias fontes de dados
        fonte: editorial
      - chave: Fase do diagnóstico
        valor: Hipóteses ranqueadas por evidência
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Depuração e correção de bugs
## Descrição
Reproduzir, localizar e corrigir defeitos com logs, traces e agentes de código.
## Quando aplicar
- Bug em produção
- Falha intermitente de teste
## Funcionalidades necessárias
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[autocomplete_de_codigo|Autocomplete de código]] - Sugestões de código em linha, enquanto a pessoa digita.
- [[tracing|Tracing]] - Registro detalhado de cada chamada de modelo e ferramenta, com tempo, custo e entrada e saída.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Depuração com agente consome contexto grande, então o custo por correção decide.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
