---
id: analise_de_sentimento
tipo: caso-de-uso
nome: Análise de sentimento
aliases:
  - analise-sentimento
descricao: Classificar opiniões, avaliações e mensagens por sentimento e tema.
funcionalidadesNecessarias:
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[modelo_fundacional|Modelo fundacional]]"
  - "[[inferencia_local|Inferência local]]"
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
  - id: sentimento-avaliacoes-clientes
    nome: Avaliações de clientes
    descricao: Polaridade e tema de reviews e comentários.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Volume típico
        valor: Milhares de avaliações por semana
        fonte: editorial
      - chave: Canal de origem
        valor: Lojas de aplicativos e e-commerce
        fonte: editorial
      - chave: Idioma predominante
        valor: Português com gírias e abreviações
        fonte: editorial
  - id: sentimento-redes-sociais
    nome: Redes sociais e menções
    descricao: Monitoramento de marca e crise em tempo quase real.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Volume típico
        valor: Milhões de menções por dia
        fonte: editorial
      - chave: Canal de origem
        valor: Redes sociais e fóruns públicos
        fonte: editorial
      - chave: Idioma predominante
        valor: Vários idiomas com emojis e ironia
        fonte: editorial
  - id: sentimento-atendimento
    nome: Atendimento e pesquisa NPS
    descricao: Tom das conversas de suporte e respostas abertas de NPS.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Volume típico
        valor: Centenas de conversas por dia
        fonte: editorial
      - chave: Canal de origem
        valor: Chat de suporte e pesquisa NPS
        fonte: editorial
      - chave: Idioma predominante
        valor: Português formal com respostas abertas
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Análise de sentimento
## Descrição
Classificar opiniões, avaliações e mensagens por sentimento e tema.
## Quando aplicar
- Avaliações de clientes e suporte
- Monitoramento de menções
## Funcionalidades necessárias
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. A tarefa é repetitiva e de alto volume, e o custo por classificação decide a escolha.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[dados_e_analytics|Dados e analytics]]
