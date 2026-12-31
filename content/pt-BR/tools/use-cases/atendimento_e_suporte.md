---
id: atendimento_e_suporte
tipo: caso-de-uso
nome: Atendimento e suporte
aliases: []
descricao: Atender clientes por chat, e-mail e telefone com triagem, base de conhecimento e IA.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
  - "[[busca_semantica|Busca semântica]]"
categorias:
  - "[[suporte_atendimento|Suporte e atendimento]]"
  - "[[rag_categoria|Ferramentas de RAG]]"
  - "[[wiki_base_conhecimento|Wiki e base de conhecimento]]"
  - "[[geracao_audio|Ferramentas de áudio e voz]]"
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
  - servicos-profissionais
  - varejo-ecommerce
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[negocio_e_operacao|Negócio e operação]]"
variacoes:
  - id: suporte-central-tickets
    nome: Central de tickets
    descricao: Fila, prioridade e SLA.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Porte
        valor: Pequena e média empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD para dados de clientes
        fonte: não verificado
      - chave: Volume típico
        valor: Centenas de tickets por dia
        fonte: editorial
  - id: suporte-chatbot-rag
    nome: Chatbot com base de conhecimento
    descricao: Respostas ancoradas em documentação.
    funcionalidades:
      - "[[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa de qualquer porte
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD para dados de clientes
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de perguntas por semana
        fonte: editorial
  - id: suporte-base-conhecimento
    nome: Base de conhecimento
    descricao: Artigos e FAQ para autoatendimento.
    funcionalidades:
      - "[[busca_semantica|Busca semântica]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pequena empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de artigos
        fonte: editorial
  - id: suporte-voz-telefone
    nome: Atendimento por voz
    descricao: Agente de voz em tempo real.
    funcionalidades:
      - "[[voz_em_tempo_real|Voz em tempo real]]"
      - "[[tool_use_funcionalidade|Tool use]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Grande operação de atendimento
        fonte: editorial
      - chave: Regulação aplicável
        valor: Código de Defesa do Consumidor e LGPD para gravação de chamadas
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de chamadas por dia
        fonte: editorial
  - id: suporte-qualidade-sentimento
    nome: Qualidade e sentimento
    descricao: Avaliação de conversas e alertas de insatisfação.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Média e grande operação
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD para análise de conversas
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de milhares de conversas por mês
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Atendimento e suporte
## Descrição
Atender clientes por chat, e-mail e telefone com triagem, base de conhecimento e IA.
## Quando aplicar
- Suporte de produto digital
- Atendimento de loja virtual
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[recuperacao_aumentada_rag|Recuperação aumentada (RAG)]] - Combinação de recuperação de documentos com geração, para respostas baseadas em dados próprios.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Volume de tickets multiplica o custo por atendimento.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[negocio_e_operacao|Negócio e operação]]
