---
id: producao_de_podcast
tipo: caso-de-uso
nome: Produção de podcast
aliases: []
descricao: Gravar, editar e publicar podcast com roteiro, limpeza de áudio e divulgação.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[geracao_de_audio|Geração de áudio]]"
  - "[[transcricao_de_audio|Transcrição de áudio]]"
  - "[[geracao_de_video|Geração de vídeo]]"
  - "[[saida_estruturada|Saída estruturada]]"
categorias:
  - "[[musica_audio|Música e áudio]]"
  - "[[reunioes_transcricao|Reuniões e transcrição]]"
  - "[[edicao_video|Edição de vídeo]]"
  - "[[geracao_audio|Ferramentas de áudio e voz]]"
  - "[[assistente_chat|Assistente de chat]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
porte:
  - freelance
  - pequena
  - media
segmentos:
  - midia-criadores
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[criacao_de_conteudo|Criação de conteúdo]]"
variacoes:
  - id: podcast-solo
    nome: Podcast solo
    descricao: Episódio narrado com roteiro, gravação e edição de pausas e ruídos.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_audio|Geração de áudio]]"
    parametros:
      - chave: Formato do episódio
        valor: Monólogo narrado com roteiro
        fonte: editorial
      - chave: Entregável
        valor: Episódio editado sem pausas longas e ruídos
        fonte: editorial
      - chave: Loudness de referência
        valor: -14 LUFS integrado (referência do Spotify)
        fonte: https://support.spotify.com/us/artists/article/loudness-normalization/
    verificadoEm: 2026-11-22
  - id: podcast-entrevista
    nome: Entrevista remota
    descricao: Gravação com convidado, transcrição e marcação de trechos para corte.
    funcionalidades:
      - "[[transcricao_de_audio|Transcrição de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Formato do episódio
        valor: Conversa remota com convidado
        fonte: editorial
      - chave: Entregável
        valor: Gravação por faixa separada e transcrição com trechos marcados
        fonte: editorial
  - id: podcast-videocast
    nome: Videocast
    descricao: Versão em vídeo do episódio com cortes verticais para redes sociais.
    funcionalidades:
      - "[[geracao_de_video|Geração de vídeo]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
    excecao: ""
    parametros:
      - chave: Formato do episódio
        valor: Episódio em vídeo
        fonte: editorial
      - chave: Entregável
        valor: Versão em vídeo mais cortes verticais
        fonte: editorial
      - chave: Proporção
        valor: 16:9 para o episódio e 9:16 para os cortes
        fonte: não verificado
    verificadoEm: 2026-11-22
  - id: podcast-voz-sintetica
    nome: Podcast com voz sintética
    descricao: Episódios gerados a partir de texto com vozes de IA e revisão humana.
    funcionalidades:
      - "[[geracao_de_audio|Geração de áudio]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Formato do episódio
        valor: Episódio gerado a partir de texto
        fonte: editorial
      - chave: Entregável
        valor: Áudio com voz de IA e revisão humana
        fonte: editorial
      - chave: Requisitos específicos
        valor: Aviso de voz sintética aos ouvintes
        fonte: editorial
  - id: podcast-divulgacao
    nome: Notas e divulgação do episódio
    descricao: Resumo, capítulos, legendas e posts de divulgação gerados da transcrição.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Formato do episódio
        valor: Material derivado da transcrição
        fonte: editorial
      - chave: Entregável
        valor: Resumo, capítulos, legendas e posts de divulgação
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Produção de podcast
## Descrição
Gravar, editar e publicar podcast com roteiro, limpeza de áudio e divulgação.
## Quando aplicar
- Podcast solo ou com convidados
- Videocast com cortes para redes
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[geracao_de_audio|Geração de áudio]] - Síntese de fala, música e efeitos sonoros.
- [[transcricao_de_audio|Transcrição de áudio]] - Conversão de fala em texto, com tempo e identificação de falantes quando disponível.
- [[geracao_de_video|Geração de vídeo]] - Criação e edição de vídeo a partir de texto, imagem ou clipes.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Podcast tem receita baixa no início, então o custo mensal das ferramentas decide.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[criacao_de_conteudo|Criação de conteúdo]]
