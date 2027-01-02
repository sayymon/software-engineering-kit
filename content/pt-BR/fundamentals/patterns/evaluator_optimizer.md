---
id: evaluator_optimizer
tipo: padrao
nome: Evaluator-Optimizer
aliases:
  - Gerador e avaliador
descricao: Um LLM gera a resposta e outro a avalia com critérios explícitos, devolvendo feedback em um laço até a saída atingir a qualidade desejada.
fonte_ids:
  - anthropic_agents
  - arxiv_llm_judge
  - arxiv_reflexion
exemplo: O gerador traduz um contrato e o avaliador aponta termos jurídicos imprecisos até a revisão passar.
quando_usar:
  - Tradução e escrita com critérios definidos
  - Busca em que várias rodadas refinam o resultado
  - Geração de código com avaliação automatizada
quando_evitar:
  - Critérios vagos, em que o avaliador não dá feedback acionável
  - Casos em que uma geração já atende ao requisito
status: publicado
categorias:
  - "[[evals_observabilidade|Evals e observabilidade]]"
  - "[[framework_agentes|Framework de agentes]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Quando existem critérios claros de qualidade, a primeira geração raramente os atende, e a iteração humana é cara.
tradeoffs:
  - "Ganha: qualidade crescente por iteração; paga: custo e latência de vários ciclos"
  - "Ganha: critérios explícitos e auditáveis; paga: o avaliador herda vieses e pode premiar respostas erradas"
consequencias:
  - Defina um teto de iterações e um critério numérico de aceite
  - Calibre o avaliador contra amostras avaliadas por humanos
padroes:
  - "[[llm_as_judge|LLM-as-Judge]]"
  - "[[prompt_chaining|Prompt Chaining]]"
  - "[[reflection|Reflection]]"
casosDeUso:
  - "[[avaliacao_de_prompts|Avaliação de prompts]]"
  - "[[revisao_e_correcao_de_texto|Revisão e correção de texto]]"
  - "[[traducao_de_textos|Tradução de textos]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Evaluator-Optimizer
<!-- padrao:gen -->

## A ideia
Um escreve, e outro é o editor. O editor não diz só "não gostei": diz o que falta.

```mermaid
flowchart TD
  G["Escreve a tradução"]:::base --> A{"Editor: atende aos 3 critérios?"}:::foco
  A -- "não: o termo da cláusula 2 está errado" --> G
  A -- "sim" --> F["Entrega"]:::bom
  A -- "limite de voltas" --> H["Passa a uma pessoa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Serve para o seu caso?
Duas perguntas:
1. Quando uma pessoa aponta o que está errado, o modelo melhora?
2. Um modelo consegue apontar isso tão bem quanto a pessoa?

Com um "não", o ciclo só gasta mais.

## Erros comuns
- Critério vago, como "que fique bom". Escreva algo que dê para responder com sim ou não.
- Editor que sempre aprova ou sempre acha algo. Teste-o com exemplos já avaliados por pessoas.
- Otimizar para agradar ao editor. Confira o resultado com pessoas de tempos em tempos.
- Não prever o que acontece quando o limite de voltas chega.

## Qual escolher
- **Evaluator-Optimizer:** a avaliação devolve orientação, e o texto melhora.
- **[[llm_as_judge|LLM-as-Judge]]:** a avaliação só dá nota, para medir ou comparar.
- **[[reflection|Reflection]]:** o mesmo agente se corrige, de preferência com testes.

## Para quem já tem experiência
- Ponha antes do editor as conferências que o código faz. São baratas e não têm opinião.
- O editor deve ver o pedido original e as fontes, e não só o texto.
- Use outro modelo como editor quando puder: há indício de que modelos favorecem os próprios textos.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
