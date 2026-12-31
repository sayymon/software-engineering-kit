---
id: transcricao_de_reunioes_e_midia
tipo: caso-de-uso
nome: Transcrição de reuniões e mídia
aliases:
  - transcricao
descricao: Converter reuniões, entrevistas e vídeos em texto com marcação de tempo.
funcionalidadesNecessarias:
  - "[[transcricao_de_audio|Transcrição de áudio]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[geracao_audio|Ferramentas de áudio e voz]]"
  - "[[inferencia_local|Inferência local]]"
criteriosDesempate:
  - privacidade-de-dados
  - custo
  - lock-in
criterioPadrao: privacidade-de-dados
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
  - id: transcricao-reuniao
    nome: Ata de reunião
    descricao: Transcrição com separação de falantes, resumo e itens de ação.
    funcionalidades:
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Contexto de uso
        valor: Reunião de equipe
        fonte: editorial
      - chave: Entregável
        valor: Ata com falantes, resumo e itens de ação
        fonte: editorial
  - id: transcricao-podcast-video
    nome: Legenda de podcast e vídeo
    descricao: Transcrição com marcação de tempo para legendas e capítulos.
    funcionalidades:
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Contexto de uso
        valor: Publicação de mídia
        fonte: editorial
      - chave: Entregável
        valor: Transcrição com tempo para legendas e capítulos
        fonte: editorial
      - chave: Formato de arquivo
        valor: SRT ou VTT
        fonte: não verificado
  - id: transcricao-local-privada
    nome: Transcrição local e privada
    descricao: Áudio sensível transcrito na própria máquina, sem enviar a terceiros.
    funcionalidades:
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[execucao_local|Execução local]]"
    excecao: ""
    parametros:
      - chave: Contexto de uso
        valor: Áudio sensível
        fonte: editorial
      - chave: Entregável
        valor: Transcrição feita na própria máquina
        fonte: editorial
      - chave: Ambiente de execução
        valor: Computador local, sem enviar a terceiros
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Transcrição de reuniões e mídia
## Descrição
Converter reuniões, entrevistas e vídeos em texto com marcação de tempo.
## Quando aplicar
- Atas de reunião
- Legendas e arquivos de mídia
## Funcionalidades necessárias
- [[transcricao_de_audio|Transcrição de áudio]] - Conversão de fala em texto, com tempo e identificação de falantes quando disponível.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Gravações de reuniões trazem informação sensível, e a execução local do Whisper mantém o áudio sob controle.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[audio_e_voz|Áudio e voz]]
