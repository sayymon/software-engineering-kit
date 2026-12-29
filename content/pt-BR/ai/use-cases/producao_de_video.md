---
id: producao_de_video
tipo: caso-de-uso
nome: Produção de vídeo
aliases:
  - geracao-video
  - Criação de vídeos
descricao: Produzir vídeos curtos a partir de texto, imagem ou clipes.
funcionalidadesNecessarias:
  - "[[geracao_de_video|Geração de vídeo]]"
  - "[[multimodal|Multimodal]]"
categorias:
  - "[[geracao_video|Ferramentas de geração de vídeo]]"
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
macro: "[[criacao_de_conteudo|Criação de conteúdo]]"
variacoes:
  - id: video-curto-vertical
    nome: Vídeo curto vertical (Reels, Shorts, TikTok)
    descricao: Cortes de 15 a 60 segundos em 9:16 com legenda, ritmo rápido e gancho nos primeiros segundos.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Proporção
        valor: 9:16 (Reels, Shorts e TikTok)
        fonte: não verificado
      - chave: Duração típica
        valor: 15 a 60 segundos
        fonte: não verificado
      - chave: Resolução
        valor: 1080 x 1920
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: Reels, Shorts e TikTok
        fonte: editorial
      - chave: Requisitos específicos
        valor: Legenda embutida e gancho nos primeiros segundos
        fonte: editorial
      - chave: Limite do YouTube Shorts
        valor: Até 3 minutos e resolução máxima de 1080p
        fonte: https://support.google.com/youtube/answer/10059070
    verificadoEm: 2026-11-22
  - id: video-youtube
    nome: Vídeo para YouTube
    descricao: Vídeo horizontal de 8 a 20 minutos com roteiro, gravação, edição, miniatura e capítulos.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 16:9 no YouTube
        fonte: https://support.google.com/youtube/answer/6375112
      - chave: Duração típica
        valor: 8 a 20 minutos
        fonte: não verificado
      - chave: Resolução
        valor: 1920x1080 (1080p) no YouTube, com 4K em 3840x2160 como opção
        fonte: https://support.google.com/youtube/answer/6375112
      - chave: Plataforma de distribuição
        valor: YouTube em computador, celular e TV
        fonte: editorial
      - chave: Requisitos específicos
        valor: Capítulos, miniatura e descrição com termos de busca
        fonte: editorial
      - chave: Formato de arquivo
        valor: MP4 com H.264 e áudio AAC-LC a 48 kHz, formato recomendado pelo YouTube
        fonte: https://support.google.com/youtube/answer/1722171
      - chave: Bitrate de vídeo em 1080p
        valor: 8 Mbps a 24, 25 ou 30 quadros por segundo, recomendado pelo YouTube
        fonte: https://support.google.com/youtube/answer/1722171
    verificadoEm: 2026-11-22
  - id: video-tiktok
    nome: TikTok
    descricao: Edição de vídeos nativos de TikTok com tendências, som em alta, legenda na tela e cortes verticais para a plataforma.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[geracao_de_audio|Geração de áudio]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 9:16
        fonte: não verificado
      - chave: Duração típica
        valor: 15 a 60 segundos, com variações mais longas
        fonte: não verificado
      - chave: Resolução
        valor: 1080 x 1920
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: TikTok
        fonte: editorial
      - chave: Requisitos específicos
        valor: Som em alta, tendência do momento e legenda na tela
        fonte: editorial
  - id: video-instagram-reels
    nome: Instagram Reels
    descricao: Reels com identidade de marca, capa, legenda e variações para teste de retenção.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 9:16
        fonte: não verificado
      - chave: Duração típica
        valor: 15 a 90 segundos
        fonte: não verificado
      - chave: Resolução
        valor: 1080 x 1920
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: Instagram Reels
        fonte: editorial
      - chave: Requisitos específicos
        valor: Capa alinhada ao grid, identidade de marca e variações para teste de retenção
        fonte: editorial
  - id: video-linkedin
    nome: LinkedIn
    descricao: Vídeo profissional curto com legenda embutida, foco em autoridade e conteúdo técnico.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[geracao_de_video|Geração de vídeo]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 1:1 ou 16:9, com 9:16 também aceito
        fonte: não verificado
      - chave: Duração típica
        valor: 30 a 90 segundos
        fonte: não verificado
      - chave: Resolução
        valor: 1080p
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: LinkedIn, feed e página da empresa
        fonte: editorial
      - chave: Requisitos específicos
        valor: Legenda embutida, abertura com a tese e tom técnico
        fonte: editorial
  - id: video-filme-curta
    nome: Filme e curta
    descricao: Narrativa longa com roteiro, storyboard, geração de cenas, trilha e finalização de cor.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_audio|Geração de áudio]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 16:9
        fonte: não verificado
      - chave: Duração típica
        valor: Curta a média-metragem, de minutos a dezenas de minutos
        fonte: não verificado
      - chave: Resolução
        valor: 3840x2160 (4K)
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: YouTube, festivais e plataformas de streaming
        fonte: editorial
      - chave: Requisitos específicos
        valor: Roteiro, storyboard, consistência de personagem, trilha e correção de cor
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: video-apresentacao
    nome: Vídeo de apresentação
    descricao: Vídeo explicativo com slides animados, narração sintética e avatar.
    funcionalidades:
      - "[[geracao_de_audio|Geração de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 16:9
        fonte: não verificado
      - chave: Duração típica
        valor: 2 a 10 minutos
        fonte: não verificado
      - chave: Resolução
        valor: 1920x1080 (1080p)
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: Reunião interna, treinamento e YouTube
        fonte: editorial
      - chave: Requisitos específicos
        valor: Narração sintética sincronizada, legenda e avatar opcional
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: video-anuncio
    nome: Anúncio
    descricao: Anúncio de 6 a 30 segundos com variações de gancho e formatos para mídia paga.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Proporção
        valor: 9:16, 1:1 e 16:9, um corte por posicionamento
        fonte: não verificado
      - chave: Duração típica
        valor: 6 a 30 segundos
        fonte: não verificado
      - chave: Resolução
        valor: 1080p
        fonte: não verificado
      - chave: Plataforma de distribuição
        valor: Mídia paga em Meta, TikTok Ads e YouTube Ads
        fonte: editorial
      - chave: Requisitos específicos
        valor: Gancho nos 3 primeiros segundos, 3 variações de abertura e chamada para ação
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Produção de vídeo
## Descrição
Produzir vídeos curtos a partir de texto, imagem ou clipes.
## Quando aplicar
- Anúncios e conteúdo social
- Prototipação de cenas
## Funcionalidades necessárias
- [[geracao_de_video|Geração de vídeo]] - Criação e edição de vídeo a partir de texto, imagem ou clipes.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Vídeo consome créditos rapidamente, então o custo por segundo utilizável decide.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[criacao_de_conteudo|Criação de conteúdo]]
