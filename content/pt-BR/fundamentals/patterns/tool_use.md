---
id: tool_use
tipo: padrao
nome: Tool Use
aliases:
  - Function Calling
  - Chamada de ferramentas
descricao: O modelo recebe a descrição de ferramentas (funções, APIs, MCP) e decide quando chamá-las com argumentos estruturados, e a aplicação executa a chamada e devolve o resultado ao modelo.
fonte_ids:
  - claude_tool_use
  - arxiv_toolformer
  - anthropic_agents
exemplo: O modelo pede a consulta do pedido 123, a aplicação confere a permissão, consulta e devolve o resultado para o modelo responder.
quando_usar:
  - Acesso a APIs, bancos e busca na web
  - Execução de código e cálculos exatos
  - Automação de tarefas em sistemas de terceiros via MCP
quando_evitar:
  - Perguntas respondíveis só com conhecimento do modelo
  - Ações irreversíveis sem confirmação humana e sem permissões mínimas
status: publicado
fontes:
  - id: arxiv_toolformer
    tipo: artigo
    titulo: "Toolformer: Language Models Can Teach Themselves to Use Tools (Schick et al.)"
    link: https://arxiv.org/abs/2302.04761
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[framework_agentes|Framework de agentes]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
  - "[[agentes_computador_navegador|Agentes que usam computador e navegador]]"
familia: ia
subfamilia: Agentes e fluxos
problema: Modelos de linguagem sozinhos não acessam dados atuais, não executam código nem agem em sistemas externos.
tradeoffs:
  - "Ganha: capacidade de agir e de consultar dados atuais; paga: superfície de ataque maior (injeção de prompt via resultados)"
  - "Ganha: respostas fundamentadas em dados reais; paga: erros de argumentos e chamadas redundantes aumentam o custo"
consequencias:
  - Descrições claras e schemas estritos melhoram a seleção de ferramentas
  - Permissões mínimas e confirmação para ações sensíveis são obrigatórias
padroes:
  - "[[agentic_rag|Agentic RAG]]"
  - "[[guardrails_llm|Guardrails]]"
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[multi_agent|Multi-Agent]]"
  - "[[react_agente|ReAct (padrão)]]"
  - "[[structured_output|Structured Output]]"
casosDeUso:
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[agente_que_usa_o_computador|Agente que usa o computador]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Tool Use
<!-- padrao:gen -->

## A ideia
O modelo só escreve texto. Para agir, ele escreve um **pedido**, e é o seu programa que executa.

```mermaid
flowchart TD
  P["Pessoa: onde está o pedido 123?"]:::base --> M["Modelo pede: consultar o pedido 123"]:::foco
  M --> S["Seu programa confere a permissão e consulta"]:::bom
  S --> R["Modelo lê o resultado e responde"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O modelo nunca toca no banco. Quem decide se o pedido pode ser atendido é o seu código.

## Se você está começando
Dê uma ferramenta só, de **leitura**. Veja quando o modelo a chama e o que ele erra. Só depois acrescente outras, e deixe por último as que mudam algo.

## Erros comuns
- Descrição vaga. Diga o que a ferramenta faz, quando usar e quando não usar. É o que o modelo lê para escolher.
- Confiar nos argumentos. Valide tudo: se faltar um dado, o modelo pode inventar.
- Usar a permissão do sistema no lugar da permissão da pessoa que pediu.
- Responder "erro 500". Diga ao modelo o que deu errado e o que tentar.
- Ferramentas demais e parecidas. O modelo se confunde na escolha.

## Para quem já tem experiência
- O resultado da ferramenta é texto de fora, e pode trazer instruções escondidas. Trate como dado. Veja [[prompt_injection|Prompt injection]].
- Ação que muda algo precisa aguentar repetição e, quando não tem volta, pedir confirmação. Veja [[human_in_the_loop|Human-in-the-Loop]].
- Alguns provedores executam ferramentas próprias, como a busca na web. Nelas, quem roda é o provedor; veja que dados saem e o que fica registrado.
- Prefira uma ferramenta que faz o trabalho inteiro a três que precisam ser chamadas em ordem.
- Registre cada chamada com os argumentos, o resultado e a pessoa que pediu.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
