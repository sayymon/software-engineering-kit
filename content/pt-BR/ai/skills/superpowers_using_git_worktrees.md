---
id: superpowers_using_git_worktrees
tipo: skill
nome: Using Git Worktrees
descricao: "Garante um espaço de trabalho isolado, com a ferramenta nativa do agente ou git worktree."
exemplo: "Abrir um worktree para a correção sem tocar na branch em andamento."
quando_usar:
  - "Trabalho paralelo ou plano que pede isolamento."
  - "Antes de executar um plano de implementação."
quando_evitar:
  - "Já se está em um worktree isolado."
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
  - "[[com_set_t8]]"
tecnicas:
  - "[[tec_agente_de_codigo]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/obra/superpowers
caminho: skills/using-git-worktrees/SKILL.md
commit: 22f0b463e7a5e579904dd6211a520321035526f7
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_superpowers_using_git_worktrees
    tipo: artigo
    titulo: "SKILL.md de using-git-worktrees (obra/superpowers)"
    link: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/using-git-worktrees/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_superpowers_using_git_worktrees
status: rascunho
aliases:
  - superpowers:using-git-worktrees
tags:
  - skill
  - agente-codigo
---
# Using Git Worktrees
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`using-git-worktrees`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[superpowers]]
- Arquivo: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/using-git-worktrees/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit `22f0b463e7a5e579904dd6211a520321035526f7`.
