---
id: observabilidade_em_producao
tipo: caso-de-uso
nome: Observabilidade em produção
aliases:
  - observabilidade-producao
descricao: Acompanhar custo, latência, erros e qualidade de aplicações com IA em produção.
funcionalidadesNecessarias:
  - "[[tracing|Tracing]]"
  - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
categorias:
  - "[[evals_observabilidade|Evals e observabilidade]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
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
macro: "[[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]"
variacoes:
  - id: obs-tracing-llm
    nome: Tracing de aplicações com LLM
    descricao: Rastro de cada chamada, custo e latência por requisição.
    funcionalidades:
      - "[[tracing|Tracing]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    parametros:
      - chave: Ambiente de execução
        valor: SDK na aplicação com LLM
        fonte: editorial
      - chave: Escala típica
        valor: Cada requisição ao modelo
        fonte: editorial
      - chave: Sinal observado
        valor: Custo, latência, entradas e saídas
        fonte: editorial
  - id: obs-apm-infra
    nome: APM e infraestrutura
    descricao: Métricas, logs e traces de serviços e servidores.
    funcionalidades:
      - "[[tracing|Tracing]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Agente nos servidores e serviços
        fonte: editorial
      - chave: Escala típica
        valor: Todos os serviços em produção
        fonte: editorial
      - chave: Sinal observado
        valor: Métricas, logs e traces
        fonte: editorial
  - id: obs-qualidade-respostas
    nome: Qualidade das respostas em produção
    descricao: Amostragem, avaliação automática e alerta de regressão.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[tracing|Tracing]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Avaliação em lote sobre amostra de produção
        fonte: editorial
      - chave: Escala típica
        valor: Amostra diária de respostas
        fonte: editorial
      - chave: Sinal observado
        valor: Qualidade e regressão das respostas
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Observabilidade em produção
## Descrição
Acompanhar custo, latência, erros e qualidade de aplicações com IA em produção.
## Quando aplicar
- Aplicações com tráfego real
- Investigação de regressões
## Funcionalidades necessárias
- [[tracing|Tracing]] - Registro detalhado de cada chamada de modelo e ferramenta, com tempo, custo e entrada e saída.
- [[avaliacao_de_qualidade|Avaliação de qualidade]] - Medição da qualidade das respostas com testes, métricas e juízes automáticos.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Traces contêm entradas e saídas reais de usuários, então o local de hospedagem pesa na escolha.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]
