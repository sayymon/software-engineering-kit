---
id: research
tipo: skill
nome: Pesquisa
descricao: "Investiga uma pergunta em fontes primárias de alta confiança e registra os achados em um arquivo Markdown no repositório."
exemplo: "Levantar na documentação oficial os limites de taxa da API de pagamento e registrar com links e data."
quando_usar:
  - "A decisão depende de fatos de documentação, API ou fornecedor."
  - "O achado precisa ficar registrado para o time."
quando_evitar:
  - "Perguntas que a própria base de código responde."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[arquiteto]]"
  - "[[engenheiro_de_ia]]"
tarefas:
  - "[[feat_ent_t2]]"
tecnicas:
  - "[[tec_poc]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/research/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_research
    tipo: artigo
    titulo: "SKILL.md de research (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/research/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_research
status: rascunho
aliases:
  - research
tags:
  - skill
  - agente-codigo
---
# Pesquisa
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`research`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/research/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
