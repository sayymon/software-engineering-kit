---
id: visualizacao_de_dados
tipo: caso-de-uso
nome: Visualização de dados
aliases:
  - visualizacao-dados
descricao: Transformar dados e ideias em gráficos, diagramas e infográficos.
funcionalidadesNecessarias:
  - "[[geracao_de_infografico|Geração de infográfico]]"
  - "[[multimodal|Multimodal]]"
categorias:
  - "[[visualizacao_ia|Visualização com IA]]"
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
  - grande
segmentos:
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dados_e_analytics|Dados e analytics]]"
variacoes:
  - id: viz-infografico
    nome: Infográfico e explicação visual
    descricao: Dados transformados em infográficos para apresentação.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Ambiente de execução
        valor: Editor visual no navegador
        fonte: editorial
      - chave: Escala típica
        valor: Um infográfico por peça
        fonte: editorial
      - chave: Público do resultado
        valor: Audiência de apresentação
        fonte: editorial
  - id: viz-diagrama-arquitetura
    nome: Diagrama de arquitetura e fluxo
    descricao: Diagramas como código gerados a partir de texto.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Texto versionado no repositório
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de diagramas por sistema
        fonte: editorial
      - chave: Público do resultado
        valor: Time de engenharia
        fonte: editorial
  - id: viz-painel-bi
    nome: Painel de BI
    descricao: Dashboards com indicadores e filtros para o negócio.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Ferramenta de BI conectada ao banco
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de painéis com filtros
        fonte: editorial
      - chave: Público do resultado
        valor: Gestores do negócio
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Visualização de dados
## Descrição
Transformar dados e ideias em gráficos, diagramas e infográficos.
## Quando aplicar
- Apresentações e relatórios
- Explicação visual de conceitos
## Funcionalidades necessárias
- [[geracao_de_infografico|Geração de infográfico]] - Criação de infográficos e diagramas a partir de texto ou notas.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Visuais são refeitos várias vezes, então o custo por iteração conduz a escolha.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[dados_e_analytics|Dados e analytics]]
