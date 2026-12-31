---
id: pptx
tipo: skill
nome: Apresentações PowerPoint
descricao: "Cria, lê e edita apresentações .pptx, incluindo modelos e notas do orador."
exemplo: "Montar os slides do resumo da entrega para a gestão."
quando_usar:
  - "A entrega precisa ser um arquivo .pptx."
  - "É preciso ler ou combinar apresentações existentes."
quando_evitar:
  - "Um documento escrito comunica melhor que slides."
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
caminho: skills/pptx/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_pptx
    tipo: artigo
    titulo: "SKILL.md de pptx (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/pptx/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_pptx
status: rascunho
aliases:
  - pptx
tags:
  - skill
  - agente-codigo
---
# Apresentações PowerPoint
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`pptx`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/pptx/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json` para as outras skills da coleção.
