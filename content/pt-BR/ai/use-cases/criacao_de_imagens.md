---
id: criacao_de_imagens
tipo: caso-de-uso
nome: Criação de imagens
aliases:
  - geracao-imagem
descricao: Gerar ilustrações, fotos e peças visuais a partir de descrições.
funcionalidadesNecessarias:
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[multimodal|Multimodal]]"
categorias:
  - "[[geracao_imagem|Ferramentas de geração de imagem]]"
criteriosDesempate:
  - lock-in
  - custo
  - privacidade-de-dados
criterioPadrao: lock-in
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
macro: "[[design_e_imagem|Design e imagem]]"
variacoes:
  - id: imagem-arte-conceitual
    nome: Arte conceitual e ilustração
    descricao: Cenas e personagens com estilo próprio para jogos, livros e campanhas.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Uso final
        valor: Jogos, livros e campanhas
        fonte: editorial
      - chave: Estilo
        valor: Próprio, com direção de arte consistente
        fonte: editorial
  - id: imagem-produto-ecommerce
    nome: Imagem de produto para loja
    descricao: Fotos de produto com fundo limpo, cenários e variações para catálogo.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Catálogo de loja
        fonte: editorial
      - chave: Estilo
        valor: Fundo limpo e cenários realistas
        fonte: editorial
      - chave: Proporção
        valor: 1:1
        fonte: não verificado
  - id: imagem-marketing-social
    nome: Imagem para marketing e redes
    descricao: Capas, banners e posts com texto legível dentro da imagem.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Capas, banners e posts
        fonte: editorial
      - chave: Estilo
        valor: Marca com texto legível dentro da imagem
        fonte: editorial
      - chave: Proporção
        valor: 1:1, 4:5 e 9:16 conforme a rede
        fonte: não verificado
tags:
  - caso-de-uso
  - ia
---
# Criação de imagens
## Descrição
Gerar ilustrações, fotos e peças visuais a partir de descrições.
## Quando aplicar
- Peças de marketing e protótipos visuais
- Variações de estilo
## Funcionalidades necessárias
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Estilos e fluxos se acumulam em cada ferramenta, e pesos abertos preservam a liberdade de mudar.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[design_e_imagem|Design e imagem]]
