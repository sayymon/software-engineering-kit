---
id: resumo_de_documentos
tipo: caso-de-uso
nome: Resumo de documentos
aliases:
  - resumo-documentos
descricao: Condensar relatórios, contratos, artigos e atas em versões curtas e fiéis.
funcionalidadesNecessarias:
  - "[[contexto_longo|Contexto longo]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[multimodal|Multimodal]]"
categorias:
  - "[[assistente_chat|Assistente de chat]]"
  - "[[pesquisa_busca|Pesquisa e busca]]"
criteriosDesempate:
  - privacidade-de-dados
  - custo
  - lock-in
criterioPadrao: privacidade-de-dados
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
macro: "[[escrita_e_documentos|Escrita e documentos]]"
variacoes:
  - id: resumo-artigo-paper
    nome: Resumo de artigo e paper
    descricao: Pontos centrais, método e limitações de textos técnicos.
    funcionalidades:
      - "[[contexto_longo|Contexto longo]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Porte
        valor: Estudante ou pesquisador
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de artigos por semana
        fonte: editorial
      - chave: Tipo de documento
        valor: Artigos técnicos
        fonte: editorial
  - id: resumo-pdf-longo
    nome: Resumo de PDF e livro longo
    descricao: Capítulos resumidos com citação de página e perguntas sobre o conteúdo.
    funcionalidades:
      - "[[contexto_longo|Contexto longo]]"
      - "[[multimodal|Multimodal]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Profissional independente
        fonte: editorial
      - chave: Volume típico
        valor: Um livro por semana
        fonte: editorial
      - chave: Tipo de documento
        valor: PDF longo com capítulos
        fonte: editorial
  - id: resumo-reuniao-chamadas
    nome: Resumo de reunião e chamada
    descricao: Decisões, responsáveis e prazos extraídos da gravação.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[transcricao_de_audio|Transcrição de áudio]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Equipes de qualquer porte
        fonte: editorial
      - chave: Volume típico
        valor: Várias gravações por dia
        fonte: editorial
      - chave: Tipo de documento
        valor: Gravação de reunião
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Resumo de documentos
## Descrição
Condensar relatórios, contratos, artigos e atas em versões curtas e fiéis.
## Quando aplicar
- Documentos longos e coleções
- Atas e relatórios periódicos
## Funcionalidades necessárias
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[multimodal|Multimodal]] - Entendimento de mais de um tipo de entrada, como texto, imagem, áudio, vídeo e PDF.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Documentos costumam conter dados sensíveis, então importa onde são processados e se treinam o modelo.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[escrita_e_documentos|Escrita e documentos]]
