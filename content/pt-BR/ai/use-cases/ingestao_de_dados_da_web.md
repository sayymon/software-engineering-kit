---
id: ingestao_de_dados_da_web
tipo: caso-de-uso
nome: Ingestão de dados da web
aliases:
  - ingestao-dados-web
descricao: Coletar e estruturar conteúdo de sites para alimentar modelos e pipelines.
funcionalidadesNecessarias:
  - "[[web_scraping_funcionalidade|Web scraping]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[integracao_de_apis|Integração de APIs]]"
categorias:
  - "[[web_scraping|Ferramentas de web scraping]]"
  - "[[rag_categoria|Ferramentas de RAG]]"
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
  - id: web-scraping-paginas
    nome: Scraping de páginas estruturadas
    descricao: Extração de preços e listas com seletores e saída em JSON.
    funcionalidades:
      - "[[web_scraping_funcionalidade|Web scraping]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou Node com seletores
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de páginas por execução
        fonte: editorial
      - chave: Alvo da coleta
        valor: Páginas com estrutura repetida
        fonte: editorial
  - id: web-crawl-para-rag
    nome: Crawl para alimentar RAG
    descricao: Site inteiro convertido em Markdown limpo para indexação.
    funcionalidades:
      - "[[web_scraping_funcionalidade|Web scraping]]"
      - "[[geracao_de_embeddings|Geração de embeddings]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Rastreador com saída em Markdown
        fonte: editorial
      - chave: Escala típica
        valor: Site inteiro com milhares de URLs
        fonte: editorial
      - chave: Alvo da coleta
        valor: Documentação e artigos para indexação
        fonte: editorial
  - id: web-monitoramento-mudancas
    nome: Monitoramento de mudanças
    descricao: Coleta periódica com alerta de alteração em páginas.
    funcionalidades:
      - "[[web_scraping_funcionalidade|Web scraping]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Rotina agendada com alerta
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de páginas vigiadas
        fonte: editorial
      - chave: Alvo da coleta
        valor: Preço, texto ou disponibilidade que muda
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Ingestão de dados da web
## Descrição
Coletar e estruturar conteúdo de sites para alimentar modelos e pipelines.
## Quando aplicar
- Bases de conhecimento a partir de sites
- Monitoramento de páginas
## Funcionalidades necessárias
- [[web_scraping_funcionalidade|Web scraping]] - Coleta e estruturação de conteúdo de páginas web.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. A coleta em escala repete chamadas de modelo, então o custo por página define a viabilidade.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[dados_e_analytics|Dados e analytics]]
