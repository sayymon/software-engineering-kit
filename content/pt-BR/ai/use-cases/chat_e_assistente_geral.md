---
id: chat_e_assistente_geral
tipo: caso-de-uso
nome: Chat e assistente geral
aliases:
  - chat-assistente-geral
descricao: Conversar com um assistente para tirar dúvidas, redigir e organizar ideias no dia a dia.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[busca_na_web|Busca na web]]"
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
macro: "[[ia_aplicada_e_agentes|IA aplicada e agentes]]"
variacoes:
  - id: chat-pessoal-diario
    nome: Assistente pessoal do dia a dia
    descricao: Perguntas, rascunhos e planejamento em conversa.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[busca_na_web|Busca na web]]"
    parametros:
      - chave: Plataforma
        valor: Web e aplicativo
        fonte: editorial
      - chave: Ambiente de execução
        valor: Navegador ou aplicativo
        fonte: editorial
      - chave: Escala típica
        valor: Uma pessoa com várias conversas por dia
        fonte: editorial
  - id: chat-trabalho-escritorio
    nome: Assistente de trabalho
    descricao: Texto, e-mail e planilha no contexto do escritório.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Plataforma
        valor: Suíte de escritório
        fonte: editorial
      - chave: Ambiente de execução
        valor: E-mail, documentos e planilhas
        fonte: editorial
      - chave: Escala típica
        valor: Time com contas corporativas
        fonte: editorial
  - id: chat-celular-voz
    nome: Assistente no celular
    descricao: Chat e voz no aplicativo móvel.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[voz_em_tempo_real|Voz em tempo real]]"
    excecao: ""
    parametros:
      - chave: Plataforma
        valor: Android e iOS
        fonte: editorial
      - chave: Ambiente de execução
        valor: Aplicativo móvel com voz
        fonte: editorial
      - chave: Escala típica
        valor: Consultas rápidas ao longo do dia
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Chat e assistente geral
## Descrição
Conversar com um assistente para tirar dúvidas, redigir e organizar ideias no dia a dia.
## Quando aplicar
- Perguntas rápidas e tarefas variadas
- Rascunhos e revisões de texto
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[busca_na_web|Busca na web]] - Consulta à web em tempo real, com resposta fundamentada em fontes.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. O uso geral aceita qualquer assistente competente, então o menor gasto total decide.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
