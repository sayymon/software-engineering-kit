---
id: grilling
tipo: skill
nome: Grilling
descricao: "Entrevista socrática e insistente sobre um plano, decisão ou ideia, para expor premissas fracas antes de decidir."
exemplo: "Antes de aprovar o cupom recorrente, a skill pergunta quem paga a fraude, o que acontece no estorno e qual métrica prova o valor."
quando_usar:
  - "Antes de uma decisão cara de reverter."
  - "Quando o plano parece claro só para quem o escreveu."
quando_evitar:
  - "Decisões pequenas e reversíveis, em que o custo da entrevista supera o do erro."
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
  - "[[feat_ent_t4]]"
  - "[[feat_lev_t2]]"
tecnicas:
  - "[[tec_x3_amigos]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/productivity/grilling/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_grilling
    tipo: artigo
    titulo: "SKILL.md de grilling (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/productivity/grilling/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_grilling
status: rascunho
aliases:
  - grilling
tags:
  - skill
  - agente-codigo
---
# Grilling
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`grilling`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/productivity/grilling/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
