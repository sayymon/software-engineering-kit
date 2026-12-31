---
id: planilhas_e_relatorios
tipo: caso-de-uso
nome: Planilhas e relatórios
aliases: []
descricao: Calcular, analisar e reportar dados em planilhas e relatórios recorrentes.
funcionalidadesNecessarias:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[integracao_de_apis|Integração de APIs]]"
categorias:
  - "[[planilhas_analise_dados|Planilhas e análise de dados]]"
  - "[[formularios_bancos_no_code|Formulários e bancos no-code]]"
  - "[[bi_dashboards|BI e dashboards]]"
  - "[[automacao_nocode|Automação e no-code]]"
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
  - financeiro-fintech
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[produtividade_e_trabalho|Produtividade e trabalho]]"
variacoes:
  - id: planilha-formulas
    nome: Fórmulas e modelos
    descricao: Fórmulas complexas e modelos prontos explicados.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Porte
        valor: Pessoa ou pequena empresa
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de abas
        fonte: editorial
      - chave: Tipo de dado
        valor: Fórmulas e modelos
        fonte: editorial
  - id: planilha-limpeza-dados
    nome: Limpeza de dados
    descricao: Padronizar, deduplicar e corrigir colunas.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Analista de operações
        fonte: editorial
      - chave: Volume típico
        valor: Milhares de linhas por arquivo
        fonte: editorial
      - chave: Tipo de dado
        valor: Colunas inconsistentes
        fonte: editorial
  - id: planilha-banco-no-code
    nome: Banco no-code
    descricao: Tabelas relacionadas com formulário e automações.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time pequeno
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de tabelas relacionadas
        fonte: editorial
      - chave: Tipo de dado
        valor: Cadastros e formulários
        fonte: editorial
  - id: planilha-painel
    nome: Painel de resultados
    descricao: Gráficos e indicadores atualizados.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Gestores e analistas
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de indicadores
        fonte: editorial
      - chave: Tipo de dado
        valor: Dados atualizados em gráficos
        fonte: editorial
  - id: planilha-relatorio-automatico
    nome: Relatório automático
    descricao: Relatório recorrente enviado por e-mail.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de operações
        fonte: editorial
      - chave: Volume típico
        valor: Um relatório por semana
        fonte: editorial
      - chave: Tipo de dado
        valor: Resumo enviado por e-mail
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Planilhas e relatórios
## Descrição
Calcular, analisar e reportar dados em planilhas e relatórios recorrentes.
## Quando aplicar
- Controle financeiro e operacional
- Relatório mensal de resultados
## Funcionalidades necessárias
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Planilha é uso diário de muitas pessoas e o custo por licença pesa.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[produtividade_e_trabalho|Produtividade e trabalho]]
