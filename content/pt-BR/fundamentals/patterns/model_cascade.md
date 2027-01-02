---
id: model_cascade
tipo: padrao
nome: Model Cascade
aliases:
  - Cascata de modelos
  - Decision Model Gate
descricao: Tenta primeiro um modelo barato e escala para um mais forte apenas quando a confiança é baixa. Um modelo de decisão tipado pode atuar como portão, devolvendo escolha e confiança sem gerar texto.
fonte_ids:
  - arxiv_frugalgpt
  - anthropic_agents
exemplo: Um modelo pequeno responde as perguntas comuns, e as que não passam na conferência sobem para um modelo maior.
quando_usar:
  - Alto volume com mistura de pedidos fáceis e difíceis
  - Metas de custo por requisição
  - Classificação, extração e roteamento com confiança calibrada
quando_evitar:
  - Cenários em que toda requisição é difícil
  - Quando a confiança do modelo barato é mal calibrada e não há como validá-la
status: publicado
categorias:
  - "[[modelo_decisao|Modelo de decisão]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Custo e desempenho
problema: Usar o modelo mais forte para todo pedido desperdiça custo e latência, pois a maior parte das entradas é simples.
tradeoffs:
  - "Ganha: redução relevante de custo mantendo a qualidade nos casos difíceis; paga: latência extra nos pedidos que escalam"
  - "Ganha: uso eficiente de modelos fortes; paga: calibração do limiar de confiança e monitoramento de erros do modelo barato"
consequencias:
  - Métricas de taxa de escalonamento e de erro por faixa guiam o ajuste do limiar
  - Um modelo de decisão como portão dá confiança tipada para a regra de escalonamento
padroes:
  - "[[llm_as_judge|LLM-as-Judge]]"
  - "[[routing_llm|Routing]]"
  - "[[semantic_caching|Semantic Caching]]"
casosDeUso:
  - "[[classificacao_e_extracao_em_alto_volume|Classificação e extração em alto volume]]"
  - "[[modelos_de_decisao_e_fine_tuning|Modelos de decisão e fine-tuning]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Model Cascade
<!-- padrao:gen -->

## A ideia
Comece pelo atendente e chame o especialista só quando for preciso. O modelo barato tenta; se a resposta não passa na conferência, o pedido sobe para o mais forte.

```mermaid
flowchart TD
  P["Pedido"]:::base --> B["Modelo barato responde"]:::base --> C{"Passou na conferência?"}:::foco
  C -- "sim" --> R["Entrega"]:::bom
  C -- "não" --> F["Modelo forte responde"]:::foco --> R
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Tudo depende da conferência. Se ela deixa passar resposta ruim, você economiza entregando erro.

## Como conferir, do melhor para o pior
1. Um código diz se está certo: formato, conta, teste.
2. Um classificador treinado com os seus exemplos.
3. Várias respostas do modelo barato concordam.
4. O próprio modelo diz que tem certeza. É o sinal mais fraco.

## A conta
Quem sobe paga **os dois** modelos e espera **os dois**. Se metade dos pedidos sobe, talvez seja melhor ir direto ao mais forte. Calcule com os seus números.

## Qual escolher
- **Model Cascade:** tenta, confere e sobe.
- **[[routing_llm|Routing]]:** escolhe o modelo antes, pelo tipo de pedido. Não paga duas vezes.
- **Um modelo só:** volume pequeno, ou o barato já passa na avaliação.

## Para quem já tem experiência
- Amostre também o que **não** subiu. É ali que o erro se esconde.
- Refaça a comparação quando sair modelo novo. O barato de hoje pode dispensar a cascata.
- Em ação que não tem volta, não economize na conferência.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
