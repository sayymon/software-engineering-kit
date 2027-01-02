---
id: guardrails_llm
tipo: padrao
nome: Guardrails
aliases:
  - Guardrails de LLM
  - Trilhos de segurança
descricao: "Camadas de validação de entrada e saída do LLM que bloqueiam, corrigem ou escalam conteúdos fora da política: injeção de prompt, dados sensíveis, tópicos negados, toxicidade e alucinações."
fonte_ids:
  - arxiv_nemo_guardrails
  - anthropic_agents
  - owasp_injecao_de_prompt
exemplo: Um filtro de entrada detecta injeção de prompt e outro filtro de saída mascara CPF antes da resposta ao usuário.
quando_usar:
  - Aplicações voltadas a clientes e a dados regulados
  - Agentes com ferramentas que agem em sistemas reais
  - Requisitos de compliance e de marca
quando_evitar:
  - Protótipos internos sem dados sensíveis
  - Quando os filtros geram tantos falsos positivos que bloqueiam o uso legítimo
status: publicado
fontes:
  - id: arxiv_nemo_guardrails
    tipo: artigo
    titulo: "NeMo Guardrails: A Toolkit for Controllable and Safe LLM Applications (Rebedea et al.)"
    link: https://arxiv.org/abs/2310.10501
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: owasp_injecao_de_prompt
    tipo: guia
    titulo: "LLM01 Prompt Injection (OWASP GenAI Security Project)"
    link: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[guardrails_seguranca_llm|Guardrails e segurança de LLM]]"
  - "[[orquestracao_llm|Orquestração de LLM]]"
familia: ia
subfamilia: Qualidade e segurança
problema: Modelos podem vazar dados, seguir instruções maliciosas embutidas em conteúdo e produzir respostas fora da política da empresa.
tradeoffs:
  - "Ganha: redução de riscos de segurança e reputação; paga: latência e falsos positivos a calibrar"
  - "Ganha: política aplicada de forma consistente; paga: não substitui permissões mínimas e isolamento de ferramentas"
consequencias:
  - Guardrails entram em camadas (entrada, saída e ações), sem depender de uma só barreira
  - Registre e revise os bloqueios para ajustar as regras
padroes:
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[llm_as_judge|LLM-as-Judge]]"
  - "[[structured_output|Structured Output]]"
  - "[[tool_use|Tool Use (padrão)]]"
casosDeUso:
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[rag_sobre_base_de_conhecimento|RAG sobre base de conhecimento]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Guardrails
<!-- padrao:gen -->

## A ideia
São as grades de proteção da estrada: não dirigem por você, mas seguram quando algo sai do caminho. Ficam na entrada, na saída e nas ações.

```mermaid
flowchart TD
  P["Mensagem da pessoa"]:::base --> E["Confere a entrada"]:::foco --> M["Modelo escolhe uma ação"]:::base --> A["Confere a ação e a permissão"]:::foco --> S["Confere a saída"]:::foco --> R["Resposta"]:::bom
  E -. "reprovou" .-> N["Recusa, corrige ou chama uma pessoa"]:::ruim
  A -. "reprovou" .-> N
  S -. "reprovou" .-> N
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

São três pontos de conferência, porque nenhum deles pega tudo sozinho.

## O que protege de verdade
Filtro de texto **reduz** o risco, mas não elimina: segundo a OWASP, não está claro se existe método infalível contra injeção de prompt. Por isso, a ordem é:
1. **Limitar o que o modelo pode fazer.** Menos permissões, menos estrago.
2. **Pedir confirmação** para o que não tem volta.
3. **Filtrar** entrada e saída.
4. **Registrar e testar** com ataques de verdade.

## Erros comuns
- Pôr a regra só na instrução do modelo. Instrução é pedido, e não trava.
- Filtrar a mensagem da pessoa e esquecer o documento, a página e o resultado da ferramenta.
- Bloquear sem explicar. Diga o que a pessoa pode fazer.
- Não medir o bloqueio de pedidos legítimos.

## Para quem já tem experiência
- Regras de código primeiro; modelos classificadores depois. As primeiras são rápidas e previsíveis.
- Decida o que acontece quando o filtro cai. Em ação sensível, pare.
- Resposta enviada aos poucos escapa do filtro de saída. Segure um trecho antes de mostrar.
- Veja [[least_privilege|Menor privilégio]] e [[prompt_injection|Prompt injection]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
