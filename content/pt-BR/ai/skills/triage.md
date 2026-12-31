---
id: triage
tipo: skill
nome: Triagem
descricao: "Move issues e PRs externos por uma máquina de estados de triagem: categoriza, verifica, entrevista quando falta informação e escreve briefs prontos para agentes."
exemplo: "Classificar os relatos novos da semana, pedir passos de reprodução no que falta e marcar como prontos para agente os que estão completos."
quando_usar:
  - "O tracker acumula relatos sem classificação."
  - "Relatos precisam virar briefs que um agente consegue executar."
quando_evitar:
  - "Incidentes em andamento: siga o fluxo de incidente."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[suporte]]"
  - "[[qa]]"
tarefas:
  - "[[bug_tri_t4]]"
tecnicas:
  - "[[tec_matriz_severidade]]"
invocacao: manual
acoesExternas: true
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/triage/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_triage
    tipo: artigo
    titulo: "SKILL.md de triage (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/triage/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_triage
status: rascunho
aliases:
  - triage
tags:
  - skill
  - agente-codigo
---
# Triagem
## Como invocar
Só roda quando você a chama pelo nome (`triage`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Riscos e permissões
Comenta, rotula e pode fechar issues e PRs externos. Cada comentário publicado leva o aviso de que foi escrito por agente. Revise as transições de estado antes de aplicar.
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/triage/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
