---
id: react_agente
tipo: padrao
nome: ReAct
aliases:
  - Reason and Act
  - Reasoning and Acting
descricao: "O modelo alterna raciocínio e ação: pensa sobre o próximo passo, chama uma ferramenta, observa o resultado e repete até concluir. É o laço básico de muitos agentes."
fonte_ids:
  - arxiv_react
  - anthropic_agents
exemplo: O agente pensa que precisa do preço atual, chama a ferramenta de busca, lê o resultado e responde.
quando_usar:
  - Tarefas abertas em que o próximo passo depende do resultado do anterior
  - Agentes que usam busca, código e APIs
  - Depuração com rastros de raciocínio visíveis
quando_evitar:
  - Fluxos previsíveis com passos fixos (use Prompt Chaining)
  - Tarefas curtas sem ferramentas
status: publicado
fontes:
  - id: arxiv_react
    tipo: artigo
    titulo: "ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al.)"
    link: https://arxiv.org/abs/2210.03629
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Só raciocinar (sem consultar o mundo) leva a alucinações, e só agir (sem raciocinar) leva a ações desordenadas.
tradeoffs:
  - "Ganha: flexibilidade para tarefas imprevisíveis; paga: custo e latência de vários ciclos de LLM"
  - "Ganha: rastro das ações para depurar; paga: risco de loops e de desvio sem limites de passos"
consequencias:
  - Limite de iterações e critério de parada são obrigatórios
  - Cada ferramenta precisa de descrição clara e erros informativos
padroes:
  - "[[agentic_rag|Agentic RAG]]"
  - "[[plan_and_execute|Plan-and-Execute]]"
  - "[[reflection|Reflection]]"
  - "[[tool_use|Tool Use (padrão)]]"
casosDeUso:
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
  - "[[agente_que_usa_o_computador|Agente que usa o computador]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# ReAct
<!-- padrao:gen -->

## A ideia
Pense, aja, olhe o que aconteceu e pense de novo. É como procurar uma chave: cada lugar vazio muda o próximo passo.

```mermaid
flowchart TD
  P["Pensa: preciso do preço de hoje"]:::base --> A["Age: consulta a tabela"]:::foco --> O["Observa: 49 reais"]:::base --> D{"Já dá para responder?"}:::foco
  D -- "sim" --> R["Responde"]:::bom
  D -- "não" --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

É o ciclo básico de quase todo agente.

## Três freios obrigatórios
1. **Número máximo de voltas.**
2. **Limite de gasto ou de tempo.**
3. **Aviso de repetição:** a mesma ação, com os mesmos dados, duas vezes seguidas.

Ao bater num freio, entregue o que foi descoberto e diga que parou.

## Erros comuns
- Usar quando os passos são sempre os mesmos. Um fluxo fixo é mais barato.
- Erro de ferramenta sem explicação. O agente repete a mesma tentativa.
- Aceitar "terminei" sem conferir. Verifique o resultado no mundo: o teste passou? o arquivo existe?
- Deixar a conversa crescer até o modelo perder o objetivo.

## Qual escolher
- **ReAct:** o próximo passo depende do que acabou de acontecer.
- **[[plan_and_execute|Plan-and-Execute]]:** dá para planejar antes e revisar no caminho.
- **[[prompt_chaining|Prompt Chaining]]:** os passos são fixos.

## Para quem já tem experiência
- O raciocínio escrito ajuda a depurar, mas não prova como o modelo decidiu. Audite as ações e os resultados.
- Modelos atuais já fazem esse ciclo com chamada de ferramenta, sem a instrução do artigo original.
- Resuma ou descarte resultados antigos de ferramentas para o contexto não encher.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
