---
id: pr
tipo: skill
nome: Descrição de PR
descricao: "Escreve a descrição do pull request com contexto, mudança, risco, validação e se a decisão é reversível."
exemplo: "Descrever o PR da migração de cupons deixando claro como validar e como reverter."
quando_usar:
  - "Ao abrir um PR que outra pessoa vai revisar sem o contexto da conversa."
  - "Quando o risco e a forma de reverter precisam estar explícitos."
quando_evitar:
  - "Commits triviais em que o título já diz tudo."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[dev]]"
  - "[[tech_lead]]"
tarefas:
  - "[[com_dea_t2]]"
tecnicas:
  - "[[tec_revisao_de_pr]]"
artefatos:
  - "[[pull_request_da_feature]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/pr/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_pr
    tipo: artigo
    titulo: "SKILL.md de pr (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/pr/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_pr
status: rascunho
aliases:
  - pr
tags:
  - skill
  - agente-codigo
---
# Descrição de PR
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`pr`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/pr/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
