---
id: superpowers_subagent_driven_development
tipo: skill
nome: Subagent-Driven Development
descricao: "Executa o plano com um subagente novo por tarefa, review a cada uma e review final da branch."
exemplo: "Implementar tarefas independentes do plano com revisão entre elas."
quando_usar:
  - "Plano com tarefas independentes."
  - "O contexto da sessão principal precisa ficar livre para coordenar."
quando_evitar:
  - "Tarefas muito acopladas ou sem plano."
colecao: "[[superpowers]]"
agentes:
  - "[[claude_code]]"
  - "[[cursor]]"
  - "[[opencode]]"
  - "[[github_copilot]]"
papeis:
  - "[[dev]]"
  - "[[tech_lead]]"
tarefas:
  - "[[com_dea_t2]]"
tecnicas:
  - "[[tec_agente_de_codigo]]"
  - "[[multi_agent]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/obra/superpowers
caminho: skills/subagent-driven-development/SKILL.md
commit: 22f0b463e7a5e579904dd6211a520321035526f7
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_superpowers_subagent_driven_development
    tipo: artigo
    titulo: "SKILL.md de subagent-driven-development (obra/superpowers)"
    link: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/subagent-driven-development/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_superpowers_subagent_driven_development
status: rascunho
aliases:
  - superpowers:subagent-driven-development
tags:
  - skill
  - agente-codigo
---
# Subagent-Driven Development
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`subagent-driven-development`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[superpowers]]
- Arquivo: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/subagent-driven-development/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit `22f0b463e7a5e579904dd6211a520321035526f7`.
