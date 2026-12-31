---
id: implement
tipo: skill
nome: Implementar
descricao: "Implementa um trabalho a partir de uma spec ou de um conjunto de tickets já aprovados."
exemplo: "Executar o ticket \"validar cupom expirado\" seguindo os critérios de aceite da spec."
quando_usar:
  - "Existe spec ou ticket aprovado com critério de pronto verificável."
  - "O trabalho cabe em uma sessão do agente."
quando_evitar:
  - "Quando ainda não há spec: a skill não decide escopo."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[dev]]"
  - "[[devops]]"
tarefas:
  - "[[com_dea_t2]]"
tecnicas:
  - "[[tec_agente_de_codigo]]"
  - "[[tec_criterios_aceitacao]]"
invocacao: manual
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/implement/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_implement
    tipo: artigo
    titulo: "SKILL.md de implement (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/implement/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_implement
status: rascunho
aliases:
  - implement
tags:
  - skill
  - agente-codigo
---
# Implementar
## Como invocar
Só roda quando você a chama pelo nome (`implement`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/implement/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
