---
id: design_de_interfaces_e_prototipo
tipo: caso-de-uso
nome: Design de interfaces e protótipo
aliases: []
descricao: Desenhar interfaces, protótipos navegáveis e design systems com apoio de IA.
funcionalidadesNecessarias:
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[multimodal|Multimodal]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[transcricao_de_audio|Transcrição de áudio]]"
categorias:
  - "[[design_para_codigo|Design para código]]"
  - "[[ui_componentes_web|UI e componentes web]]"
  - "[[reunioes_transcricao|Reuniões e transcrição]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - design-criativo
  - software-saas
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[design_e_imagem|Design e imagem]]"
variacoes:
  - id: ui-wireframe
    nome: Wireframe rápido
    descricao: Esboço de telas por prompt ou desenho à mão.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[multimodal|Multimodal]]"
    parametros:
      - chave: Etapa do design
        valor: Exploração
        fonte: editorial
      - chave: Entregável
        valor: Esboço de telas por prompt ou desenho à mão
        fonte: editorial
      - chave: Fidelidade
        valor: Baixa
        fonte: editorial
  - id: ui-prototipo-navegavel
    nome: Protótipo navegável
    descricao: Fluxos clicáveis para teste com usuários.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Etapa do design
        valor: Validação
        fonte: editorial
      - chave: Entregável
        valor: Fluxo clicável para teste com usuários
        fonte: editorial
      - chave: Fidelidade
        valor: Média a alta
        fonte: editorial
  - id: ui-design-system
    nome: Design system
    descricao: Tokens, componentes e documentação de uso.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Etapa do design
        valor: Sistematização
        fonte: editorial
      - chave: Entregável
        valor: Tokens, componentes e documentação de uso
        fonte: editorial
      - chave: Linguagem ou runtime
        valor: TypeScript com React
        fonte: editorial
  - id: ui-handoff-codigo
    nome: Entrega para desenvolvimento
    descricao: Do arquivo de design ao código de componentes.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Etapa do design
        valor: Implementação
        fonte: editorial
      - chave: Entregável
        valor: Componentes de código gerados do arquivo de design
        fonte: editorial
      - chave: Linguagem ou runtime
        valor: TypeScript com React
        fonte: editorial
  - id: ui-pesquisa-usuario
    nome: Pesquisa com usuários
    descricao: Roteiro, síntese de entrevistas e achados priorizados.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
    excecao: ""
    parametros:
      - chave: Etapa do design
        valor: Pesquisa
        fonte: editorial
      - chave: Entregável
        valor: Roteiro, síntese de entrevistas e achados priorizados
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Design de interfaces e protótipo
## Descrição
Desenhar interfaces, protótipos navegáveis e design systems com apoio de IA.
## Quando aplicar
- Produto digital em descoberta
- Design system de uma squad
## Funcionalidades necessárias
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[transcricao_de_audio|Transcrição de áudio]] - Conversão de fala em texto, com tempo e identificação de falantes quando disponível.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Arquivos de design e componentes ficam presos ao editor, então a saída dos dados pesa.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[design_e_imagem|Design e imagem]]
