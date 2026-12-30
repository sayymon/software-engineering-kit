---
id: superpowers_systematic_debugging
tipo: skill
nome: Systematic Debugging
descricao: "Exige achar a causa raiz antes de propor correção, em fases de investigação."
exemplo: "Investigar um teste intermitente antes de mexer no código."
quando_usar:
  - "Bug, falha de teste ou comportamento inesperado."
  - "Correções anteriores não resolveram o problema."
quando_evitar:
  - "Mudanças sem falha a explicar."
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
  - "[[bug_cor_t1]]"
tecnicas:
  - "[[tec_agente_de_codigo]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/obra/superpowers
caminho: skills/systematic-debugging/SKILL.md
commit: 22f0b463e7a5e579904dd6211a520321035526f7
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_superpowers_systematic_debugging
    tipo: artigo
    titulo: "SKILL.md de systematic-debugging (obra/superpowers)"
    link: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/systematic-debugging/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_superpowers_systematic_debugging
status: rascunho
aliases:
  - superpowers:systematic-debugging
tags:
  - skill
  - agente-codigo
---
# Systematic Debugging
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`systematic-debugging`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[superpowers]]
- Arquivo: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/systematic-debugging/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit `22f0b463e7a5e579904dd6211a520321035526f7`.
