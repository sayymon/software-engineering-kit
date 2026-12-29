---
id: marketing_e_anuncios
tipo: caso-de-uso
nome: Marketing e anúncios
aliases: []
descricao: Planejar, anunciar e medir campanhas digitais com IA e analytics.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[geracao_de_video|Geração de vídeo]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
categorias:
  - "[[assistente_chat|Assistente de chat]]"
  - "[[geracao_imagem|Ferramentas de geração de imagem]]"
  - "[[automacao_marketing|Automação de marketing]]"
  - "[[analytics_produto_web|Analytics web]]"
  - "[[analytics_de_produto|Analytics de produto]]"
  - "[[cms|CMS]]"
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
  - marketing-agencias
  - varejo-ecommerce
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[negocio_e_operacao|Negócio e operação]]"
variacoes:
  - id: mkt-planejamento-campanha
    nome: Planejamento de campanha
    descricao: Público, mensagem e canais.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Porte
        valor: Pequena e média empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Algumas campanhas por trimestre
        fonte: editorial
  - id: mkt-criativos
    nome: Criativos de anúncio
    descricao: Imagens e vídeos curtos para teste.
    funcionalidades:
      - "[[geracao_de_imagem|Geração de imagem]]"
      - "[[geracao_de_video|Geração de vídeo]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de marketing enxuto
        fonte: editorial
      - chave: Regulação aplicável
        valor: CONAR e regras de publicidade das plataformas
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de criativos por semana
        fonte: editorial
  - id: mkt-e-mail-automacao
    nome: E-mail e automação
    descricao: Réguas de relacionamento.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa com base de contatos
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e consentimento do destinatário
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de envios por semana
        fonte: editorial
  - id: mkt-analytics-atribuicao
    nome: Analytics e atribuição
    descricao: Origem de conversões e funil.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa com site ou aplicativo
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e consentimento de cookies
        fonte: não verificado
      - chave: Volume típico
        valor: Milhões de eventos por mês
        fonte: editorial
  - id: mkt-seo-conteudo
    nome: SEO e conteúdo
    descricao: Palavras-chave, pauta e páginas.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa com site de conteúdo
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de páginas
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Marketing e anúncios
## Descrição
Planejar, anunciar e medir campanhas digitais com IA e analytics.
## Quando aplicar
- Campanha de captação
- Marca com presença contínua
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
- [[geracao_de_video|Geração de vídeo]] - Criação e edição de vídeo a partir de texto, imagem ou clipes.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Mídia paga já consome orçamento e o custo das ferramentas deve ser baixo.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[negocio_e_operacao|Negócio e operação]]
