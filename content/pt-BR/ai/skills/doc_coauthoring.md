---
id: doc_coauthoring
tipo: skill
nome: Doc Co-authoring
descricao: "Fluxo estruturado para escrever documentação em conjunto: propostas, specs técnicas e documentos de decisão, com transferência de contexto e revisão iterativa."
exemplo: "Escrever o design doc da integração de pagamento em rodadas, validando cada seção antes da próxima."
quando_usar:
  - "Documentos longos que precisam de contexto que só a pessoa tem."
  - "Specs e propostas que passam por revisão."
quando_evitar:
  - "Notas curtas e respostas rápidas."
colecao: "[[anthropic_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[tech_lead]]"
  - "[[arquiteto]]"
tarefas:
  - "[[feat_spc_t2]]"
  - "[[feat_spc_t4]]"
  - "[[doc_esc_t1]]"
tecnicas:
  - "[[tec_design_docs]]"
artefatos:
  - "[[spec]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/anthropics/skills
caminho: skills/doc-coauthoring/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca: []
dataVerificacao: 2026-11-28
fontes:
  - id: skill_doc_coauthoring
    tipo: artigo
    titulo: "SKILL.md de doc-coauthoring (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/doc-coauthoring/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_doc_coauthoring
status: rascunho
aliases:
  - doc-coauthoring
tags:
  - skill
  - agente-codigo
---
# Doc Co-authoring
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`doc-coauthoring`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/doc-coauthoring/SKILL.md
- Licença: não verificado
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
