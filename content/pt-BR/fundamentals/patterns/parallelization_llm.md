---
id: parallelization_llm
tipo: padrao
nome: Parallelization
aliases:
  - Paralelização
  - Sectioning e Voting
descricao: "Executa várias chamadas de LLM ao mesmo tempo: dividindo a tarefa em partes independentes (sectioning) ou repetindo a mesma tarefa para agregar por votação."
fonte_ids:
  - anthropic_agents
  - gcp_agentic_patterns
exemplo: Cinco chamadas classificam o mesmo documento e a categoria mais votada vence.
quando_usar:
  - Subtarefas independentes (revisar várias seções ao mesmo tempo)
  - Votação entre várias respostas para aumentar a confiança
  - Guardrails rodando em paralelo à geração
quando_evitar:
  - Etapas que dependem do resultado anterior
  - Limites de taxa do provedor que impedem a concorrência
status: publicado
categorias:
  - "[[orquestracao_llm|Orquestração de LLM]]"
  - "[[framework_agentes|Framework de agentes]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Processar subtarefas independentes em sequência é lento, e uma única resposta carece de confiança em decisões sensíveis.
tradeoffs:
  - "Ganha: latência menor e maior confiança por consenso; paga: custo multiplicado pelo número de chamadas"
  - "Ganha: especialização por parte; paga: agregação dos resultados exige lógica adicional"
consequencias:
  - Rate limits e orçamento de tokens definem o grau de paralelismo
  - Agregue por regra determinística sempre que possível
padroes:
  - "[[llm_as_judge|LLM-as-Judge]]"
  - "[[orchestrator_workers|Orchestrator-Workers]]"
  - "[[prompt_chaining|Prompt Chaining]]"
casosDeUso:
  - "[[classificacao_e_extracao_em_alto_volume|Classificação e extração em alto volume]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[analise_de_documentos_e_imagens|Análise de documentos e imagens]]"
  - "[[avaliacao_de_prompts|Avaliação de prompts]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Parallelization
<!-- padrao:gen -->

## A ideia
Há dois jeitos de usar várias chamadas ao mesmo tempo: **dividir** o trabalho ou **repetir** para ter mais certeza.

```mermaid
flowchart TD
  D["Contrato de 3 partes"]:::base --> A["Revisa preços"]:::foco
  D --> B["Revisa prazos"]:::foco
  D --> C["Revisa multas"]:::foco
  A --> J["Junta os achados"]:::bom
  B --> J
  C --> J
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Para **repetir**, as três fazem a mesma pergunta, e vence a resposta mais votada.

## Quando cada um ajuda
- **Dividir:** as partes não dependem umas das outras. O ganho é tempo e foco.
- **Repetir:** errar custa caro, e as respostas variam entre tentativas. O ganho é confiança.

## Erros comuns
- Achar que votação corrige tudo. Se o modelo erra sempre do mesmo jeito, as cinco respostas erram juntas.
- Dividir o que depende do resto. A parte de multas cita um prazo que ela não viu.
- Estourar o limite de chamadas do provedor.
- Não decidir o que fazer quando uma das partes falha.

## Qual escolher
- **Parallelization:** as partes são conhecidas antes.
- **[[orchestrator_workers|Orchestrator-Workers]]:** um modelo descobre as partes na hora.
- **[[prompt_chaining|Prompt Chaining]]:** uma parte precisa da anterior.

## Para quem já tem experiência
- O tempo total é o da chamada mais lenta. Ponha limite e siga com o que chegou, se a tarefa permitir.
- Para votar com erros menos parecidos, varie a instrução ou o modelo.
- Rodar a verificação de segurança ao lado da resposta é um bom uso: só entregue depois que ela aprovar.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
