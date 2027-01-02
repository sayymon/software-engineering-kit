---
id: llm_as_judge
tipo: padrao
nome: LLM-as-Judge
aliases:
  - Modelo como juiz
  - LLM como avaliador
descricao: Usa um LLM para avaliar respostas de outro modelo (ou do mesmo) segundo uma rubrica, o que permite medir qualidade em escala quando métricas automáticas não bastam.
fonte_ids:
  - arxiv_llm_judge
  - anthropic_agents
exemplo: Um juiz pontua cada resposta do RAG de 1 a 5 em fidelidade ao contexto e o pipeline falha se a média cair abaixo de 4.
quando_usar:
  - Avaliação contínua de prompts, RAG e agentes
  - Comparação A/B entre modelos ou versões de prompt
  - Filtros de qualidade em produção
quando_evitar:
  - Tarefas com resposta objetiva verificável por código (teste automatizado é melhor)
  - Decisões de alto risco sem validação por humanos
status: publicado
categorias:
  - "[[evals_observabilidade|Evals e observabilidade]]"
familia: ia
subfamilia: Qualidade e segurança
problema: Avaliação humana não escala e métricas lexicais (BLEU, ROUGE) não capturam qualidade de respostas abertas.
tradeoffs:
  - "Ganha: avaliação escalável e barata; paga: vieses do juiz (posição, verbosidade, autopreferência)"
  - "Ganha: rubricas flexíveis; paga: precisa de calibração contra avaliações humanas"
consequencias:
  - Calibre o juiz com um conjunto dourado rotulado por pessoas
  - Use rubricas curtas e saída estruturada com justificativa
padroes:
  - "[[evaluator_optimizer|Evaluator-Optimizer]]"
  - "[[guardrails_llm|Guardrails]]"
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[model_cascade|Model Cascade]]"
  - "[[parallelization_llm|Parallelization]]"
  - "[[reflection|Reflection]]"
casosDeUso:
  - "[[avaliacao_de_prompts|Avaliação de prompts]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# LLM-as-Judge
<!-- padrao:gen -->

## A ideia
Um modelo corrige as provas de outro, com um gabarito de critérios. Dá para avaliar milhares de respostas, o que pessoas não conseguiriam.

```mermaid
flowchart TD
  R["Resposta do assistente"]:::base --> J["Juiz: segue os critérios escritos"]:::foco
  F["Fonte usada na resposta"]:::base --> J
  J --> N["Aprovado ou reprovado, com o motivo"]:::bom
  H["Notas dadas por pessoas"]:::base -. "conferem o juiz" .-> J
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O juiz também erra. Antes de confiar nele, compare com notas dadas por pessoas.

## Como começar
1. Junte de 50 a 100 respostas reais e peça a pessoas que as avaliem.
2. Escreva **um** critério por vez, com resposta sim ou não.
3. Rode o juiz nas mesmas respostas.
4. Leia as discordâncias e ajuste o critério.
5. Só então use em escala, e repita a conferência de tempos em tempos.

## Vícios conhecidos
- **Posição:** numa comparação, tende a preferir uma das posições. Inverta a ordem e compare.
- **Tamanho:** tende a preferir a resposta longa.
- **Semelhança:** tende a favorecer texto do próprio modelo.

## Erros comuns
- Usar juiz no que um código confere, como formato ou conta.
- Nota de 1 a 10 sem dizer o que é um 7.
- Mudar o modelo juiz e comparar com as notas antigas.

## Para quem já tem experiência
- Olhe separadamente quanto ele aprova o ruim e quanto reprova o bom. A concordância geral engana quando quase tudo é bom.
- O texto avaliado pode trazer instruções para o juiz. Separe-o como dado.
- Fixe a versão do modelo e da instrução do juiz junto com o resultado.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
