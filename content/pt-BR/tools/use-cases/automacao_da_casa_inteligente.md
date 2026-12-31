---
id: automacao_da_casa_inteligente
tipo: caso-de-uso
nome: Automação da casa inteligente
aliases: []
descricao: Automatizar luz, clima, câmeras e rotinas da casa com controle local ou em nuvem.
funcionalidadesNecessarias:
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[execucao_local|Execução local]]"
  - "[[voz_em_tempo_real|Voz em tempo real]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[quantizacao_de_modelos|Quantização de modelos]]"
categorias:
  - "[[casa_inteligente|Casa inteligente]]"
  - "[[automacao_nocode|Automação e no-code]]"
  - "[[aplicativos_self_hosted|Aplicativos self-hosted]]"
  - "[[linux_utilitarios|Linux utilitários]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
segmentos:
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dispositivos_e_ambientes|Dispositivos e ambientes]]"
variacoes:
  - id: casa-controle-local
    nome: Controle local
    descricao: Automações sem depender da nuvem.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[execucao_local|Execução local]]"
    parametros:
      - chave: Ambiente de execução
        valor: Hub local na rede doméstica
        fonte: editorial
      - chave: Escala típica
        valor: Uma casa com dezenas de dispositivos
        fonte: editorial
      - chave: Protocolo ou integração
        valor: Zigbee, Z-Wave e Wi-Fi local
        fonte: editorial
  - id: casa-assistente-voz
    nome: Assistente de voz
    descricao: Comandos falados para luz, clima e rotinas.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Alto-falante ou celular com assistente
        fonte: editorial
      - chave: Escala típica
        valor: Uma casa
        fonte: editorial
      - chave: Protocolo ou integração
        valor: Comandos de voz em português
        fonte: editorial
  - id: casa-automacoes-fluxo
    nome: Automações avançadas
    descricao: Regras por presença, horário e sensor.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Plataforma de fluxos local ou na nuvem
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de regras
        fonte: editorial
      - chave: Protocolo ou integração
        valor: Gatilhos de presença, horário e sensor
        fonte: editorial
  - id: casa-servidor-proprio
    nome: Servidor doméstico
    descricao: Mídia, arquivos e câmeras em equipamento próprio.
    funcionalidades:
      - "[[execucao_local|Execução local]]"
      - "[[quantizacao_de_modelos|Quantização de modelos]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Servidor doméstico com contêineres
        fonte: editorial
      - chave: Escala típica
        valor: Mídia, arquivos e câmeras da família
        fonte: editorial
      - chave: Protocolo ou integração
        valor: Rede local com acesso remoto
        fonte: editorial
  - id: casa-seguranca-monitoramento
    nome: Segurança e monitoramento
    descricao: Câmeras, alertas e acesso remoto seguro.
    funcionalidades:
      - "[[tracing|Tracing]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Rede doméstica com VPN
        fonte: editorial
      - chave: Escala típica
        valor: Câmeras e alertas de uma casa
        fonte: editorial
      - chave: Protocolo ou integração
        valor: Acesso remoto autenticado
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Automação da casa inteligente
## Descrição
Automatizar luz, clima, câmeras e rotinas da casa com controle local ou em nuvem.
## Quando aplicar
- Casa com ecossistema único
- Casa com controle local e privacidade
## Funcionalidades necessárias
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[execucao_local|Execução local]] - Execução de modelos na própria máquina ou servidor, sem enviar dados a terceiros.
- [[voz_em_tempo_real|Voz em tempo real]] - Conversa falada com baixa latência, com interrupção natural e entrada de áudio contínua.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[quantizacao_de_modelos|Quantização de modelos]] - Redução da precisão dos pesos para rodar modelos maiores em hardware menor.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Câmeras e sensores geram dados da família e o processamento local reduz o risco.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[dispositivos_e_ambientes|Dispositivos e ambientes]]
