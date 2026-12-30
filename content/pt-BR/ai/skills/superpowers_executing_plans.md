---
id: superpowers_executing_plans
tipo: skill
nome: Executing Plans
descricao: "Executa o plano na própria sessão, tarefa a tarefa, com TDD e um review final em contexto novo."
exemplo: "Implementar o plano aprovado registrando cada decisão tomada no caminho."
quando_usar:
  - "Há um plano e não se quer um subagente por tarefa."
  - "O agente não tem subagentes disponíveis."
quando_evitar:
  - "Ainda não existe plano."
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
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/obra/superpowers
caminho: skills/executing-plans/SKILL.md
commit: 22f0b463e7a5e579904dd6211a520321035526f7
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_superpowers_executing_plans
    tipo: artigo
    titulo: "SKILL.md de executing-plans (obra/superpowers)"
    link: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/executing-plans/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_superpowers_executing_plans
status: rascunho
aliases:
  - superpowers:executing-plans
tags:
  - skill
  - agente-codigo
---
# Executing Plans
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`executing-plans`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[superpowers]]
- Arquivo: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/executing-plans/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit `22f0b463e7a5e579904dd6211a520321035526f7`.
