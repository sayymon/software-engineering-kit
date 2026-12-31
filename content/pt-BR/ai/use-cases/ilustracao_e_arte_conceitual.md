---
id: ilustracao_e_arte_conceitual
tipo: caso-de-uso
nome: Ilustração e arte conceitual
aliases: []
descricao: Criar ilustrações, personagens, cenários e arte conceitual com modelos de imagem.
funcionalidadesNecessarias:
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[multimodal|Multimodal]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[geracao_imagem|Ferramentas de geração de imagem]]"
  - "[[edicao_imagem|Edição de imagem]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
  - media
segmentos:
  - design-criativo
  - midia-criadores
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[design_e_imagem|Design e imagem]]"
variacoes:
  - id: ilustracao-editorial
    nome: Ilustração editorial
    descricao: Imagens para artigos, capas e livros com estilo único.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Uso final
        valor: Artigos, capas e livros
        fonte: editorial
      - chave: Entregável
        valor: Imagem editorial com estilo único
        fonte: editorial
  - id: personagem-consistente
    nome: Personagem consistente
    descricao: Mesmo personagem em várias cenas e poses.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Série de cenas e quadrinhos
        fonte: editorial
      - chave: Entregável
        valor: Mesmo personagem em várias poses e cenas
        fonte: editorial
      - chave: Requisitos específicos
        valor: Referência visual fixa do personagem
        fonte: editorial
  - id: cenario-conceito
    nome: Cenário e conceito
    descricao: Ambientes e mundos para jogo, filme ou pitch.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Uso final
        valor: Jogo, filme ou pitch
        fonte: editorial
      - chave: Entregável
        valor: Ambientes e mundos conceituais
        fonte: editorial
  - id: arte-final-pintura
    nome: Arte final e pintura digital
    descricao: Acabamento manual sobre a base gerada.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Peça final de portfólio
        fonte: editorial
      - chave: Entregável
        valor: Pintura digital com acabamento manual
        fonte: editorial
  - id: storyboard
    nome: Storyboard
    descricao: Sequência de quadros para vídeo ou quadrinho.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Vídeo ou quadrinho
        fonte: editorial
      - chave: Entregável
        valor: Sequência de quadros numerada
        fonte: editorial
      - chave: Proporção
        valor: 16:9 para vídeo
        fonte: não verificado
    verificadoEm: 2026-11-22
tags:
  - caso-de-uso
  - ia
---
# Ilustração e arte conceitual
## Descrição
Criar ilustrações, personagens, cenários e arte conceitual com modelos de imagem.
## Quando aplicar
- Livro, jogo ou campanha
- Arte conceitual de produto
## Funcionalidades necessárias
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Direitos de uso e consistência de estilo dependem do fornecedor, então a troca futura pesa.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[design_e_imagem|Design e imagem]]
