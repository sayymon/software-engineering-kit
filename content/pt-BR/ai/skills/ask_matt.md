---
id: ask_matt
tipo: skill
nome: Ask Matt
descricao: "Roteador sobre as skills da coleção: diz qual skill ou fluxo serve para a situação descrita."
exemplo: "Descrever \"tenho um bug intermitente e uma spec pela metade\" e receber a ordem de skills a usar."
quando_usar:
  - "Ao começar uma demanda e não saber qual skill da coleção usar."
  - "Para pessoas novas no conjunto de skills."
quando_evitar:
  - "Quando a skill certa já é conhecida."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[dev]]"
  - "[[tech_lead]]"
  - "[[pm]]"
tarefas:
  - "[[com_set_t4]]"
  - "[[com_set_t5]]"
invocacao: manual
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/ask-matt/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_ask_matt
    tipo: artigo
    titulo: "SKILL.md de ask-matt (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/ask-matt/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_ask_matt
status: rascunho
aliases:
  - ask-matt
tags:
  - skill
  - agente-codigo
---
# Ask Matt
## Como invocar
Só roda quando você a chama pelo nome (`ask-matt`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/ask-matt/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
