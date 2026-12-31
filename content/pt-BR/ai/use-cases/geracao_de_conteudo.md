---
id: geracao_de_conteudo
tipo: caso-de-uso
nome: Geração de conteúdo
aliases:
  - geracao-conteudo
descricao: Criar textos de marketing, posts, roteiros e documentos com o tom desejado.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[saida_estruturada|Saída estruturada]]"
categorias:
  - "[[assistente_chat|Assistente de chat]]"
  - "[[modelo_fundacional|Modelo fundacional]]"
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
  - id: post-blog-seo
    nome: Post de blog e SEO
    descricao: Artigo com pesquisa de palavra-chave, estrutura de títulos e meta descrição.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[busca_na_web|Busca na web]]"
    parametros:
      - chave: Canal de publicação
        valor: Blog
        fonte: editorial
      - chave: Entregável
        valor: Artigo com estrutura de títulos e meta descrição
        fonte: editorial
      - chave: Tom de voz
        valor: Informativo e objetivo
        fonte: editorial
  - id: copy-redes-sociais
    nome: Texto para redes sociais
    descricao: Legendas, threads e calendário editorial adaptados ao tom de cada rede.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Canal de publicação
        valor: Redes sociais
        fonte: editorial
      - chave: Entregável
        valor: Legendas, threads e calendário com tom por rede
        fonte: editorial
      - chave: Tom de voz
        valor: Adaptado a cada rede
        fonte: editorial
  - id: email-newsletter
    nome: E-mail e newsletter
    descricao: Sequência de e-mails e edição de newsletter com assunto testável.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Canal de publicação
        valor: E-mail
        fonte: editorial
      - chave: Entregável
        valor: Sequência de e-mails com assunto testável
        fonte: editorial
      - chave: Tom de voz
        valor: Direto e pessoal
        fonte: editorial
  - id: roteiro-script
    nome: Roteiro e script
    descricao: Roteiros de vídeo e podcast com estrutura de gancho, desenvolvimento e fechamento.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Canal de publicação
        valor: Vídeo e podcast
        fonte: editorial
      - chave: Entregável
        valor: Roteiro com gancho, desenvolvimento e fechamento
        fonte: editorial
      - chave: Tom de voz
        valor: Falado e narrativo
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Geração de conteúdo
## Descrição
Criar textos de marketing, posts, roteiros e documentos com o tom desejado.
## Quando aplicar
- Campanhas, artigos e roteiros
- Adaptação de tom e formato
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Rascunhos são revisados por pessoas, então o custo por texto pesa mais que a diferença fina de qualidade.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[criacao_de_conteudo|Criação de conteúdo]]
