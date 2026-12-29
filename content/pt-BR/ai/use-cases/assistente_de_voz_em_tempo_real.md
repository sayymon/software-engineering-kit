---
id: assistente_de_voz_em_tempo_real
tipo: caso-de-uso
nome: Assistente de voz em tempo real
aliases:
  - assistente-voz-tempo-real
descricao: Conversar por voz com baixa latência em aplicativos e atendimento.
funcionalidadesNecessarias:
  - "[[voz_em_tempo_real|Voz em tempo real]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[geracao_de_audio|Geração de áudio]]"
categorias:
  - "[[geracao_audio|Ferramentas de áudio e voz]]"
  - "[[modelo_fundacional|Modelo fundacional]]"
modalidadesExigidas:
  entrada:
    - audio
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
macro: "[[audio_e_voz|Áudio e voz]]"
variacoes:
  - id: voz-atendimento-telefonico
    nome: Atendimento telefônico por voz
    descricao: Agente de voz que atende ligação, consulta sistemas e transfere para humano.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[geracao_de_audio|Geração de áudio]]"
    parametros:
      - chave: Canal de voz
        valor: Telefone
        fonte: editorial
      - chave: Entregável
        valor: Agente que atende, consulta sistemas e transfere para humano
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e aviso de gravação
        fonte: editorial
  - id: voz-assistente-pessoal
    nome: Assistente pessoal falado
    descricao: Conversa por voz no celular com agenda, lembretes e busca.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[tool_use_funcionalidade|Tool use]]"
    excecao: ""
    parametros:
      - chave: Canal de voz
        valor: Celular
        fonte: editorial
      - chave: Entregável
        valor: Conversa por voz com agenda, lembretes e busca
        fonte: editorial
  - id: voz-tutor-idiomas
    nome: Tutor de idiomas por voz
    descricao: Prática de conversação com correção de pronúncia e vocabulário.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[geracao_de_audio|Geração de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Canal de voz
        valor: Aplicativo de estudo
        fonte: editorial
      - chave: Entregável
        valor: Prática de conversação com correção de pronúncia
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Assistente de voz em tempo real
## Descrição
Conversar por voz com baixa latência em aplicativos e atendimento.
## Quando aplicar
- Atendimento por voz
- Assistentes falados em produtos
## Funcionalidades necessárias
- [[voz_em_tempo_real|Voz em tempo real]] - Conversa falada com baixa latência, com interrupção natural e entrada de áudio contínua.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[geracao_de_audio|Geração de áudio]] - Síntese de fala, música e efeitos sonoros.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Conversa por voz consome minutos de áudio, e o custo por minuto de conversa decide a viabilidade do produto.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[audio_e_voz|Áudio e voz]]
