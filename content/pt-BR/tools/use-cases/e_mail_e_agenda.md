---
id: e_mail_e_agenda
tipo: caso-de-uso
nome: E-mail e agenda
aliases: []
descricao: Triar e-mails, responder, agendar e proteger tempo de foco.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
categorias:
  - "[[escrita_documentos|Escrita e documentos]]"
  - "[[assistente_chat|Assistente de chat]]"
  - "[[comunicacao_equipe|Comunicação de equipe]]"
  - "[[automacao_nocode|Automação e no-code]]"
  - "[[email_transacional_marketing|E-mail transacional e marketing]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - escritorio-produtividade
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[produtividade_e_trabalho|Produtividade e trabalho]]"
variacoes:
  - id: email-triagem
    nome: Triagem da caixa de entrada
    descricao: Prioridade, resumo e rótulos automáticos.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Profissional com caixa cheia
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de mensagens por dia
        fonte: editorial
      - chave: Tipo de rotina
        valor: Prioridade e resumo
        fonte: editorial
  - id: email-respostas
    nome: Rascunhos de resposta
    descricao: Respostas no tom certo para revisar e enviar.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Porte
        valor: Profissional ou time de atendimento
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de respostas por dia
        fonte: editorial
      - chave: Tipo de rotina
        valor: Rascunho para revisar
        fonte: editorial
  - id: agenda-agendamento
    nome: Agendamento de compromissos
    descricao: Encontrar horários e confirmar sem troca de mensagens.
    funcionalidades:
      - "[[tool_use_funcionalidade|Tool use]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Profissional autônomo ou time
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de compromissos por semana
        fonte: editorial
      - chave: Tipo de rotina
        valor: Marcação sem troca de mensagens
        fonte: editorial
  - id: email-automacao-regras
    nome: Regras e automações
    descricao: Encaminhar, arquivar e criar tarefas por regra.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Profissional técnico
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de regras ativas
        fonte: editorial
      - chave: Tipo de rotina
        valor: Encaminhar e criar tarefas
        fonte: editorial
  - id: email-campanhas
    nome: Envio em massa e campanhas
    descricao: Listas, modelos e métricas de entrega.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pequena e média empresa
        fonte: editorial
      - chave: Volume típico
        valor: Milhares de envios por campanha
        fonte: editorial
      - chave: Tipo de rotina
        valor: Listas e métricas de entrega
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# E-mail e agenda
## Descrição
Triar e-mails, responder, agendar e proteger tempo de foco.
## Quando aplicar
- Caixa de entrada cheia
- Agenda com muitos compromissos
## Funcionalidades necessárias
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[tool_use_funcionalidade|Tool use]] - Capacidade do modelo de chamar funções e ferramentas externas com argumentos estruturados.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. E-mail e agenda guardam conversas e dados de terceiros e pedem controle sobre o tratamento.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[produtividade_e_trabalho|Produtividade e trabalho]]
