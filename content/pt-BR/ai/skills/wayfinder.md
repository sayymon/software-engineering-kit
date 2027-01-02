---
id: wayfinder
tipo: skill
nome: Wayfinder
descricao: "Planeja um trabalho grande demais para uma sessão como um mapa de tickets de decisão no tracker e resolve uma decisão por vez até o caminho ficar claro."
exemplo: "Planejar a migração do checkout como uma sequência de decisões, cada uma em um ticket, resolvidas na ordem."
quando_usar:
  - "O trabalho excede o que uma sessão do agente consegue manter."
  - "As decisões têm ordem e dependem umas das outras."
quando_evitar:
  - "Trabalho que cabe em uma spec e alguns tickets."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[rte]]"
  - "[[tech_lead]]"
tarefas:
  - "[[com_set_t8]]"
tecnicas:
  - "[[roadmap_por_resultado]]"
invocacao: manual
acoesExternas: true
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/wayfinder/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_wayfinder
    tipo: artigo
    titulo: "SKILL.md de wayfinder (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/wayfinder/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_wayfinder
status: rascunho
aliases:
  - wayfinder
tags:
  - skill
  - agente-codigo
---
# Wayfinder
## Como invocar
Só roda quando você a chama pelo nome (`wayfinder`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Riscos e permissões
Cria e atualiza tickets de decisão no tracker. Confirme o mapa antes da publicação e mantenha a decisão final com uma pessoa.
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/wayfinder/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
