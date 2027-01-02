---
id: reflection
tipo: padrao
nome: Reflection
aliases:
  - Autorreflexão
  - Self-Refine
  - Reflexion
descricao: O modelo critica a própria saída (ou outro modelo a critica) e a revisa em novos ciclos, usando o feedback para melhorar o resultado.
fonte_ids:
  - arxiv_reflexion
  - anthropic_agents
  - arxiv_autocorrecao
exemplo: O agente escreve a função, roda os testes, lê a falha e corrige o código até os testes passarem.
quando_usar:
  - Geração de código com testes como sinal de feedback
  - Textos com critérios claros de qualidade
  - Tarefas em que a verificação é mais fácil que a geração
quando_evitar:
  - Respostas simples em que a primeira tentativa basta
  - Quando não existe critério objetivo e o modelo reforça os próprios erros
status: publicado
fontes:
  - id: arxiv_autocorrecao
    tipo: guia
    titulo: "Large Language Models Cannot Self-Correct Reasoning Yet"
    link: https://arxiv.org/abs/2310.01798
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[evals_observabilidade|Evals e observabilidade]]"
familia: ia
subfamilia: Agentes e fluxos
problema: A primeira resposta de um LLM costuma ter falhas que dá para corrigir quando um teste, uma fonte ou um critério mostra onde está o erro.
tradeoffs:
  - "Ganha: qualidade maior em tarefas verificáveis; paga: múltiplas chamadas de LLM e latência"
  - "Ganha: autocorreção sem intervenção humana; paga: risco de ciclos sem convergência"
consequencias:
  - Defina um limite de iterações e um critério objetivo de parada
  - Feedback externo (testes, análise de código) é mais confiável que a autocrítica pura
padroes:
  - "[[agent_memory|Agent Memory]]"
  - "[[agentic_rag|Agentic RAG]]"
  - "[[evaluator_optimizer|Evaluator-Optimizer]]"
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[llm_as_judge|LLM-as-Judge]]"
  - "[[plan_and_execute|Plan-and-Execute]]"
  - "[[react_agente|ReAct (padrão)]]"
casosDeUso:
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[revisao_e_correcao_de_texto|Revisão e correção de texto]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Reflection
<!-- padrao:gen -->

## A ideia
Fazer, conferir, corrigir. A revisão funciona quando há algo **de fora** para mostrar o erro.

```mermaid
flowchart TD
  E["Escreve a função"]:::base --> T{"Os testes passam?"}:::foco
  T -- "não: mostra a falha" --> C["Corrige com base na falha"]:::base --> T
  T -- "sim" --> F["Entrega"]:::bom
  T -- "3 tentativas" --> H["Para e chama uma pessoa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## "Revise a sua resposta" resolve?
Nem sempre. Um estudo de 2023 mostrou que, em raciocínio, os modelos têm dificuldade de corrigir os próprios erros sem ajuda externa, e às vezes trocam o certo pelo errado. Dê um sinal de verdade, nesta ordem de preferência:
1. teste, compilador ou consulta que diz certo ou errado;
2. regra conferida por código;
3. fonte para comparar;
4. critério escrito, avaliado por outro modelo.

## Erros comuns
- Revisar sem sinal externo e confiar mais no resultado por isso.
- Não limitar as tentativas.
- Ficar com a última versão, e não com a melhor.
- Deixar o agente mudar o teste para ele passar.

## Qual escolher
- **Reflection:** o mesmo agente se corrige com um sinal.
- **[[evaluator_optimizer|Evaluator-Optimizer]]:** quem avalia é separado de quem faz.
- **[[human_in_the_loop|Human-in-the-Loop]]:** quem decide é uma pessoa.

## Para quem já tem experiência
- Meça o ganho de cada rodada e corte onde o resultado para de melhorar.
- No artigo Reflexion, a lição fica guardada em texto para a tentativa seguinte. Isso também guarda lição errada: dê validade.
- Recomeçar do zero às vezes vence corrigir uma tentativa ruim.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
