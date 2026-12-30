---
id: tdd
tipo: skill
nome: TDD
descricao: "Conduz o desenvolvimento orientado a testes: escreve o teste que falha, implementa o mínimo para passar e refatora, em ciclos curtos."
exemplo: "Corrigir o cálculo do desconto escrevendo antes o teste que reproduz o valor errado."
quando_usar:
  - "Uma feature ou correção pode ser descrita por comportamento verificável."
  - "O time quer testes de integração junto com a mudança, não depois."
quando_evitar:
  - "Spikes e protótipos descartáveis, em que o objetivo é aprender e não entregar."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[dev]]"
  - "[[qa]]"
tarefas:
  - "[[com_val_t1]]"
  - "[[bug_cor_t2]]"
tecnicas:
  - "[[tec_tdd]]"
  - "[[tec_piramide_de_testes]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/tdd/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_tdd
    tipo: artigo
    titulo: "SKILL.md de tdd (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/tdd/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_tdd
status: rascunho
aliases:
  - tdd
tags:
  - skill
  - agente-codigo
---
# TDD
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`tdd`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/tdd/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
