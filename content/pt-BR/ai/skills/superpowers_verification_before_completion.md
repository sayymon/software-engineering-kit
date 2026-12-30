---
id: superpowers_verification_before_completion
tipo: skill
nome: Verification Before Completion
descricao: "Só permite declarar o trabalho pronto depois de rodar a verificação e ler o resultado."
exemplo: "Rodar testes e build antes de dizer que o bug foi corrigido."
quando_usar:
  - "Antes de commit, PR ou aviso de conclusão."
  - "Ao conferir o resultado que um subagente relatou."
quando_evitar:
  - "Exploração sem entrega a verificar."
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
caminho: skills/verification-before-completion/SKILL.md
commit: 22f0b463e7a5e579904dd6211a520321035526f7
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_superpowers_verification_before_completion
    tipo: artigo
    titulo: "SKILL.md de verification-before-completion (obra/superpowers)"
    link: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/verification-before-completion/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_superpowers_verification_before_completion
status: rascunho
aliases:
  - superpowers:verification-before-completion
tags:
  - skill
  - agente-codigo
---
# Verification Before Completion
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`verification-before-completion`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[superpowers]]
- Arquivo: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/verification-before-completion/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit `22f0b463e7a5e579904dd6211a520321035526f7`.
