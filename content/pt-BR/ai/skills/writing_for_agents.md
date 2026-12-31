---
id: writing_for_agents
tipo: skill
nome: Escrita para agentes
descricao: "Orienta a escrita de documentos lidos por agentes: skills, AGENTS.md e CLAUDE.md."
exemplo: "Reescrever o AGENTS.md do repositório para deixar comandos, regras e limites claros para qualquer agente."
quando_usar:
  - "Ao criar ou alterar uma skill ou o arquivo de instruções do projeto."
  - "Quando o agente ignora ou entende errado uma instrução existente."
quando_evitar:
  - "Documentação escrita só para pessoas."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[engenheiro_de_ia]]"
tarefas:
  - "[[com_set_t2]]"
  - "[[com_set_t6]]"
tecnicas:
  - "[[tec_prompt_engineering]]"
artefatos:
  - "[[skill_do_agente]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/productivity/writing-for-agents/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_writing_for_agents
    tipo: artigo
    titulo: "SKILL.md de writing-for-agents (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/productivity/writing-for-agents/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_writing_for_agents
status: rascunho
aliases:
  - writing-for-agents
tags:
  - skill
  - agente-codigo
---
# Escrita para agentes
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`writing-for-agents`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/productivity/writing-for-agents/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
