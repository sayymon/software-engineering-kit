---
id: pagamentos_e_cobranca
tipo: caso-de-uso
nome: Pagamentos e cobrança
aliases: []
descricao: Receber, conciliar e cobrar de clientes com meios de pagamento e assinaturas.
funcionalidadesNecessarias:
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
categorias:
  - "[[pagamentos|Pagamentos]]"
  - "[[cobranca_assinaturas_billing|Cobrança e assinaturas (billing)]]"
  - "[[planilhas_analise_dados|Planilhas e análise de dados]]"
  - "[[seguranca_codigo|Análise estática de segurança (SAST)]]"
  - "[[fiscal_contabilidade_brasil|Fiscal e contabilidade (Brasil)]]"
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
  - financeiro-fintech
  - varejo-ecommerce
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[negocio_e_operacao|Negócio e operação]]"
variacoes:
  - id: pag-gateway-cartao-pix
    nome: Gateway de cartão e Pix
    descricao: Aceite de pagamentos online.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Porte
        valor: Empresa que vende online
        fonte: editorial
      - chave: Regulação aplicável
        valor: Regras do Pix e do arranjo de pagamentos do Banco Central
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de transações por dia
        fonte: editorial
  - id: pag-assinaturas-recorrencia
    nome: Assinaturas e recorrência
    descricao: Planos, trial e cancelamento.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Empresa de assinaturas
        fonte: editorial
      - chave: Regulação aplicável
        valor: Código de Defesa do Consumidor
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de renovações por mês
        fonte: editorial
  - id: pag-conciliacao
    nome: Conciliação financeira
    descricao: Cruzar recebíveis e extratos.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Financeiro de média empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Milhares de recebíveis por mês
        fonte: editorial
  - id: pag-antifraude-seguranca
    nome: Antifraude e segurança
    descricao: Riscos e disputas.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Operação com risco de chargeback
        fonte: editorial
      - chave: Regulação aplicável
        valor: LGPD e regras das bandeiras
        fonte: não verificado
      - chave: Volume típico
        valor: Dezenas de disputas por semana
        fonte: editorial
  - id: pag-notas-fiscais
    nome: Notas fiscais da venda
    descricao: Emissão automática por pedido.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: MEI e pequena empresa
        fonte: editorial
      - chave: Regulação aplicável
        valor: Legislação de NF-e e NFS-e
        fonte: não verificado
      - chave: Volume típico
        valor: Uma nota por pedido
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Pagamentos e cobrança
## Descrição
Receber, conciliar e cobrar de clientes com meios de pagamento e assinaturas.
## Quando aplicar
- Venda única e assinatura
- Marketplace com repasse
## Funcionalidades necessárias
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[avaliacao_de_qualidade|Avaliação de qualidade]] - Medição da qualidade das respostas com testes, métricas e juízes automáticos.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Taxa por transação é o principal custo e decide a escolha.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[negocio_e_operacao|Negócio e operação]]
