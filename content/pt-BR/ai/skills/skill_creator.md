---
id: skill_creator
tipo: skill
nome: Skill Creator
descricao: "Cria, altera e mede skills: escreve a skill, roda evals, compara desempenho com variância e otimiza a descrição para acionar no momento certo."
exemplo: "Criar uma skill local de revisão de migrações e medir, com evals, se ela aciona e acerta mais que a ausência dela."
quando_usar:
  - "Uma lacuna real no fluxo foi demonstrada e nenhuma skill existente atende."
  - "Uma skill existente precisa de medição antes de mudar."
quando_evitar:
  - "Antes de avaliar as skills já disponíveis: crie só depois de registrar a lacuna."
colecao: "[[anthropic_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[engenheiro_de_ia]]"
tarefas:
  - "[[com_set_t6]]"
  - "[[com_set_t7]]"
tecnicas:
  - "[[tec_evals]]"
artefatos:
  - "[[skill_do_agente]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/anthropics/skills
caminho: skills/skill-creator/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_skill_creator
    tipo: artigo
    titulo: "SKILL.md de skill-creator (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/skill-creator/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_skill_creator
status: rascunho
aliases:
  - skill-creator
tags:
  - skill
  - agente-codigo
---
# Skill Creator
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`skill-creator`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/skill-creator/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
