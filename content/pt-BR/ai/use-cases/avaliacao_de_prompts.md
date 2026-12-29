---
id: avaliacao_de_prompts
tipo: caso-de-uso
nome: Avaliação de prompts
aliases:
  - avaliacao-prompts
descricao: Comparar versões de prompts e modelos com testes repetíveis.
funcionalidadesNecessarias:
  - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
  - "[[comparacao_de_modelos|Comparação de modelos]]"
categorias:
  - "[[evals_observabilidade|Evals e observabilidade]]"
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
  - id: eval-regressao-prompts
    nome: Regressão de prompts
    descricao: Suíte de casos que roda a cada mudança de prompt.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[comparacao_de_modelos|Comparação de modelos]]"
    parametros:
      - chave: Ambiente de execução
        valor: Etapa de CI a cada mudança de prompt
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de casos de teste
        fonte: editorial
      - chave: Tipo de juiz
        valor: Asserções determinísticas
        fonte: editorial
  - id: eval-comparar-modelos
    nome: Comparação de modelos
    descricao: Mesma bateria em vários modelos com custo e qualidade lado a lado.
    funcionalidades:
      - "[[comparacao_de_modelos|Comparação de modelos]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Painel de ranking e bateria própria
        fonte: editorial
      - chave: Escala típica
        valor: Vários modelos lado a lado
        fonte: editorial
      - chave: Tipo de juiz
        valor: Métricas de custo e qualidade
        fonte: editorial
  - id: eval-llm-juiz
    nome: LLM como juiz
    descricao: Modelo avaliador com rubrica e calibração humana.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Serviço de avaliação com rubrica
        fonte: editorial
      - chave: Escala típica
        valor: Amostra calibrada com revisão humana
        fonte: editorial
      - chave: Tipo de juiz
        valor: Modelo avaliador com rubrica
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Avaliação de prompts
## Descrição
Comparar versões de prompts e modelos com testes repetíveis.
## Quando aplicar
- Mudanças de prompt em produção
- Escolha entre modelos
## Funcionalidades necessárias
- [[avaliacao_de_qualidade|Avaliação de qualidade]] - Medição da qualidade das respostas com testes, métricas e juízes automáticos.
- [[comparacao_de_modelos|Comparação de modelos]] - Execução do mesmo conjunto de entradas em vários modelos para escolher o mais adequado.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Avaliações rodam muitas vezes, e o gasto por rodada define a frequência com que se testa.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
