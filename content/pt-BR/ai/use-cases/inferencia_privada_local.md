---
id: inferencia_privada_local
tipo: caso-de-uso
nome: Inferência privada local
aliases:
  - inferencia-privada-local
descricao: Executar modelos na própria máquina ou infraestrutura, sem enviar dados a terceiros.
funcionalidadesNecessarias:
  - "[[execucao_local|Execução local]]"
  - "[[quantizacao_de_modelos|Quantização de modelos]]"
  - "[[geracao_de_texto|Geração de texto]]"
categorias:
  - "[[inferencia_local|Inferência local]]"
  - "[[repositorio_modelos|Repositório de modelos]]"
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
macro: "[[ia_aplicada_e_agentes|IA aplicada e agentes]]"
variacoes:
  - id: local-notebook-pessoal
    nome: Notebook pessoal
    descricao: Modelo quantizado rodando em máquina comum sem internet.
    funcionalidades:
      - "[[execucao_local|Execução local]]"
      - "[[quantizacao_de_modelos|Quantização de modelos]]"
    parametros:
      - chave: Ambiente de execução
        valor: Notebook sem internet
        fonte: editorial
      - chave: Escala típica
        valor: Uma pessoa
        fonte: editorial
      - chave: Requisito de privacidade
        valor: Dados nunca saem da máquina
        fonte: editorial
  - id: local-servidor-equipe
    nome: Servidor da equipe
    descricao: Modelo aberto em servidor interno com API compatível.
    funcionalidades:
      - "[[execucao_local|Execução local]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Servidor interno com API compatível com OpenAI em /v1/chat/completions, como no Ollama
        fonte: https://docs.ollama.com/api/openai-compatibility
      - chave: Escala típica
        valor: Dezenas de pessoas simultâneas
        fonte: editorial
      - chave: Requisito de privacidade
        valor: Dados dentro da rede da equipe
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: local-dados-sensiveis
    nome: Dados sensíveis e regulados
    descricao: Processamento sem sair da rede da empresa.
    funcionalidades:
      - "[[execucao_local|Execução local]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Servidor na rede da empresa
        fonte: editorial
      - chave: Escala típica
        valor: Cargas reguladas contínuas
        fonte: editorial
      - chave: Requisito de privacidade
        valor: Auditoria e isolamento total da rede
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Inferência privada local
## Descrição
Executar modelos na própria máquina ou infraestrutura, sem enviar dados a terceiros.
## Quando aplicar
- Dados confidenciais
- Uso offline ou com custo fixo
## Funcionalidades necessárias
- [[execucao_local|Execução local]] - Execução de modelos na própria máquina ou servidor, sem enviar dados a terceiros.
- [[quantizacao_de_modelos|Quantização de modelos]] - Redução da precisão dos pesos para rodar modelos maiores em hardware menor.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. O motivo principal de rodar local é manter os dados sob controle, então esse critério vem primeiro.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[ia_aplicada_e_agentes|IA aplicada e agentes]]
