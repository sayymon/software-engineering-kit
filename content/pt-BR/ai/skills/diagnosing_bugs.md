---
id: diagnosing_bugs
tipo: skill
nome: Diagnóstico de bugs
descricao: "Laço de diagnóstico para bugs difíceis e regressões de desempenho: reproduz, levanta hipóteses ordenadas por evidência e isola a causa antes de corrigir."
exemplo: "Uma rota que ficou 3 vezes mais lenta depois do deploy: a skill reproduz, mede e isola o commit e a consulta responsáveis."
quando_usar:
  - "O defeito é intermitente ou a causa não é óbvia."
  - "Há uma regressão de desempenho sem culpado claro."
quando_evitar:
  - "Quando a causa já é conhecida e a correção é trivial."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[dev]]"
  - "[[qa]]"
  - "[[sre]]"
tarefas:
  - "[[bug_rep_t1]]"
  - "[[bug_cor_t1]]"
tecnicas:
  - "[[tec_reproducao_minima]]"
  - "[[tec_x5_whys]]"
  - "[[tec_bisect]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/diagnosing-bugs/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_diagnosing_bugs
    tipo: artigo
    titulo: "SKILL.md de diagnosing-bugs (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/diagnosing-bugs/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_diagnosing_bugs
status: rascunho
aliases:
  - diagnosing-bugs
tags:
  - skill
  - agente-codigo
---
# Diagnóstico de bugs
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`diagnosing-bugs`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/diagnosing-bugs/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
