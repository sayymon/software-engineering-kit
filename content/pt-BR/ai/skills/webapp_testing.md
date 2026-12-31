---
id: webapp_testing
tipo: skill
nome: Webapp Testing
descricao: "Testa aplicações web locais com Playwright: verifica o comportamento do frontend, depura a interface, captura telas e lê os logs do navegador."
exemplo: "Percorrer a jornada de aplicar cupom no ambiente local e capturar a tela do erro de validação."
quando_usar:
  - "Para verificar no navegador uma mudança de interface."
  - "Para automatizar e depurar jornadas críticas."
quando_evitar:
  - "Testes de unidade sem interface."
colecao: "[[anthropic_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[qa]]"
  - "[[dev]]"
tarefas:
  - "[[com_e2e_t1]]"
  - "[[com_e2e_t2]]"
tecnicas:
  - "[[tec_piramide_de_testes]]"
  - "[[tec_teste_exploratorio]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/anthropics/skills
caminho: skills/webapp-testing/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_webapp_testing
    tipo: artigo
    titulo: "SKILL.md de webapp-testing (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/webapp-testing/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_webapp_testing
status: rascunho
aliases:
  - webapp-testing
tags:
  - skill
  - agente-codigo
---
# Webapp Testing
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`webapp-testing`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/webapp-testing/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
