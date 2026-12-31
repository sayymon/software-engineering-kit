---
id: sustentar_sistemas_financeiros_em_escala
tipo: caso-de-uso
nome: Sustentar sistemas financeiros em escala
aliases:
  - bancos-e-seguros-grande-empresa
  - Bancos e seguros (grande empresa)
descricao: Sustentar sistemas financeiros em escala com análise de dados, identidade corporativa, segredos, streaming e segurança de código.
funcionalidadesNecessarias:
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[warehouse_lakehouse|Data warehouse e lakehouse]]"
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[autenticacao_identidade|Autenticação e identidade]]"
  - "[[senhas_segredos|Gerenciador de senhas]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
  - "[[seguranca_codigo|Análise estática de segurança (SAST)]]"
  - "[[observabilidade_apm|Observabilidade e APM]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - grande
segmentos:
  - financeiro-fintech
nicho: instituições financeiras e seguradoras
nivel: caso
eixo: cenario
macro: "[[negocio_por_setor|Negócio por setor]]"
variacoes:
  - id: banco-dados-streaming
    nome: Dados e streaming
    descricao: Data warehouse e mensageria em volume.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    parametros:
      - chave: Porte
        valor: Banco ou seguradora de grande porte
        fonte: editorial
      - chave: Regulação aplicável
        valor: Resoluções do Banco Central e LGPD
        fonte: não verificado
      - chave: Volume típico
        valor: Milhões de eventos por hora
        fonte: editorial
  - id: banco-identidade-conformidade
    nome: Identidade e conformidade
    descricao: Identidade corporativa, segredos e segurança de código.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Porte
        valor: Banco ou seguradora de grande porte
        fonte: editorial
      - chave: Regulação aplicável
        valor: Resoluções do Banco Central e normas da SUSEP
        fonte: não verificado
      - chave: Volume típico
        valor: Milhares de acessos privilegiados
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Sustentar sistemas financeiros em escala
## Descrição
Sustentar sistemas financeiros em escala com análise de dados, identidade corporativa, segredos, streaming e segurança de código.
## Quando aplicar
- Consolidar dados de risco e clientes
- Atender requisitos regulatórios e de auditoria
## Pilha por categoria
- [[warehouse_lakehouse|Data warehouse e lakehouse]] - análise de risco e clientes
- [[mensageria_streaming|Mensageria e streaming]] - eventos entre sistemas
- [[autenticacao_identidade|Autenticação e identidade]] - identidade corporativa
- [[senhas_segredos|Gerenciador de senhas e segredos]] - segredos auditáveis
- [[seguranca_codigo|Análise estática de segurança (SAST)]] - conformidade no desenvolvimento
- [[observabilidade_apm|Observabilidade e APM]] - continuidade dos serviços
- [[containers_orquestracao|Containers e orquestração]] - plataforma de execução
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Regulação financeira e proteção de dados de clientes têm prioridade sobre custo e velocidade.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Porte:** grande empresa
- **Macro:** [[negocio_por_setor|Negócio por setor]]
