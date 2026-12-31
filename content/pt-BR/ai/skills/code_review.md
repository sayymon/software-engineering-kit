---
id: code_review
tipo: skill
nome: Revisão de código
descricao: "Revisa as mudanças desde um ponto fixo (commit, branch ou tag) em dois eixos, em paralelo: aderência aos padrões documentados do repositório e aderência ao que a spec ou a issue pediu."
exemplo: "Antes do review humano, conferir se o PR do cupom segue as regras do repositório e cobre todos os critérios de aceite da spec."
quando_usar:
  - "Antes de pedir revisão humana, para chegar com os problemas óbvios resolvidos."
  - "Quando a spec ou a issue de origem existe e pode ser comparada com o diff."
quando_evitar:
  - "Como substituta da revisão humana em mudanças de risco."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[tech_lead]]"
  - "[[dev]]"
  - "[[seguranca_papel]]"
tarefas:
  - "[[com_rev_t1]]"
tecnicas:
  - "[[tec_code_review]]"
  - "[[tec_checklist_revisao]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/code-review/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_code_review
    tipo: artigo
    titulo: "SKILL.md de code-review (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/code-review/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_code_review
status: rascunho
aliases:
  - code-review
tags:
  - skill
  - agente-codigo
---
# Revisão de código
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`code-review`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/code-review/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
