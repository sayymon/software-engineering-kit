---
id: grill_with_docs
tipo: skill
nome: Grilling com documentação
descricao: "A mesma entrevista insistente do grilling, registrando no caminho as ADRs e o glossário que a conversa decide."
exemplo: "Pressionar o desenho da integração de pagamento e sair com duas ADRs e o glossário atualizados."
quando_usar:
  - "A entrevista vai gerar decisões que precisam ficar registradas."
  - "O projeto já usa ADR e glossário."
quando_evitar:
  - "Quando só se quer testar uma ideia, sem registrar nada."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[tech_lead]]"
  - "[[arquiteto]]"
tarefas:
  - "[[feat_spc_t5]]"
tecnicas:
  - "[[tec_adrs]]"
  - "[[tec_x3_amigos]]"
artefatos:
  - "[[adrs_da_feature]]"
invocacao: manual
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/grill-with-docs/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_grill_with_docs
    tipo: artigo
    titulo: "SKILL.md de grill-with-docs (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/grill-with-docs/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_grill_with_docs
status: rascunho
aliases:
  - grill-with-docs
tags:
  - skill
  - agente-codigo
---
# Grilling com documentação
## Como invocar
Só roda quando você a chama pelo nome (`grill-with-docs`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/grill-with-docs/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
