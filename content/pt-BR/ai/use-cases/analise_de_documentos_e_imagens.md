---
id: analise_de_documentos_e_imagens
tipo: caso-de-uso
nome: Análise de documentos e imagens
aliases:
  - analise-documentos-imagens
descricao: Ler PDFs, planilhas, imagens e gráficos para extrair e interpretar informação.
funcionalidadesNecessarias:
  - "[[multimodal|Multimodal]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[saida_estruturada|Saída estruturada]]"
categorias:
  - "[[modelo_fundacional|Modelo fundacional]]"
  - "[[assistente_chat|Assistente de chat]]"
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
macro: "[[pesquisa_e_conhecimento|Pesquisa e conhecimento]]"
variacoes:
  - id: analise-nota-fiscal-recibo
    nome: Nota fiscal e recibo
    descricao: Campos extraídos de imagem e PDF em JSON validado.
    funcionalidades:
      - "[[multimodal|Multimodal]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Tipo de documento
        valor: Nota fiscal e recibo em imagem ou PDF
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de documentos por mês
        fonte: editorial
      - chave: Saída esperada
        valor: JSON com campos validados
        fonte: editorial
  - id: analise-contrato-pdf
    nome: Contrato e PDF longo
    descricao: Cláusulas, prazos e riscos extraídos e comparados.
    funcionalidades:
      - "[[contexto_longo|Contexto longo]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Tipo de documento
        valor: Contrato longo em PDF
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de contratos por semana
        fonte: editorial
      - chave: Saída esperada
        valor: Cláusulas, prazos e riscos comparados
        fonte: editorial
  - id: analise-grafico-tabela-imagem
    nome: Gráfico, tabela e screenshot
    descricao: Leitura de gráficos e telas com explicação e dados tabulados.
    funcionalidades:
      - "[[multimodal|Multimodal]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Tipo de documento
        valor: Gráfico, tabela e captura de tela
        fonte: editorial
      - chave: Escala típica
        valor: Imagens avulsas sob demanda
        fonte: editorial
      - chave: Saída esperada
        valor: Explicação com dados tabulados
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Análise de documentos e imagens
## Descrição
Ler PDFs, planilhas, imagens e gráficos para extrair e interpretar informação.
## Quando aplicar
- Contratos e relatórios com tabelas
- Imagens, capturas de tela e formulários
## Funcionalidades necessárias
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Documentos e imagens trazem dados pessoais e corporativos, e as políticas de retenção e treino pesam na escolha.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[pesquisa_e_conhecimento|Pesquisa e conhecimento]]
