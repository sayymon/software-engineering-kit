---
id: vendas_e_crm
tipo: caso-de-uso
nome: Vendas e CRM
aliases: []
descricao: Gerir funil, contatos, propostas e previsão de vendas com CRM e automação.
funcionalidadesNecessarias:
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[busca_na_web|Busca na web]]"
  - "[[geracao_de_infografico|Geração de infográfico]]"
categorias:
  - "[[crm|CRM]]"
  - "[[assinatura_eletronica|Assinatura eletrônica]]"
  - "[[pesquisa_busca|Pesquisa e busca]]"
  - "[[automacao_marketing|Automação de marketing]]"
  - "[[bi_dashboards|BI e dashboards]]"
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
  - software-saas
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[negocio_e_operacao|Negócio e operação]]"
variacoes:
  - id: vendas-crm-funil
    nome: Funil e contatos
    descricao: Etapas, histórico e próximas ações.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Porte
        valor: Pequena e média empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD para dados de contatos
        fonte: não verificado
      - chave: Volume típico
        valor: Centenas de oportunidades abertas
        fonte: editorial
  - id: vendas-propostas-contratos
    nome: Propostas e contratos
    descricao: Proposta personalizada e assinatura.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa B2B de serviços
        fonte: editorial
      - chave: Regulação aplicável
        valor: Lei 14.063/2020 sobre assinaturas eletrônicas
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de propostas por mês
        fonte: editorial
  - id: vendas-prospeccao-ia
    nome: Prospecção com IA
    descricao: Pesquisa de contas e mensagens iniciais.
    funcionalidades:
      - "[[busca_na_web|Busca na web]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Time de vendas outbound
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e consentimento de contato
        fonte: não verificado
      - chave: Volume típico
        valor: Centenas de contas por semana
        fonte: editorial
  - id: vendas-automacao-marketing
    nome: Automação de marketing
    descricao: Nutrição de leads e pontuação.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa B2B com base de leads
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e consentimento do destinatário
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de leads em nutrição
        fonte: editorial
  - id: vendas-previsao-dados
    nome: Previsão e indicadores
    descricao: Painel de conversão e previsão de receita.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Média e grande empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Milhares de oportunidades históricas
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Vendas e CRM
## Descrição
Gerir funil, contatos, propostas e previsão de vendas com CRM e automação.
## Quando aplicar
- Equipe comercial pequena
- Operação B2B com ciclo longo
## Funcionalidades necessárias
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[busca_na_web|Busca na web]] - Consulta à web em tempo real, com resposta fundamentada em fontes.
- [[geracao_de_infografico|Geração de infográfico]] - Criação de infográficos e diagramas a partir de texto ou notas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. CRM cobra por usuário e o custo por vendedor decide.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[negocio_e_operacao|Negócio e operação]]
