---
id: routing_llm
tipo: padrao
nome: Routing
aliases:
  - Roteamento
  - Router
descricao: Classifica a entrada e a direciona para um fluxo, prompt, modelo ou ferramenta especializados, o que permite otimizar cada caminho separadamente.
fonte_ids:
  - anthropic_agents
  - gcp_agentic_patterns
  - azure_ai_agent_patterns
exemplo: Um classificador envia pedidos de reembolso ao fluxo financeiro e dúvidas técnicas ao fluxo de suporte.
quando_usar:
  - Entradas de categorias distintas (suporte, vendas, técnico)
  - Direcionar perguntas fáceis a modelos baratos e difíceis a modelos fortes
  - Escolher entre fontes de dados ou ferramentas
quando_evitar:
  - Uma única categoria de entrada
  - Quando o roteador erra com frequência e a classificação não pode ser validada
status: publicado
categorias:
  - "[[orquestracao_llm|Orquestração de LLM]]"
  - "[[modelo_decisao|Modelo de decisão]]"
  - "[[framework_agentes|Framework de agentes]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Um prompt único e genérico para todos os tipos de pedido tem desempenho mediano e custo desnecessário nos casos simples.
tradeoffs:
  - "Ganha: especialização e custo menor; paga: erros de roteamento levam ao caminho errado"
  - "Ganha: cada rota evolui separadamente; paga: mais fluxos para testar e monitorar"
consequencias:
  - Um caminho de fallback para entradas ambíguas evita falhas silenciosas
  - Um modelo de decisão tipado devolve a escolha com confiança calibrada
padroes:
  - "[[model_cascade|Model Cascade]]"
  - "[[orchestrator_workers|Orchestrator-Workers]]"
  - "[[prompt_chaining|Prompt Chaining]]"
casosDeUso:
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[classificacao_e_extracao_em_alto_volume|Classificação e extração em alto volume]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[modelos_de_decisao_e_fine_tuning|Modelos de decisão e fine-tuning]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Routing
<!-- padrao:gen -->

## A ideia
É a triagem do hospital: alguém olha o caso e manda para o lugar certo. Cada lugar é bom numa coisa.

```mermaid
flowchart TD
  P["Chega o pedido"]:::base --> R{"Que tipo é?"}:::foco
  R -- "reembolso" --> A["Fluxo financeiro"]:::bom
  R -- "defeito" --> B["Fluxo de suporte"]:::bom
  R -- "não sei" --> C["Pergunta ou passa a uma pessoa"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A saída "não sei" é a mais importante. Sem ela, todo caso estranho vai para o lugar errado, sem aviso.

## Erros comuns
- Não medir o acerto da triagem. Separe exemplos reais e confira cada tipo.
- Tipos que se sobrepõem. Se duas pessoas discordam do tipo, o modelo também vai errar.
- Usar um modelo quando uma regra basta, como o menu que a pessoa já escolheu.
- Supor um assunto por mensagem. "Quero o dinheiro de volta porque veio quebrado" tem dois.

## Qual escolher
- **Routing:** decide **antes**, olhando o pedido.
- **[[model_cascade|Model Cascade]]:** decide **depois**, olhando a resposta do modelo barato.
- **[[orchestrator_workers|Orchestrator-Workers]]:** um pedido vira várias tarefas.

## Para quem já tem experiência
- Um classificador pequeno, treinado com os seus exemplos, pode ser mais barato e estável que um modelo de linguagem.
- Veja a matriz de erros por tipo. A média esconde a rota rara que sempre falha.
- A rota não é controle de acesso. Cada fluxo confere a permissão por conta própria.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
