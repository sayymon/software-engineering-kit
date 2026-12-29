---
id: edicao_e_retoque_de_foto
tipo: caso-de-uso
nome: Edição e retoque de foto
aliases: []
descricao: Corrigir, restaurar, ampliar e transformar fotos com edição manual e generativa.
funcionalidadesNecessarias:
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[multimodal|Multimodal]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
categorias:
  - "[[edicao_imagem|Edição de imagem]]"
  - "[[geracao_imagem|Ferramentas de geração de imagem]]"
  - "[[automacao_nocode|Automação e no-code]]"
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
  - design-criativo
  - varejo-ecommerce
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[design_e_imagem|Design e imagem]]"
variacoes:
  - id: retoque-retrato
    nome: Retoque de retrato
    descricao: Pele, luz e cor em retratos com ajustes locais.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Etapa do fluxo
        valor: Retoque local
        fonte: editorial
      - chave: Entregável
        valor: Retrato com pele, luz e cor ajustadas
        fonte: editorial
  - id: remocao-fundo
    nome: Remoção e troca de fundo
    descricao: Recorte de objeto e fundo novo para fotos de produto.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Etapa do fluxo
        valor: Recorte
        fonte: editorial
      - chave: Entregável
        valor: Imagem de produto com fundo novo
        fonte: editorial
      - chave: Formato de arquivo
        valor: PNG com transparência
        fonte: não verificado
  - id: restauracao-ampliacao
    nome: Restauração e ampliação
    descricao: Recuperar fotos antigas e ampliar resolução sem perder detalhe.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Etapa do fluxo
        valor: Restauração
        fonte: editorial
      - chave: Entregável
        valor: Foto antiga recuperada e ampliada
        fonte: editorial
      - chave: Resolução
        valor: Ampliação de 2x a 4x
        fonte: não verificado
  - id: preenchimento-generativo
    nome: Preenchimento generativo
    descricao: Estender, remover ou substituir elementos com IA generativa.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Etapa do fluxo
        valor: Edição generativa
        fonte: editorial
      - chave: Entregável
        valor: Elemento removido, estendido ou substituído
        fonte: editorial
  - id: edicao-em-lote
    nome: Edição em lote
    descricao: Aplicar o mesmo ajuste a centenas de fotos por fluxo automatizado.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    excecao: ""
    parametros:
      - chave: Etapa do fluxo
        valor: Automação
        fonte: editorial
      - chave: Entregável
        valor: Mesmo ajuste aplicado a centenas de fotos
        fonte: editorial
      - chave: Ambiente de execução
        valor: Fluxo automatizado com n8n, Make ou script
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Edição e retoque de foto
## Descrição
Corrigir, restaurar, ampliar e transformar fotos com edição manual e generativa.
## Quando aplicar
- Foto de retrato, produto ou paisagem
- Lote de imagens para catálogo
## Funcionalidades necessárias
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Editores gratuitos resolvem a maioria dos ajustes e o custo define a escolha.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[design_e_imagem|Design e imagem]]
