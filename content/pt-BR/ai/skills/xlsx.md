---
id: xlsx
tipo: skill
nome: Planilhas
descricao: "Abre, limpa, edita e gera planilhas (.xlsx, .csv, .tsv) com fórmulas, formatação e gráficos."
exemplo: "Consolidar a estimativa de custo das opções em uma planilha com fórmulas."
quando_usar:
  - "A planilha é a entrada ou a entrega principal."
  - "Dados tabulares bagunçados precisam virar uma planilha limpa."
quando_evitar:
  - "A entrega é um relatório, um script ou um pipeline."
colecao: "[[anthropic_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[tech_lead]]"
tarefas:
  - "[[doc_esc_t1]]"
  - "[[doc_pub_t1]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/anthropics/skills
caminho: skills/xlsx/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_xlsx
    tipo: artigo
    titulo: "SKILL.md de xlsx (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/xlsx/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_xlsx
status: rascunho
aliases:
  - xlsx
tags:
  - skill
  - agente-codigo
---
# Planilhas
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`xlsx`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/xlsx/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json` para as outras skills da coleção.
