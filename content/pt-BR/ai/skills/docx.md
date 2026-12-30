---
id: docx
tipo: skill
nome: Documentos Word
descricao: "Cria, lê e edita documentos Word (.docx), com sumário, estilos, imagens e alterações controladas."
exemplo: "Gerar a versão em Word da proposta técnica para quem revisa fora do repositório."
quando_usar:
  - "A entrega precisa ser um arquivo .docx."
  - "O destinatário revisa o texto no Word."
quando_evitar:
  - "O documento vive em Markdown no repositório."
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
caminho: skills/docx/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_docx
    tipo: artigo
    titulo: "SKILL.md de docx (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/docx/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_docx
status: rascunho
aliases:
  - docx
tags:
  - skill
  - agente-codigo
---
# Documentos Word
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`docx`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/docx/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json` para as outras skills da coleção.
