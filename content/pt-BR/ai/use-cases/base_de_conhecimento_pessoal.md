---
id: base_de_conhecimento_pessoal
tipo: caso-de-uso
nome: Base de conhecimento pessoal
aliases: []
descricao: Organizar notas, leituras e referências em uma base pessoal pesquisável.
funcionalidadesNecessarias:
  - "[[busca_semantica|Busca semântica]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[memoria_persistente|Memória persistente]]"
  - "[[web_scraping_funcionalidade|Web scraping]]"
  - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
categorias:
  - "[[estudo_base_conhecimento|Estudo e base de conhecimento]]"
  - "[[extensoes_navegador|Extensões de navegador]]"
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[wiki_base_conhecimento|Wiki e base de conhecimento]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: lock-in
porte:
  - freelance
  - pequena
segmentos:
  - pesquisa-conhecimento
  - escritorio-produtividade
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[pesquisa_e_conhecimento|Pesquisa e conhecimento]]"
variacoes:
  - id: kb-notas-conectadas
    nome: Notas conectadas
    descricao: Notas atômicas com links e grafo.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[memoria_persistente|Memória persistente]]"
    parametros:
      - chave: Ambiente de execução
        valor: Aplicativo de notas com arquivos locais
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de notas atômicas
        fonte: editorial
      - chave: Modo de captura
        valor: Escrita própria com links
        fonte: editorial
  - id: kb-captura-web
    nome: Captura da web
    descricao: Artigos e páginas salvos com resumo.
    funcionalidades:
      - "[[web_scraping_funcionalidade|Web scraping]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Extensão de navegador com leitor
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de artigos por semana
        fonte: editorial
      - chave: Modo de captura
        valor: Página salva com resumo
        fonte: editorial
  - id: kb-leituras-destaques
    nome: Leituras e destaques
    descricao: Livros e artigos com destaques revisados.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[busca_semantica|Busca semântica]]"
    parametros:
      - chave: Ambiente de execução
        valor: Aplicativo de leitura com exportação
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de livros por ano
        fonte: editorial
      - chave: Modo de captura
        valor: Destaques revisados periodicamente
        fonte: editorial
  - id: kb-busca-semantica
    nome: Busca semântica nas notas
    descricao: Perguntas em linguagem natural sobre o acervo.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Índice vetorial com pgvector no Postgres 13 ou superior
        fonte: https://github.com/pgvector/pgvector
      - chave: Escala típica
        valor: Milhares de notas
        fonte: editorial
      - chave: Modo de captura
        valor: Pergunta em linguagem natural
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: kb-wiki-equipe
    nome: Wiki compartilhada
    descricao: Base de conhecimento da equipe com permissões.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Wiki hospedada com permissões
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de páginas de equipe
        fonte: editorial
      - chave: Modo de captura
        valor: Escrita colaborativa
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Base de conhecimento pessoal
## Descrição
Organizar notas, leituras e referências em uma base pessoal pesquisável.
## Quando aplicar
- Notas pessoais interligadas
- Leituras e anotações
## Funcionalidades necessárias
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[memoria_persistente|Memória persistente]] - Retenção de informações entre sessões para manter contexto de longo prazo.
- [[web_scraping_funcionalidade|Web scraping]] - Coleta e estruturação de conteúdo de páginas web.
- [[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]] - Combinação de recuperação de documentos com geração, para respostas baseadas em dados próprios.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** lock-in. Notas são de longa vida e o formato aberto protege contra a troca de ferramenta.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[pesquisa_e_conhecimento|Pesquisa e conhecimento]]
