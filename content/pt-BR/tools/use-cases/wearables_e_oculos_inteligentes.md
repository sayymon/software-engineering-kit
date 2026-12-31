---
id: wearables_e_oculos_inteligentes
tipo: caso-de-uso
nome: Wearables e óculos inteligentes
aliases: []
descricao: Escolher relógios, anéis, pulseiras e óculos inteligentes para saúde, rotina e captura.
funcionalidadesNecessarias:
  - "[[multimodal|Multimodal]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[voz_em_tempo_real|Voz em tempo real]]"
  - "[[memoria_persistente|Memória persistente]]"
  - "[[busca_semantica|Busca semântica]]"
categorias:
  - "[[wearables_oculos|Wearables e óculos]]"
  - "[[android_utilitarios|Android utilitários]]"
  - "[[apps_ia_celular|Apps de IA no celular]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
segmentos:
  - saude
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dispositivos_e_ambientes|Dispositivos e ambientes]]"
variacoes:
  - id: wear-relogio-saude
    nome: Relógio de saúde
    descricao: Frequência cardíaca, sono e treino.
    funcionalidades:
      - "[[multimodal|Multimodal]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Dispositivo
        valor: Relógio ou pulseira de saúde
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativo do fabricante com Health Connect no Android
        fonte: editorial
      - chave: Dados de saúde
        valor: Frequência cardíaca, passos e sono no Health Connect do Android
        fonte: https://developer.android.com/health-and-fitness/guides/health-connect
    verificadoEm: 2026-11-22
  - id: wear-dados-abertos
    nome: Dados abertos e locais
    descricao: Exportar e guardar dados em controle próprio.
    funcionalidades:
      - "[[memoria_persistente|Memória persistente]]"
      - "[[busca_semantica|Busca semântica]]"
    excecao: ""
    parametros:
      - chave: Dispositivo
        valor: Relógio compatível com exportação
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativo aberto no celular
        fonte: editorial
      - chave: Recurso principal
        valor: Exportação para armazenamento próprio
        fonte: editorial
  - id: wear-oculos-camera
    nome: Óculos com câmera
    descricao: Captura e assistente pela voz.
    funcionalidades:
      - "[[multimodal|Multimodal]]"
      - "[[voz_em_tempo_real|Voz em tempo real]]"
    excecao: ""
    parametros:
      - chave: Dispositivo
        valor: Óculos com câmera e microfone
        fonte: editorial
      - chave: Ambiente de execução
        valor: Celular pareado
        fonte: editorial
      - chave: Recurso principal
        valor: Captura de fotos e assistente por voz
        fonte: editorial
  - id: wear-realidade-mista
    nome: Realidade mista
    descricao: Telas virtuais e aplicativos espaciais.
    funcionalidades:
      - "[[multimodal|Multimodal]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Dispositivo
        valor: Headset de realidade mista
        fonte: editorial
      - chave: Ambiente de execução
        valor: Sistema espacial do fabricante
        fonte: editorial
      - chave: Recurso principal
        valor: Telas virtuais e aplicativos espaciais
        fonte: editorial
  - id: wear-assistente-voz
    nome: Assistente no pulso
    descricao: Comandos e respostas curtas por voz.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Dispositivo
        valor: Relógio com assistente de voz
        fonte: editorial
      - chave: Ambiente de execução
        valor: Celular pareado
        fonte: editorial
      - chave: Recurso principal
        valor: Respostas curtas por voz
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Wearables e óculos inteligentes
## Descrição
Escolher relógios, anéis, pulseiras e óculos inteligentes para saúde, rotina e captura.
## Quando aplicar
- Acompanhamento de saúde e treino
- Óculos com câmera e assistente
## Funcionalidades necessárias
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[voz_em_tempo_real|Voz em tempo real]] - Conversa falada com baixa latência, com interrupção natural e entrada de áudio contínua.
- [[memoria_persistente|Memória persistente]] - Retenção de informações entre sessões para manter contexto de longo prazo.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Dados de saúde são sensíveis e o destino deles define a escolha.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[dispositivos_e_ambientes|Dispositivos e ambientes]]
