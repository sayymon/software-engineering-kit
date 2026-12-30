---
id: pdf
tipo: skill
nome: PDF
descricao: "Lê, extrai, combina, divide, preenche e gera arquivos PDF, com OCR para digitalizados."
exemplo: "Extrair as tabelas de um contrato em PDF para conferir requisitos."
quando_usar:
  - "A entrada ou a saída é um PDF."
  - "Um documento digitalizado precisa de OCR para ser pesquisado."
quando_evitar:
  - "O conteúdo já está em um formato de texto editável."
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
caminho: skills/pdf/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_pdf
    tipo: artigo
    titulo: "SKILL.md de pdf (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/pdf/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_pdf
status: rascunho
aliases:
  - pdf
tags:
  - skill
  - agente-codigo
---
# PDF
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`pdf`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/pdf/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json` para as outras skills da coleção.
