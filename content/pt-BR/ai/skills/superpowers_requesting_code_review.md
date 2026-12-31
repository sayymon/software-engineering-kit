---
id: superpowers_requesting_code_review
tipo: skill
nome: Requesting Code Review
descricao: "Envia a mudança a um subagente revisor com contexto preciso e trata os achados por severidade."
exemplo: "Pedir a revisão da branch antes do merge."
quando_usar:
  - "Ao fechar uma tarefa grande ou antes do merge."
  - "Antes de uma refatoração, para ter um ponto de partida."
quando_evitar:
  - "Como substituto do review humano."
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
  - "[[com_rev_t1]]"
tecnicas:
  - "[[tec_agente_de_codigo]]"
  - "[[tec_code_review]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/obra/superpowers
caminho: skills/requesting-code-review/SKILL.md
commit: 22f0b463e7a5e579904dd6211a520321035526f7
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_superpowers_requesting_code_review
    tipo: artigo
    titulo: "SKILL.md de requesting-code-review (obra/superpowers)"
    link: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/requesting-code-review/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_superpowers_requesting_code_review
status: rascunho
aliases:
  - superpowers:requesting-code-review
tags:
  - skill
  - agente-codigo
---
# Requesting Code Review
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`requesting-code-review`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[superpowers]]
- Arquivo: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/requesting-code-review/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit `22f0b463e7a5e579904dd6211a520321035526f7`.
