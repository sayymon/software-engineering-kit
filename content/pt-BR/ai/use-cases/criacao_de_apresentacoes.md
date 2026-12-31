---
id: criacao_de_apresentacoes
tipo: caso-de-uso
nome: Criação de apresentações
aliases: []
descricao: Montar apresentações a partir de roteiro, dados e identidade visual.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[geracao_de_infografico|Geração de infográfico]]"
categorias:
  - "[[apresentacoes_slides|Apresentações e slides]]"
  - "[[planilhas_analise_dados|Planilhas e análise de dados]]"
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
  - escritorio-produtividade
  - educacao
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[escrita_e_documentos|Escrita e documentos]]"
variacoes:
  - id: slides-deck-rapido
    nome: Deck rápido por prompt
    descricao: Apresentação completa gerada do tema à última lâmina.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    parametros:
      - chave: Porte
        valor: Pessoa ou time pequeno
        fonte: editorial
      - chave: Volume típico
        valor: Uma apresentação por tema
        fonte: editorial
      - chave: Público do resultado
        valor: Reunião interna
        fonte: editorial
  - id: slides-pitch
    nome: Pitch para investidores
    descricao: Narrativa, números e design de lâminas de captação.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Startup em captação
        fonte: editorial
      - chave: Volume típico
        valor: Um deck por rodada
        fonte: editorial
      - chave: Público do resultado
        valor: Investidores
        fonte: editorial
  - id: slides-codigo
    nome: Slides como código
    descricao: Apresentações em Markdown versionadas em Git.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time técnico
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de decks versionados
        fonte: editorial
      - chave: Público do resultado
        valor: Comunidade e eventos de tecnologia
        fonte: editorial
  - id: slides-relatorio-dados
    nome: Relatório com dados
    descricao: Gráficos e tabelas atualizados para reunião de resultados.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_infografico|Geração de infográfico]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de operações ou financeiro
        fonte: editorial
      - chave: Volume típico
        valor: Um relatório por mês
        fonte: editorial
      - chave: Público do resultado
        valor: Diretoria em reunião de resultados
        fonte: editorial
  - id: slides-aula-palestra
    nome: Aula e palestra
    descricao: Roteiro, notas do apresentador e exercícios.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Professor ou palestrante independente
        fonte: editorial
      - chave: Volume típico
        valor: Uma aula ou palestra por semana
        fonte: editorial
      - chave: Público do resultado
        valor: Alunos e plateia de evento
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Criação de apresentações
## Descrição
Montar apresentações a partir de roteiro, dados e identidade visual.
## Quando aplicar
- Pitch e reunião de resultados
- Aula e palestra
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[geracao_de_infografico|Geração de infográfico]] - Criação de infográficos e diagramas a partir de texto ou notas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Editores gratuitos e de código resolvem a maioria dos decks.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[escrita_e_documentos|Escrita e documentos]]
