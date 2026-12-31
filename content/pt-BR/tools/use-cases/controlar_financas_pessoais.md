---
id: controlar_financas_pessoais
tipo: caso-de-uso
nome: Controlar receitas, despesas e metas pessoais
aliases:
  - financas-pessoais-freelance
  - Finanças pessoais (pessoa física)
descricao: Controlar receitas, despesas e metas financeiras com planilhas, bancos de dados simples e apoio de IA, mantendo os dados sob controle.
funcionalidadesNecessarias:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[integracao_de_apis|Integração de APIs]]"
categorias:
  - "[[planilhas_analise_dados|Planilhas e análise de dados]]"
  - "[[formularios_bancos_no_code|Formulários e bancos no-code]]"
  - "[[senhas_segredos|Gerenciador de senhas]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
  - "[[assistente_chat|Assistente de chat]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
segmentos:
  - geral
nicho: organização financeira pessoal
nivel: caso
eixo: cenario
macro: "[[vida_pessoal|Vida pessoal]]"
variacoes:
  - id: fin-pessoais-planilha
    nome: Controle em planilha
    descricao: Orçamento mensal e metas com fórmulas e gráficos.
    funcionalidades:
      - "[[geracao_de_texto|Geração de texto]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Centenas de lançamentos por mês
        fonte: editorial
  - id: fin-pessoais-banco-no-code
    nome: Banco de dados pessoal no-code
    descricao: Lançamentos e recibos em tabela com formulário.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Pessoa física
        fonte: editorial
      - chave: Regulação aplicável
        valor: Nenhuma específica
        fonte: editorial
      - chave: Volume típico
        valor: Dezenas de contas e categorias
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Controlar receitas, despesas e metas pessoais
## Descrição
Controlar receitas, despesas e metas financeiras com planilhas, bancos de dados simples e apoio de IA, mantendo os dados sob controle.
## Quando aplicar
- Controle mensal de gastos e metas
- Declaração de imposto e organização de comprovantes
## Pilha por categoria
- [[planilhas_analise_dados|Planilhas e análise de dados]] - registro e análise dos lançamentos
- [[formularios_bancos_no_code|Formulários e bancos no-code]] - base própria com visões e formulários
- [[senhas_segredos|Gerenciador de senhas e segredos]] - proteção das credenciais bancárias
- [[assistente_chat|Assistente de chat]] - explicar relatórios e simular cenários
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Extratos e senhas bancárias são dados sensíveis, e a ferramenta que os processa decide a escolha.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Porte:** pessoa física
- **Macro:** [[vida_pessoal|Vida pessoal]]
